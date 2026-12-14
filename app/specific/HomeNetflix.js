/*
 * Copyright (c) 2017–present Felipe de Leon <fglfgl27@gmail.com>
 *
 * This file is part of SmartTwitchTV <https://github.com/fgl27/SmartTwitchTV>
 *
 * SmartTwitchTV is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * SmartTwitchTV is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with SmartTwitchTV.  If not, see <https://github.com/fgl27/SmartTwitchTV/blob/master/LICENSE>.
 *
 */

// Netflix-style home screen: slim hero + mixed rows (Live / Games / VODs)
// with horizontal pan per row and focus scale. Own controller (like Users),
// reusing the existing data converters and Main_Open* player entry points.

var HomeNetflix_focusRow = 3;
var HomeNetflix_cols = [0, 0, 0, 0, 0, 0]; // remembered column per row
var HomeNetflix_pans = [0, 0, 0, 0, 0, 0]; // horizontal pan per row (px)
var HomeNetflix_rows = [
    { type: 'live', pitch: 448, items: [] }, // 0: Following Live (optional)
    { type: 'vod', pitch: 448, items: [] },  // 1: Following VODs - most recent (optional)
    { type: 'vod', pitch: 448, items: [] },  // 2: Popular VODs (top by views)
    { type: 'live', pitch: 448, items: [] }, // 3: Top Live
    { type: 'game', pitch: 230, items: [] }, // 4: Top Games
    { type: 'clip', pitch: 448, items: [] }  // 5: Top Clips
];
var HomeNetflix_heroRow = 3;
var HomeNetflix_heroCol = 0;
var HomeNetflix_heroKey = '';
var HomeNetflix_previewTimer = null;
var HomeNetflix_previewSeq = 0;
var HomeNetflix_previewItem = null;
var HomeNetflix_previewType = '';
var HomeNetflix_loaded = false;
var HomeNetflix_loading = false;
var HomeNetflix_liveRetried = false;
var HomeNetflix_userMoved = false;
var HomeNetflix_loadedAt = 0;
var HomeNetflix_focusHero = false;
var HomeNetflix_opening = false;
var HomeNetflix_backArmed = false;
var HomeNetflix_backTimer = null;
var HomeNetflix_lastCardEl = null;
var HomeNetflix_lastRowEl = null;
var HomeNetflix_scrollH = 0;
var HomeNetflix_ids = ['home_thumb_', 'home_thumb_', 'home_thumb_'];

function HomeNetflix_Init() {
    ScreenObj[Main_Home] = {
        screen: Main_Home,
        ScreenName: 'Home',
        // Stock convention used by PlayClip/PlayVod next-prev previews:
        // DataObj['<row>_<col>'] = cell data array, posY/posX = focus.
        DataObj: {},
        posY: 0,
        posX: 0,
        ids: HomeNetflix_ids,
        ScrollDoc: document.getElementById('home_scroll'),
        key_fun: HomeNetflix_key_fun,
        init_fun: HomeNetflix_init_fun,
        exit_fun: HomeNetflix_exit_fun,
        isQuery: true,
        // Stock data path for the Live row: Screens_HttpResultStatus(key)
        // calls concatenate() with the parsed response.
        concatenate: function (responseObj) {
            HomeNetflix_onLiveParsed(responseObj);
        },
        label_init: function () {
            Sidepannel_SetDefaultLabels();
            Main_values.Sidepannel_IsUser = false;
            Sidepannel_SetTopOpacity(Main_Home);
            ScreensObj_SetTopLable(STR_MAIN_MENU);
        },
        screen_view: function () {
            Main_EventScreen('Home');
        }
    };
    ScreenObj[Main_Home].key_controls = Screens_handleKeyControls.bind(null, Main_Home);

    // The boot preload (Live) can show the welcome dialog after Home is
    // already active, binding it to Live's handlers — then the Enter that
    // dismisses it would also reach Home and open the focused card.
    // Re-bind the dialog to Home's handlers whenever Home is current.
    var origShowWelcome = Main_showWelcomeDialog;
    Main_showWelcomeDialog = function (removeEventListener, addEventListener) {
        if (Main_values.Main_Go === Main_Home) {
            removeEventListener = ScreenObj[Main_Home].key_fun;
            addEventListener = ScreenObj[Main_Home].key_controls;
        }
        return origShowWelcome(removeEventListener, addEventListener);
    };
}

function HomeNetflix_init_fun() {
    HomeNetflix_userMoved = false;
    Main_values.Main_Go = Main_Home;
    Main_values.Main_Before = Main_GoBefore;
    HomeNetflix_opening = false;

    // Single active handler (stock invariant): remove every other screen's
    // key handlers — the boot preload / welcome dismissal can leave
    // Live's key_fun registered alongside ours.
    for (var k in ScreenObj) {
        if (ScreenObj[k] && parseInt(k, 10) !== Main_Home) {
            if (ScreenObj[k].key_fun) Main_removeEventListener('keydown', ScreenObj[k].key_fun);
            if (ScreenObj[k].key_controls) Main_removeEventListener('keydown', ScreenObj[k].key_controls);
        }
    }

    var holders = document.querySelectorAll('.screen_holder');
    for (var i = 0; i < holders.length; i++) Main_HideElementWithEle(holders[i]);
    if (typeof Screens_SyncSwitchRows === 'function') Screens_SyncSwitchRows(null);
    if (typeof Screens_LoadPreviewSTop === 'function') Screens_LoadPreviewSTop();
    Main_ShowElementWithEle(ScreenObj[Main_Home].ScrollDoc);
    document.body.classList.add('home_active');

    var titles = [
        (typeof STR_FOLLOWING !== 'undefined' ? STR_FOLLOWING : 'Following') + ' · ' + STR_LIVE,
        'Últimos VODs seguidos',
        AddUser_UserHasToken() ? 'VODs seguidos populares (14 días)' : 'VODs populares (14 días)',
        STR_LIVE,
        STR_GAMES,
        STR_CLIPS
    ];
    for (var t = 0; t < titles.length; t++) {
        var rt = document.getElementById('home_rowtitle_' + t);
        if (rt) rt.textContent = titles[t];
    }

    ScreenObj[Main_Home].label_init();
    Main_HideElement('topbar');
    ScreenObj[Main_Home].screen_view();
    Main_addEventListener('keydown', HomeNetflix_key_fun);

    if (!HomeNetflix_loaded && !HomeNetflix_loading) HomeNetflix_loadAll();
    else {
        HomeNetflix_render();
        HomeNetflix_heroKey = '';
        HomeNetflix_updateHeroFromFocus();
        // Refresh in background if the data is stale (>10 min).
        if (Date.now() - HomeNetflix_loadedAt > 600000 && !HomeNetflix_loading) {
            HomeNetflix_loaded = false;
            HomeNetflix_liveRetried = false;
            HomeNetflix_loadAll();
        }
    }
}

function HomeNetflix_exit_fun() {
    HomeNetflix_stopPreview();
    document.body.classList.remove('home_active');
    Main_removeEventListener('keydown', HomeNetflix_key_fun);
    if (ScreenObj[Main_Home].ScrollDoc) Main_HideElementWithEle(ScreenObj[Main_Home].ScrollDoc);
    Main_ShowElement('topbar');
}

/* ---------------- data ---------------- */

function HomeNetflix_parseResponse(res) {
    if (res && res.responseText) return JSON.parse(res.responseText);
    return res;
}

function HomeNetflix_loadAll() {
    HomeNetflix_loading = true;

    if (AddUser_UserHasToken() && typeof userLiveQuery !== 'undefined' && typeof Main_OAuth_User_Headers !== 'undefined') {
        FullxmlHttpGet(
            PlayClip_BaseUrl,
            Main_OAuth_User_Headers,
            HomeNetflix_onFollowingParsed,
            HomeNetflix_onFollowingError,
            'home_following',
            null,
            'POST',
            userLiveQuery.replace('%y', '')
        );
    } else {
        HomeNetflix_rows[0].items = [];
        var r0 = document.getElementById('home_row_0');
        if (r0) r0.style.display = 'none';
    }

    if (AddUser_UserHasToken() && typeof userVodQuery !== 'undefined' && typeof Main_OAuth_User_Headers !== 'undefined') {
        FullxmlHttpGet(
            PlayClip_BaseUrl,
            Main_OAuth_User_Headers,
            HomeNetflix_onFollowingVod,
            HomeNetflix_onFollowingVodError,
            'home_following_vod',
            null,
            'POST',
            userVodQuery.replace('%x', 'ARCHIVE').replace('%t', 'TIME').replace('%y', '')
        );
    } else {
        HomeNetflix_rows[1].items = [];
        var r1 = document.getElementById('home_row_1');
        if (r1) r1.style.display = 'none';
    }

    // GraphQL with the backup Client-Id headers — the exact path the stock
    // screens use when there is no user token (Screens_loadDataRequest),
    // and the same one my Games/VOD/Clips rows already use successfully
    // on TV. Routed through Screens_HttpResultStatus + concatenate like
    // stock, but our screen object declares isQuery so a 401 falls back
    // to fetching an app token instead of validating a user token.
    var livePost = liveQuery.replace('%l', '').replace('%c', '');
    FullxmlHttpGet(
        PlayClip_BaseUrl,
        Play_base_backup_headers_Array,
        Screens_HttpResultStatus,
        HomeNetflix_onError,
        Main_Home,
        Main_Home,
        'POST',
        livePost
    );

    // Restore Games, VODs and Clips rows below the live rows
    if (typeof gamesQuery !== 'undefined') {
        FullxmlHttpGet(
            PlayClip_BaseUrl,
            Play_base_backup_headers_Array,
            HomeNetflix_onGames,
            HomeNetflix_onError,
            'home_games',
            null,
            'POST',
            gamesQuery.replace('%y', '')
        );
    }
    if (typeof topVodQuery !== 'undefined' && (!AddUser_UserHasToken() || typeof userVodQuery === 'undefined')) {
        FullxmlHttpGet(
            PlayClip_BaseUrl,
            Play_base_backup_headers_Array,
            HomeNetflix_onVod,
            HomeNetflix_onError,
            'home_vods',
            null,
            'POST',
            topVodQuery.replace('%a', 'ARCHIVE').replace('%l', '')
        );
    }
    if (typeof topClipQuery !== 'undefined') {
        FullxmlHttpGet(
            PlayClip_BaseUrl,
            Play_base_backup_headers_Array,
            HomeNetflix_onClips,
            HomeNetflix_onError,
            'home_clips',
            null,
            'POST',
            topClipQuery.replace('%t', 'LAST_WEEK').replace('%l', '')
        );
    }
}

function HomeNetflix_onError() {
    HomeNetflix_loading = false;
}

function HomeNetflix_firstNonEmptyRow() {
    for (var i = 0; i < HomeNetflix_rows.length; i++) {
        if (HomeNetflix_rows[i].items.length) return i;
    }
    return 3;
}

function HomeNetflix_finishRow(ri) {
    if (typeof Main_HideLoadDialog === 'function') Main_HideLoadDialog();
    var rowEl = document.getElementById('home_row_' + ri);
    if (rowEl) {
        rowEl.style.display = HomeNetflix_rows[ri].items.length ? '' : 'none';
    }

    HomeNetflix_buildRow(ri);

    var homeObj = ScreenObj[Main_Home];
    if (homeObj && homeObj.DataObj) {
        for (var i = 0; i < HomeNetflix_rows[ri].items.length; i++) {
            homeObj.DataObj[ri + '_' + i] = HomeNetflix_rows[ri].items[i].data;
        }
    }
    if (ri === 0 && HomeNetflix_rows[0].items.length) {
        HomeNetflix_heroRow = 0;
        HomeNetflix_heroCol = 0;
        HomeNetflix_buildHero(HomeNetflix_rows[0].items[0], 'live', '0_0');
    } else if (ri === 3 && HomeNetflix_rows[3].items.length && !HomeNetflix_rows[0].items.length) {
        HomeNetflix_heroRow = 3;
        HomeNetflix_heroCol = 0;
        HomeNetflix_buildHero(HomeNetflix_rows[3].items[0], 'live', '3_0');
    }
    if (!HomeNetflix_rows[HomeNetflix_focusRow].items.length && HomeNetflix_rows[ri].items.length) {
        HomeNetflix_focusRow = ri;
    }
    if (!HomeNetflix_userMoved && (ri === 0 || ri === 3) && HomeNetflix_rows[ri].items.length) {
        HomeNetflix_focusRow = HomeNetflix_firstNonEmptyRow();
    }
    HomeNetflix_scrollH = 0;
    HomeNetflix_render();
}

function HomeNetflix_formatDuration(sec) {
    sec = parseInt(sec, 10) || 0;
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    function p2(n) {
        return (n < 10 ? '0' : '') + n;
    }
    return (h > 0 ? h + ':' : '') + p2(m) + ':' + p2(s);
}

function HomeNetflix_onFollowingError() {
    HomeNetflix_rows[0].items = [];
    var r0 = document.getElementById('home_row_0');
    if (r0) r0.style.display = 'none';
}

function HomeNetflix_onFollowingParsed(res) {
    var d = HomeNetflix_parseResponse(res);
    var items = [];
    if (d && d.data && d.data.currentUser && d.data.currentUser.followedLiveUsers && d.data.currentUser.followedLiveUsers.edges) {
        var edges = d.data.currentUser.followedLiveUsers.edges;
        for (var i = 0; i < edges.length && items.length < 24; i++) {
            if (!edges[i].node || !edges[i].node.stream) continue;
            var arr = ScreensObj_LiveQueryCellArray(edges[i].node);
            items.push({
                data: arr,
                thumb: arr[0].replace('{width}x{height}', Main_VideoSize),
                avatar: arr[9] || '',
                name: arr[1],
                title: arr[2],
                sub: arr[3],
                badge: arr[4]
            });
        }
    }
    HomeNetflix_rows[0].items = items;
    HomeNetflix_finishRow(0);
    HomeNetflix_renderFollowingSummary();
}

function HomeNetflix_onFollowingVodError() {
    HomeNetflix_rows[1].items = [];
    var r1 = document.getElementById('home_row_1');
    if (r1) r1.style.display = 'none';
    if (typeof topVodQuery !== 'undefined') {
        FullxmlHttpGet(
            PlayClip_BaseUrl,
            Play_base_backup_headers_Array,
            HomeNetflix_onVod,
            HomeNetflix_onError,
            'home_vods',
            null,
            'POST',
            topVodQuery.replace('%a', 'ARCHIVE').replace('%l', '')
        );
    }
}

function HomeNetflix_onFollowingVod(res) {
    var d = HomeNetflix_parseResponse(res);
    var items = [];
    var recent = [];
    var cutoff = Date.now() - 14 * 86400000;
    if (d && d.data && d.data.currentUser && d.data.currentUser.followedVideos && d.data.currentUser.followedVideos.edges) {
        var edges = d.data.currentUser.followedVideos.edges;
        for (var i = 0; i < edges.length; i++) {
            if (!edges[i].node || !edges[i].node.game) continue;
            var arr = ScreensObj_VodCellArray(edges[i].node, true, edges[i].node.game.id, edges[i].node.game.displayName);
            var item = {
                data: arr,
                thumb: arr[0],
                name: arr[1],
                title: arr[10],
                sub: arr[10] + (arr[3] ? ' · ' + arr[3] : ''),
                badge: HomeNetflix_formatDuration(arr[11])
            };
            items.push(item);
            var createdMs = arr[12] ? Date.parse(arr[12]) : 0;
            if (createdMs && createdMs >= cutoff) recent.push(item);
        }
    }
    HomeNetflix_rows[1].items = items.slice(0, 24);
    HomeNetflix_finishRow(1);

    var popPool = recent.length >= 4 ? recent.slice() : items.slice();
    popPool.sort(function (a, b) {
        return (b.data[13] || 0) - (a.data[13] || 0);
    });
    HomeNetflix_rows[2].items = popPool.slice(0, 24);
    HomeNetflix_onError();
    HomeNetflix_finishRow(2);
}

function HomeNetflix_onLiveParsed(responseObj) {
    var streams = [];

    if (responseObj && responseObj.data) {
        if (responseObj.data.streams && responseObj.data.streams.edges) {
            // GraphQL path (no user token): edges[].node is the stream.
            // LiveQueryCellArray reads cell.stream.*, like the stock path.
            for (var i = 0; i < responseObj.data.streams.edges.length; i++) {
                responseObj.data.streams.edges[i].stream = responseObj.data.streams.edges[i].node;
                streams.push(ScreensObj_LiveQueryCellArray(responseObj.data.streams.edges[i]));
            }
        } else if (responseObj.data instanceof Array) {
            // Helix path (user token): data[] items directly.
            for (var j = 0; j < responseObj.data.length; j++) {
                streams.push(ScreensObj_LiveCellArray(responseObj.data[j], null, null));
            }
        }
    }

    var items = [];
    for (var k = 0; k < streams.length && items.length < 24; k++) {
        var arr = streams[k];
        items.push({
            data: arr,
            thumb: arr[0].replace('{width}x{height}', Main_VideoSize),
            avatar: arr[9] || '',
            name: arr[1],
            title: arr[2],
            sub: arr[3],
            badge: arr[4]
        });
    }

    if (!items.length && !HomeNetflix_liveRetried) {
        // One retry: headers may have been rebuilt after the first attempt.
        HomeNetflix_liveRetried = true;
        HttpGetSetMainHeader();
        if (AddUser_UserIsSet()) HttpGetSetUserHeader();
        HomeNetflix_onError();
        return;
    }

    HomeNetflix_rows[3].items = items;
    HomeNetflix_loaded = true;
    HomeNetflix_loadedAt = Date.now();
    HomeNetflix_onError();
    HomeNetflix_finishRow(3);
}

function HomeNetflix_onGames(res) {
    var d = HomeNetflix_parseResponse(res);
    var items = [];
    if (d && d.data && d.data.games && d.data.games.edges) {
        var edges = d.data.games.edges;
        for (var i = 0; i < edges.length && items.length < 24; i++) {
            var node = edges[i].node;
            var thumb = node.boxArtURL.replace('{width}x{height}', Main_GameSize);
            items.push({
                data: [node.id, node.displayName, thumb, Main_formatNumber(node.viewersCount)],
                thumb: thumb,
                name: node.displayName,
                title: node.displayName,
                sub: Main_formatNumber(node.viewersCount),
                badge: null
            });
        }
    }
    HomeNetflix_rows[4].items = items;
    HomeNetflix_onError();
    HomeNetflix_finishRow(4);
}

function HomeNetflix_onVod(res) {
    var d = HomeNetflix_parseResponse(res);
    var recent = [];
    var all = [];
    var cutoff = Date.now() - 14 * 86400000;
    if (d && d.data && d.data.games && d.data.games.edges) {
        var nodes = ScreensObj_FormatTopClipVod(d.data.games.edges, 'videos');
        for (var i = 0; i < nodes.length; i++) {
            var arr = ScreensObj_VodCellArray(nodes[i], true);
            var item = {
                data: arr,
                thumb: arr[0],
                name: arr[1],
                title: arr[10],
                sub: arr[10] + (arr[3] ? ' · ' + arr[3] : ''),
                badge: HomeNetflix_formatDuration(arr[11])
            };
            all.push(item);
            var createdMs = arr[12] ? Date.parse(arr[12]) : 0;
            if (createdMs && createdMs >= cutoff) recent.push(item);
        }
    }
    var pool = recent.length >= 6 ? recent : all;
    pool.sort(function (a, b) {
        return (b.data[13] || 0) - (a.data[13] || 0);
    });
    HomeNetflix_rows[2].items = pool.slice(0, 24);
    HomeNetflix_onError();
    HomeNetflix_finishRow(2);
}

function HomeNetflix_onClips(res) {
    var d = HomeNetflix_parseResponse(res);
    var items = [];
    if (d && d.data && d.data.games && d.data.games.edges) {
        var nodes = ScreensObj_FormatTopClipVod(d.data.games.edges, 'clips');
        for (var i = 0; i < nodes.length && items.length < 24; i++) {
            var arr = ScreensObj_ClipCellArray(nodes[i], true);
            items.push({
                data: arr,
                thumb: arr[15],
                name: arr[4],
                title: arr[10],
                sub: arr[10],
                badge: HomeNetflix_formatDuration(arr[1])
            });
        }
    }
    HomeNetflix_rows[5].items = items;
    HomeNetflix_onError();
    HomeNetflix_finishRow(5);
}

/* ---------------- DOM ---------------- */

function HomeNetflix_cardHtml(ri, item, i) {
    var cls = HomeNetflix_rows[ri].type === 'game' ? 'home_card home_card_game' : 'home_card home_card_stream';
    var badge = item.badge ? '<span class="home_badge">' + item.badge + '</span>' : '';
    var metaInner = item.avatar
        ? '<div class="home_meta_row"><img class="home_avatar" src="' + item.avatar + '">' +
          '<div class="home_meta_text"><div class="home_name">' + item.name + '</div>' +
          '<div class="home_sub">' + item.sub + '</div></div></div>'
        : '<div class="home_name">' + item.name + '</div><div class="home_sub">' + item.sub + '</div>';
    return (
        '<div class="' + cls + '" id="home_card_' + ri + '_' + i + '">' +
        '<div class="home_thumb" id="home_thumb_' + ri + '_' + i + '"><img src="' + item.thumb + '">' + badge + '</div>' +
        '<div class="home_meta">' + metaInner + '</div></div>'
    );
}

function HomeNetflix_buildRow(ri) {
    var track = document.getElementById('home_track_' + ri);
    if (!track) return;
    var html = '';
    var items = HomeNetflix_rows[ri].items;
    for (var i = 0; i < items.length; i++) html += HomeNetflix_cardHtml(ri, items[i], i);
    track.innerHTML = html;

    var cards = track.children;
    for (var c = 0; c < cards.length; c++) {
        cards[c].addEventListener('click', HomeNetflix_onCardClick);
    }
}

function HomeNetflix_onCardClick(event) {
    var el = event.currentTarget;
    var parts = el.id.split('_');
    var ri = parseInt(parts[2], 10);
    var ci = parseInt(parts[3], 10);
    if (isNaN(ri) || isNaN(ci)) return;
    HomeNetflix_focusRow = ri;
    HomeNetflix_cols[ri] = ci;
    HomeNetflix_focusHero = false;
    HomeNetflix_userMoved = true;
    HomeNetflix_ensureVisible(ri);
    HomeNetflix_render();
    HomeNetflix_openFocused();
}

function HomeNetflix_buildHero(item, type, key) {
    if (!item) return;
    if (key && HomeNetflix_heroKey === key) return;
    HomeNetflix_heroKey = key || '';
    var hero = document.getElementById('home_hero');
    if (!hero) return;

    var imgUrl = item.thumb;
    if (type === 'live' && item.data && item.data[0]) {
        imgUrl = item.data[0].replace('{width}x{height}', '1920x1080');
    } else if (type === 'game' && item.data && item.data[2]) {
        imgUrl = item.data[2].replace('{width}x{height}', '1200x1600');
    }

    var badgeText = STR_LIVE;
    var badgeDot = '<i></i>';
    if (type === 'vod') {
        badgeText = typeof STR_VIDEOS !== 'undefined' ? STR_VIDEOS : 'VOD';
        badgeDot = '';
    } else if (type === 'clip') {
        badgeText = typeof STR_CLIPS !== 'undefined' ? STR_CLIPS : 'Clip';
        badgeDot = '';
    } else if (type === 'game') {
        badgeText = typeof STR_GAMES !== 'undefined' ? STR_GAMES : 'Game';
        badgeDot = '';
    }

    var subText = item.sub + (item.badge ? ' · ' + item.badge : '');
    hero.innerHTML =
        '<div class="home_hero_video" id="home_hero_video"><img class="home_hero_img" src="' + imgUrl + '"></div>' +
        '<div class="home_hero_shade"></div><div class="home_hero_info">' +
        '<div class="home_hero_channel">' + item.name + '</div>' +
        '<div class="home_hero_title">' + item.title + '</div>' +
        '<div class="home_hero_sub">' + subText + '</div>' +
        '<div class="home_hero_following" id="home_hero_following" style="display:none"></div></div>';

    HomeNetflix_renderFollowingSummary();
    HomeNetflix_schedulePreview(item, type);
}

function HomeNetflix_renderFollowingSummary() {
    var box = document.getElementById('home_hero_following');
    if (!box) return;
    var items = HomeNetflix_rows[0] && HomeNetflix_rows[0].items ? HomeNetflix_rows[0].items : [];
    if (!items.length) {
        box.style.display = 'none';
        return;
    }
    var limit = Math.min(items.length, 13);
    var html = '<div class="home_hero_following_hdr">Canales seguidos en directo (' + items.length + ')</div><div class="home_hero_following_list">';
    for (var i = 0; i < limit; i++) {
        var it = items[i];
        var av = it.avatar ? '<img class="home_hero_following_avatar" src="' + it.avatar + '">' : '<span class="home_hero_following_avatar"></span>';
        var game = it.sub ? '<span class="home_hero_following_game">· ' + it.sub + '</span>' : '';
        var viewers = it.badge ? '<span class="home_hero_following_viewers"><span class="home_hero_following_dot"></span>' + it.badge + '</span>' : '';
        html +=
            '<div class="home_hero_following_item">' +
            '<div class="home_hero_following_left">' + av + '<span class="home_hero_following_name">' + it.name + '</span>' + game + '</div>' +
            viewers +
            '</div>';
    }
    html += '</div>';
    box.innerHTML = html;
    box.style.display = '';
}

function HomeNetflix_stopPreview(keepPreviewPlayer) {
    HomeNetflix_previewTimer = Main_clearTimeout(HomeNetflix_previewTimer);
    HomeNetflix_previewSeq++;
    var videoBox = document.getElementById('home_hero_video');
    if (videoBox) videoBox.classList.remove('home_hero_playing');
    if (!keepPreviewPlayer) {
        Play_PreviewId = null;
        Play_PreviewURL = null;
        Play_PreviewResponseText = null;
        if (Main_IsOn_OSInterface) {
            OSInterface_ClearSidePanelPlayer();
            OSInterface_ClearFeedPlayer();
            OSInterface_BringWebViewToFront();
        }
    }
}

function HomeNetflix_schedulePreview(item, type) {
    HomeNetflix_stopPreview();
    if (!Main_IsOn_OSInterface || !item || !item.data) return;
    if (type !== 'live' && type !== 'vod') return;

    HomeNetflix_previewItem = item;
    HomeNetflix_previewType = type;
    var seq = HomeNetflix_previewSeq;
    var isLive = type === 'live';
    var id = isLive ? item.data[6] : item.data[7];
    if (!id) return;

    HomeNetflix_previewTimer = Main_setTimeout(
        function () {
            if (Main_values.Main_Go !== Main_Home || Main_isStopped || seq !== HomeNetflix_previewSeq) return;
            if (typeof Main_isWelcomeDialogVisible === 'function' && Main_isWelcomeDialogVisible()) return;
            if (typeof Sidepannel_isShowingMenus === 'function' && Sidepannel_isShowingMenus()) return;
            PlayHLS_GetPlayListAsync(isLive, id, seq, Main_Home, HomeNetflix_onPreviewResult);
        },
        450,
        HomeNetflix_previewTimer
    );
}

function HomeNetflix_onPreviewResult(StreamData, x, y) {
    if (
        HomeNetflix_opening ||
        Play_isOn ||
        Main_isStopped ||
        !Main_IsOn_OSInterface ||
        Main_values.Main_Go !== Main_Home ||
        y !== HomeNetflix_previewSeq ||
        !HomeNetflix_previewItem ||
        (typeof Sidepannel_isShowingMenus === 'function' && Sidepannel_isShowingMenus())
    ) {
        return;
    }

    var StreamDataObj;
    try {
        StreamDataObj = typeof StreamData === 'string' ? JSON.parse(StreamData) : StreamData;
    } catch (e) {
        return;
    }
    var videoBox = document.getElementById('home_hero_video');
    if (!StreamDataObj || StreamDataObj.status !== 200 || !StreamDataObj.responseText) {
        return;
    }
    if (!videoBox) return;
    var Rect = videoBox.getBoundingClientRect();
    if (!Rect || Rect.width < 10) return;

    var left = Rect.left;
    var right = Rect.right;

    Play_PreviewURL = StreamDataObj.url || '';
    Play_PreviewResponseText = StreamDataObj.responseText;
    Play_PreviewId = HomeNetflix_previewType === 'live' ? HomeNetflix_previewItem.data[14] : HomeNetflix_previewItem.data[7];

    OSInterface_StartScreensPlayer(
        Play_PreviewURL,
        Play_PreviewResponseText,
        0,
        Rect.bottom,
        right,
        left,
        window.innerHeight,
        HomeNetflix_previewType === 'live' ? 1 : 2,
        false
    );
    videoBox.classList.add('home_hero_playing');
}

function HomeNetflix_updateHeroFromFocus() {
    if (HomeNetflix_focusHero || HomeNetflix_focusRow > HomeNetflix_firstNonEmptyRow()) return;
    var ri = HomeNetflix_focusRow;
    var ci = HomeNetflix_cols[ri] || 0;
    var row = HomeNetflix_rows[ri];
    if (!row || !row.items[ci]) return;
    HomeNetflix_heroRow = ri;
    HomeNetflix_heroCol = ci;
    HomeNetflix_buildHero(row.items[ci], row.type, ri + '_' + ci);
}

/* ---------------- navigation / pan ---------------- */

function HomeNetflix_track(ri) {
    return document.getElementById('home_track_' + ri);
}

function HomeNetflix_trackWidth(ri) {
    var row = document.getElementById('home_row_' + ri);
    return row ? row.clientWidth - 56 : 1776;
}

function HomeNetflix_maxPan(ri) {
    return Math.max(0, HomeNetflix_rows[ri].items.length * HomeNetflix_rows[ri].pitch - HomeNetflix_trackWidth(ri));
}

function HomeNetflix_clampPan(ri) {
    HomeNetflix_pans[ri] = Math.max(0, Math.min(HomeNetflix_pans[ri], HomeNetflix_maxPan(ri)));
    var track = HomeNetflix_track(ri);
    if (track) track.style.transform = 'translateX(' + -HomeNetflix_pans[ri] + 'px)';
}

function HomeNetflix_ensureVisible(ri) {
    var pitch = HomeNetflix_rows[ri].pitch;
    var focusX = Math.round(HomeNetflix_trackWidth(ri) * 0.3);
    var left = HomeNetflix_cols[ri] * pitch - HomeNetflix_pans[ri];
    if (left < 0) HomeNetflix_pans[ri] = HomeNetflix_cols[ri] * pitch;
    else if (left > focusX) HomeNetflix_pans[ri] = HomeNetflix_cols[ri] * pitch - focusX;
    HomeNetflix_clampPan(ri);
}

function HomeNetflix_ensureRowVisible() {
    var inner = document.getElementById('home_rows_inner');
    var rowsEl = document.getElementById('home_rows');
    var rowEl = document.getElementById('home_row_' + HomeNetflix_focusRow);
    if (!inner || !rowsEl || !rowEl) return;
    var firstRow = HomeNetflix_firstNonEmptyRow();
    var scrolled = HomeNetflix_focusRow > firstRow && !HomeNetflix_focusHero;
    if (!scrolled) {
        inner.style.transform = 'translateY(0px)';
        return;
    }
    // Use expanded viewport height so CSS transition on #home_rows never clips scroll bounds
    var viewH = Math.max(rowsEl.clientHeight, 920);
    if (!HomeNetflix_scrollH) HomeNetflix_scrollH = inner.scrollHeight;
    var maxY = Math.max(0, HomeNetflix_scrollH - viewH + 40);
    var y = Math.max(0, Math.min(rowEl.offsetTop + 4, maxY));
    inner.style.transform = 'translateY(' + -y + 'px)';
}

function HomeNetflix_render() {
    if (ScreenObj[Main_Home]) {
        ScreenObj[Main_Home].posY = HomeNetflix_focusRow;
        ScreenObj[Main_Home].posX = HomeNetflix_cols[HomeNetflix_focusRow];
    }

    var heroBtn = document.getElementById('home_hero_btn');
    if (heroBtn) heroBtn.classList.toggle('home_hero_focused', HomeNetflix_focusHero);

    if (HomeNetflix_lastCardEl && HomeNetflix_lastCardEl.isConnected) HomeNetflix_lastCardEl.classList.remove('home_focused');
    if (HomeNetflix_lastRowEl && HomeNetflix_lastRowEl.isConnected) HomeNetflix_lastRowEl.classList.remove('home_row_focused');
    HomeNetflix_lastCardEl = null;
    HomeNetflix_lastRowEl = null;

    if (!HomeNetflix_focusHero) {
        var rowEl = document.getElementById('home_row_' + HomeNetflix_focusRow);
        if (rowEl) {
            rowEl.classList.add('home_row_focused');
            HomeNetflix_lastRowEl = rowEl;
        }
        var track = HomeNetflix_track(HomeNetflix_focusRow);
        var card = track && track.children[HomeNetflix_cols[HomeNetflix_focusRow]];
        if (card) {
            card.classList.add('home_focused');
            HomeNetflix_lastCardEl = card;
        }
        HomeNetflix_clampPan(HomeNetflix_focusRow);
    }

    var firstRow = HomeNetflix_firstNonEmptyRow();
    var scrollEl = document.getElementById('home_scroll');
    var scrolled = HomeNetflix_focusRow > firstRow && !HomeNetflix_focusHero;
    if (scrollEl) scrollEl.classList.toggle('home_scrolled', scrolled);

    HomeNetflix_ensureRowVisible();
}

function HomeNetflix_move(dx) {
    HomeNetflix_userMoved = true;
    if (HomeNetflix_focusHero) return;
    var row = HomeNetflix_rows[HomeNetflix_focusRow];
    if (!row.items.length) return;
    var col = Math.max(0, Math.min(row.items.length - 1, HomeNetflix_cols[HomeNetflix_focusRow] + dx));
    HomeNetflix_cols[HomeNetflix_focusRow] = col;
    var focusX = Math.round(HomeNetflix_trackWidth(HomeNetflix_focusRow) * 0.3);
    var left = col * row.pitch - HomeNetflix_pans[HomeNetflix_focusRow];
    if (dx > 0 && left > focusX) HomeNetflix_pans[HomeNetflix_focusRow] = col * row.pitch - focusX;
    if (dx < 0 && left < 0) HomeNetflix_pans[HomeNetflix_focusRow] = col * row.pitch;
    HomeNetflix_clampPan(HomeNetflix_focusRow);
    HomeNetflix_updateHeroFromFocus();
    HomeNetflix_render();
}

function HomeNetflix_moveRow(dy) {
    HomeNetflix_userMoved = true;

    if (HomeNetflix_focusHero) {
        if (dy > 0) {
            HomeNetflix_focusHero = false;
            HomeNetflix_ensureVisible(HomeNetflix_focusRow);
            HomeNetflix_render();
        }
        return;
    }

    var firstRow = HomeNetflix_firstNonEmptyRow();
    if (dy < 0 && HomeNetflix_focusRow === firstRow) {
        return;
    }

    var nr = HomeNetflix_focusRow;
    for (var step = 0; step < HomeNetflix_rows.length; step++) {
        nr += dy;
        if (nr < 0 || nr >= HomeNetflix_rows.length) return;
        if (HomeNetflix_rows[nr].items.length) break;
    }
    if (nr === HomeNetflix_focusRow || !HomeNetflix_rows[nr].items.length) return;
    var firstRow = HomeNetflix_firstNonEmptyRow();
    var wasScrolled = HomeNetflix_focusRow > firstRow;
    HomeNetflix_focusRow = nr;
    var isScrolled = HomeNetflix_focusRow > firstRow;
    var scrollEl = document.getElementById('home_scroll');
    if (scrollEl) scrollEl.classList.toggle('home_scrolled', isScrolled);

    HomeNetflix_ensureVisible(nr);
    if (isScrolled) {
        HomeNetflix_stopPreview();
    } else if (wasScrolled) {
        HomeNetflix_heroKey = '';
        HomeNetflix_updateHeroFromFocus();
    } else {
        HomeNetflix_updateHeroFromFocus();
    }
    HomeNetflix_render();
}

/* ---------------- open ---------------- */

function HomeNetflix_jumpRow(dir) {
    HomeNetflix_userMoved = true;
    var i;

    var firstRow = HomeNetflix_firstNonEmptyRow();
    if (dir < 0 && HomeNetflix_rows[firstRow].items.length) {
        HomeNetflix_focusHero = false;
        HomeNetflix_focusRow = firstRow;
        HomeNetflix_ensureVisible(HomeNetflix_focusRow);
        HomeNetflix_heroKey = '';
        HomeNetflix_updateHeroFromFocus();
        HomeNetflix_render();
        return;
    }

    HomeNetflix_focusHero = false;
    if (dir > 0) {
        for (i = HomeNetflix_rows.length - 1; i >= 0; i--) {
            if (HomeNetflix_rows[i].items.length) {
                HomeNetflix_focusRow = i;
                break;
            }
        }
    } else {
        for (i = 0; i < HomeNetflix_rows.length; i++) {
            if (HomeNetflix_rows[i].items.length) {
                HomeNetflix_focusRow = i;
                break;
            }
        }
    }
    HomeNetflix_ensureVisible(HomeNetflix_focusRow);
    if (HomeNetflix_focusRow > firstRow) {
        HomeNetflix_stopPreview();
    } else {
        HomeNetflix_heroKey = '';
        HomeNetflix_updateHeroFromFocus();
    }
    HomeNetflix_render();
}

function HomeNetflix_openFocused() {
    var ri = HomeNetflix_focusRow;
    var item = HomeNetflix_rows[ri].items[HomeNetflix_cols[ri]];
    if (!item) return;
    var id = ri + '_' + HomeNetflix_cols[ri];
    var type = HomeNetflix_rows[ri].type;

    HomeNetflix_opening = true;
    var videoBox = document.getElementById('home_hero_video');
    var isPreviewPlaying = videoBox && videoBox.classList.contains('home_hero_playing');
    var isSameLivePreview = Boolean(isPreviewPlaying && type === 'live' && Play_PreviewId && item.data && Play_PreviewId === item.data[14]);
    HomeNetflix_stopPreview(isSameLivePreview);
    Main_removeEventListener('keydown', HomeNetflix_key_fun);
    if (typeof Main_HideWelcomeDialog === 'function') Main_HideWelcomeDialog();

    if (type === 'live') {
        Main_OpenLiveStream(item.data, id, HomeNetflix_ids, HomeNetflix_key_fun, AddUser_UserHasToken(), 'Home');
    } else if (type === 'clip') {
        Main_OpenClip(item.data, id, HomeNetflix_ids, HomeNetflix_key_fun, 'Home');
    } else if (type === 'vod') {
        Main_OpenVodStart(item.data, id, HomeNetflix_ids, HomeNetflix_key_fun, 'Home');
    } else {
        Main_values.Main_gameSelected_id = item.data[0];
        Main_values.Main_gameSelected = item.data[1];
        Main_values.Main_BeforeAgame = Main_Home;
        Main_values.Main_Go = Main_aGame;
        Main_values.Main_BeforeAgameisSet = true;
        Main_addFocusVideoOffset = 0;
        Main_HideElementWithEle(ScreenObj[Main_Home].ScrollDoc);
        ScreenObj[Main_aGame].BeforeAgame = Main_Home;
        Main_SwitchScreen();
    }
}

/* ---------------- keys ---------------- */

function HomeNetflix_key_fun(event) {
    // Mirror Screens_handleKeyControls: while the welcome dialog is up,
    // the first key only dismisses it (no navigation / no open).
    if (typeof Main_isWelcomeDialogVisible === 'function' && Main_isWelcomeDialogVisible()) {
        Main_HideWelcomeDialog();
        event.preventDefault();
        return;
    }

    switch (event.keyCode) {
        case KEY_RIGHT:
            HomeNetflix_resetBack();
            HomeNetflix_move(1);
            event.preventDefault();
            break;
        case KEY_LEFT:
            HomeNetflix_resetBack();
            if (HomeNetflix_focusHero || HomeNetflix_cols[HomeNetflix_focusRow] === 0) {
                HomeNetflix_stopPreview();
                Main_removeEventListener('keydown', HomeNetflix_key_fun);
                Sidepannel_Start(HomeNetflix_key_fun);
            } else {
                HomeNetflix_move(-1);
            }
            event.preventDefault();
            break;
        case KEY_DOWN:
            HomeNetflix_resetBack();
            HomeNetflix_moveRow(1);
            event.preventDefault();
            break;
        case KEY_UP:
            HomeNetflix_resetBack();
            HomeNetflix_moveRow(-1);
            event.preventDefault();
            break;
        case KEY_PG_DOWN:
            HomeNetflix_resetBack();
            HomeNetflix_jumpRow(1);
            event.preventDefault();
            break;
        case KEY_PG_UP:
            HomeNetflix_resetBack();
            HomeNetflix_jumpRow(-1);
            event.preventDefault();
            break;
        case KEY_ENTER:
        case KEY_NUMPAD_1:
        case KEY_1:
        case KEY_PLAY:
        case KEY_PLAYPAUSE:
        case KEY_KEYBOARD_SPACE:
            HomeNetflix_resetBack();
            HomeNetflix_openFocused();
            event.preventDefault();
            break;
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            if (HomeNetflix_backArmed) {
                HomeNetflix_resetBack();
                HomeNetflix_stopPreview();
                if (Main_IsOn_OSInterface) OSInterface_mclose(false);
            } else {
                HomeNetflix_backArmed = true;
                HomeNetflix_backTimer = Main_setTimeout(HomeNetflix_resetBack, 2500, HomeNetflix_backTimer);
                if (Main_IsOn_OSInterface) {
                    OSInterface_showToast('Pulsa Atrás de nuevo para salir');
                } else if (typeof Main_showWarningDialog === 'function') {
                    Main_showWarningDialog('Pulsa Atrás de nuevo para salir', 2500);
                }
            }
            event.preventDefault();
            break;
    }
}

function HomeNetflix_resetBack() {
    HomeNetflix_backArmed = false;
    HomeNetflix_backTimer = Main_clearTimeout(HomeNetflix_backTimer);
}

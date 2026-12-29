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
var HomeNetflix_heroName = '';
var HomeNetflix_heroLogin = '';
var HomeNetflix_previewTimer = null;
var HomeNetflix_previewSeq = 0;
var HomeNetflix_previewItem = null;
var HomeNetflix_previewType = '';
var HomeNetflix_previewActive = false;
var HomeNetflix_uptimeTimer = null;
var HomeNetflix_followingSig = '';
var HomeNetflix_heroBuilt = false;
var HomeNetflix_loaded = false;
var HomeNetflix_loading = false;
var HomeNetflix_liveRetried = false;
var HomeNetflix_liveAuthRetried = false;
var HomeNetflix_topVodStarted = false;
var HomeNetflix_loadSeq = 0;
var HomeNetflix_pending = 0;
var HomeNetflix_loadHadItems = false;
var HomeNetflix_loadAnyResponse = false;
var HomeNetflix_loadPreserveFocus = false;
var HomeNetflix_userMoved = false;
var HomeNetflix_loadedAt = 0;
var HomeNetflix_topRefreshSeq = 0;
var HomeNetflix_topRefreshing = false;
var HomeNetflix_topRefreshTimer = null;
var HomeNetflix_restartPreviewOnLoad = false;
var HomeNetflix_splashReadySent = false;
var HomeNetflix_row0Done = false;
var HomeNetflix_row3Done = false;
var HomeNetflix_secondaryTimer = null;
var HomeNetflix_secondaryStarted = false;
var HomeNetflix_focusHero = false;
var HomeNetflix_opening = false;
var HomeNetflix_backArmed = false;
var HomeNetflix_backTimer = null;
var HomeNetflix_keyEnterTimer = null;
var HomeNetflix_keyEnterTriggered = false;
var HomeNetflix_cardHoldTimer = null;
var HomeNetflix_cardHoldTriggered = false;
var HomeNetflix_cardDownX = 0;
var HomeNetflix_cardDownY = 0;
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
        if (HomeNetflix_hasAnyItems()) HomeNetflix_signalSplashReady(true);
        HomeNetflix_heroKey = '';
        HomeNetflix_updateHeroFromFocus();
        // Refresh in background if the data is stale (>10 min).
        if (Date.now() - HomeNetflix_loadedAt > 600000 && !HomeNetflix_loading) {
            HomeNetflix_loadAll();
        }
    }
    HomeNetflix_startUptimeTimer();
}

function HomeNetflix_exit_fun() {
    HomeNetflix_stopUptimeTimer();
    HomeNetflix_secondaryTimer = Main_clearTimeout(HomeNetflix_secondaryTimer);
    HomeNetflix_topRefreshTimer = Main_clearTimeout(HomeNetflix_topRefreshTimer);
    HomeNetflix_topRefreshing = false;
    HomeNetflix_stopPreview(false);
    HomeNetflix_keyEnterTimer = Main_clearTimeout(HomeNetflix_keyEnterTimer);
    HomeNetflix_cardHoldTimer = Main_clearTimeout(HomeNetflix_cardHoldTimer);
    HomeNetflix_keyEnterTriggered = false;
    Main_removeEventListener('keyup', HomeNetflix_key_up);
    document.body.classList.remove('home_active');
    Main_removeEventListener('keydown', HomeNetflix_key_fun);
    if (ScreenObj[Main_Home].ScrollDoc) Main_HideElementWithEle(ScreenObj[Main_Home].ScrollDoc);
    Main_ShowElement('topbar');
}

function HomeNetflix_escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function HomeNetflix_startUptimeTimer() {
    HomeNetflix_stopUptimeTimer();
    HomeNetflix_uptimeTimer = window.setInterval(function () {
        if (Main_values.Main_Go !== Main_Home || Main_isStopped) return;
        HomeNetflix_refreshUptimes();
    }, 60000);
}

function HomeNetflix_stopUptimeTimer() {
    if (HomeNetflix_uptimeTimer) {
        window.clearInterval(HomeNetflix_uptimeTimer);
        HomeNetflix_uptimeTimer = null;
    }
}

function HomeNetflix_refreshUptimes() {
    var heroRow = HomeNetflix_rows[HomeNetflix_heroRow];
    var heroItem = heroRow && heroRow.items ? heroRow.items[HomeNetflix_heroCol] : null;
    if (heroItem && heroRow.type === 'live') {
        var heroUpEl = document.getElementById('home_hero_uptime');
        if (heroUpEl) {
            var up = HomeNetflix_formatLiveUptime(heroItem);
            heroUpEl.textContent = up;
            heroUpEl.style.display = up ? '' : 'none';
        }
    }
    var list = document.getElementById('home_hero_following_list');
    var items = HomeNetflix_rows[0] && HomeNetflix_rows[0].items ? HomeNetflix_rows[0].items : [];
    if (!list || !items.length) return;
    var nodes = list.children;
    for (var i = 0; i < nodes.length && i < items.length; i++) {
        var timeEl = nodes[i].querySelector('.home_hero_following_time');
        if (timeEl) {
            var itUp = HomeNetflix_formatLiveUptime(items[i]);
            timeEl.textContent = itUp;
            timeEl.style.display = itUp ? '' : 'none';
        }
    }
}

/* ---------------- data ---------------- */

function HomeNetflix_parseResponse(res) {
    if (!res) return null;
    if (typeof res.status === 'number' && res.status !== 200) return null;

    try {
        var body = res.responseText !== undefined ? res.responseText : res;
        if (typeof body === 'string') {
            if (!body) return null;
            return JSON.parse(body);
        }
        return body || null;
    } catch (e) {
        return null;
    }
}

function HomeNetflix_hasAnyItems() {
    for (var i = 0; i < HomeNetflix_rows.length; i++) {
        if (HomeNetflix_rows[i].items.length) return true;
    }
    return false;
}

function HomeNetflix_firstNonEmptyRow() {
    for (var i = 0; i < HomeNetflix_rows.length; i++) {
        if (HomeNetflix_rows[i].items.length) return i;
    }
    return 3;
}

function HomeNetflix_isAutoFocus() {
    return !HomeNetflix_userMoved && !HomeNetflix_loadPreserveFocus;
}

function HomeNetflix_applyInitialFocus() {
    if (!HomeNetflix_hasAnyItems()) return;

    var first = HomeNetflix_firstNonEmptyRow();
    HomeNetflix_focusRow = first;
    HomeNetflix_focusHero = false;

    var row = HomeNetflix_rows[first];
    var ci = HomeNetflix_cols[first] || 0;
    if (!row.items[ci]) {
        ci = 0;
        HomeNetflix_cols[first] = 0;
    }

    var item = row.items[ci];
    if (item) {
        HomeNetflix_heroRow = first;
        HomeNetflix_heroCol = ci;
        HomeNetflix_buildHero(item, row.type, first + '_' + ci);
    }
}

function HomeNetflix_keepFocusValid() {
    var row = HomeNetflix_rows[HomeNetflix_focusRow];
    if (!row || !row.items.length) {
        if (HomeNetflix_hasAnyItems()) {
            HomeNetflix_focusRow = HomeNetflix_firstNonEmptyRow();
            HomeNetflix_focusHero = false;
            HomeNetflix_updateHeroFromFocus();
        }
        return;
    }

    var max = row.items.length - 1;
    if (HomeNetflix_cols[HomeNetflix_focusRow] > max) {
        HomeNetflix_cols[HomeNetflix_focusRow] = max > 0 ? max : 0;
    }
}

function HomeNetflix_showEmptyHero() {
    HomeNetflix_heroKey = '';
    HomeNetflix_heroBuilt = false;
    HomeNetflix_followingSig = '';
    var hero = document.getElementById('home_hero');
    if (hero) {
        hero.innerHTML = '<div class="home_hero_loading">No se pudo cargar el inicio. Vuelve a entrar o pulsa actualizar.</div>';
    }
}

function HomeNetflix_setRowItems(ri, items) {
    if (!HomeNetflix_rows[ri]) return;

    HomeNetflix_rows[ri].items = items || [];

    var rowEl = document.getElementById('home_row_' + ri);
    if (rowEl) rowEl.style.display = HomeNetflix_rows[ri].items.length ? '' : 'none';

    HomeNetflix_buildRow(ri);

    var homeObj = ScreenObj[Main_Home];
    if (homeObj && homeObj.DataObj) {
        for (var k in homeObj.DataObj) {
            if (Object.prototype.hasOwnProperty.call(homeObj.DataObj, k) && k.indexOf(ri + '_') === 0) delete homeObj.DataObj[k];
        }
        for (var i = 0; i < HomeNetflix_rows[ri].items.length; i++) {
            homeObj.DataObj[ri + '_' + i] = HomeNetflix_rows[ri].items[i].data;
        }
    }

    HomeNetflix_scrollH = 0;
    if (HomeNetflix_isAutoFocus()) HomeNetflix_applyInitialFocus();
    else HomeNetflix_keepFocusValid();

    if (Main_values.Main_Go === Main_Home) HomeNetflix_render();
}

function HomeNetflix_failRow(ri, seq) {
    if (seq !== HomeNetflix_loadSeq) return;
    if (!HomeNetflix_rows[ri].items.length) HomeNetflix_setRowItems(ri, []);
    HomeNetflix_requestDone(seq);
}

function HomeNetflix_requestDone(seq) {
    if (seq !== HomeNetflix_loadSeq) return;
    if (HomeNetflix_pending > 0) HomeNetflix_pending--;
    if (HomeNetflix_pending === 0) HomeNetflix_finishLoad(seq);
}

function HomeNetflix_finishLoad(seq) {
    if (seq !== HomeNetflix_loadSeq) return;
    HomeNetflix_loading = false;

    if (HomeNetflix_loadHadItems || HomeNetflix_hasAnyItems()) {
        HomeNetflix_loaded = true;
        if (HomeNetflix_loadAnyResponse || !HomeNetflix_loadedAt) HomeNetflix_loadedAt = Date.now();
    } else {
        HomeNetflix_loaded = false;
        HomeNetflix_loadedAt = 0;
    }

    if (HomeNetflix_isAutoFocus() && HomeNetflix_hasAnyItems()) HomeNetflix_applyInitialFocus();
    else if (!HomeNetflix_hasAnyItems()) HomeNetflix_showEmptyHero();

    if (Main_values.Main_Go === Main_Home) {
        if (typeof Main_HideLoadDialog === 'function') Main_HideLoadDialog();
        HomeNetflix_render();
        // A user-requested refresh must restart the hero preview with fresh data.
        if (HomeNetflix_restartPreviewOnLoad) {
            HomeNetflix_restartPreviewOnLoad = false;
            HomeNetflix_rebuildHeroForRefresh();
        }
    }

    // All requests settled (loaded or failed): never keep the splash up.
    HomeNetflix_signalSplashReady(true);
}

function HomeNetflix_signalSplashReady(force) {
    if (HomeNetflix_splashReadySent) return;
    if (!force && !(HomeNetflix_row0Done && HomeNetflix_row3Done)) return;
    HomeNetflix_splashReadySent = true;
    if (typeof OSInterface_homeReady === 'function') OSInterface_homeReady();
}

function HomeNetflix_startTopVod(seq) {
    if (seq !== HomeNetflix_loadSeq || HomeNetflix_topVodStarted || typeof topVodQuery === 'undefined') return false;

    HomeNetflix_topVodStarted = true;
    HomeNetflix_pending++;
    FullxmlHttpGet(
        PlayClip_BaseUrl,
        Play_base_backup_headers_Array,
        HomeNetflix_onVod,
        HomeNetflix_onVodError,
        seq,
        null,
        'POST',
        topVodQuery.replace('%a', 'ARCHIVE').replace('%l', '')
    );
    return true;
}

function HomeNetflix_sendLive(seq) {
    if (seq !== HomeNetflix_loadSeq) return;

    var livePost = liveQuery.replace('%l', '').replace('%c', '');
    FullxmlHttpGet(
        PlayClip_BaseUrl,
        Play_base_backup_headers_Array,
        HomeNetflix_onLiveResponse,
        HomeNetflix_onLiveError,
        seq,
        null,
        'POST',
        livePost
    );
}

function HomeNetflix_loadAll() {
    var seq = ++HomeNetflix_loadSeq;
    // Any in-flight top-row refresh is superseded by this full load.
    HomeNetflix_topRefreshSeq++;
    HomeNetflix_topRefreshing = false;
    HomeNetflix_loading = true;
    HomeNetflix_pending = 0;
    HomeNetflix_loadHadItems = false;
    HomeNetflix_loadAnyResponse = false;
    HomeNetflix_loadPreserveFocus = HomeNetflix_hasAnyItems();
    HomeNetflix_liveRetried = false;
    HomeNetflix_liveAuthRetried = false;
    HomeNetflix_topVodStarted = false;
    // Splash: no Following-Live request runs without a user token,
    // so that row is settled from the start in that case.
    HomeNetflix_row0Done = !AddUser_UserHasToken();
    HomeNetflix_row3Done = false;
    HomeNetflix_secondaryStarted = false;
    HomeNetflix_secondaryTimer = Main_clearTimeout(HomeNetflix_secondaryTimer);

    if (Main_values.Main_Go === Main_Home && !HomeNetflix_loadPreserveFocus && typeof Main_showLoadDialog === 'function') {
        Main_showLoadDialog();
    }

    if (AddUser_UserHasToken() && typeof userLiveQuery !== 'undefined' && typeof Main_OAuth_User_Headers !== 'undefined') {
        HomeNetflix_pending++;
        FullxmlHttpGet(
            PlayClip_BaseUrl,
            Main_OAuth_User_Headers,
            HomeNetflix_onFollowingParsed,
            HomeNetflix_onFollowingError,
            seq,
            null,
            'POST',
            userLiveQuery.replace('%y', '')
        );
    } else {
        HomeNetflix_setRowItems(0, []);
    }

    HomeNetflix_pending++;
    HomeNetflix_sendLive(seq);

    // Defer secondary rows (VODs, Games, Clips) slightly so the top view
    // (followed live + top live + preview) gets full network/CPU priority.
    HomeNetflix_secondaryTimer = Main_setTimeout(
        function () {
            HomeNetflix_startSecondaryRows(seq);
        },
        450,
        HomeNetflix_secondaryTimer
    );

    if (HomeNetflix_pending === 0) HomeNetflix_finishLoad(seq);
}

function HomeNetflix_startSecondaryRows(seq) {
    if (seq !== HomeNetflix_loadSeq || HomeNetflix_secondaryStarted) return;
    HomeNetflix_secondaryStarted = true;
    HomeNetflix_secondaryTimer = Main_clearTimeout(HomeNetflix_secondaryTimer);

    if (AddUser_UserHasToken() && typeof userVodQuery !== 'undefined' && typeof Main_OAuth_User_Headers !== 'undefined') {
        HomeNetflix_pending++;
        FullxmlHttpGet(
            PlayClip_BaseUrl,
            Main_OAuth_User_Headers,
            HomeNetflix_onFollowingVod,
            HomeNetflix_onFollowingVodError,
            seq,
            null,
            'POST',
            userVodQuery.replace('%x', 'ARCHIVE').replace('%t', 'TIME').replace('%y', '')
        );
    } else {
        HomeNetflix_setRowItems(1, []);
    }

    if (typeof gamesQuery !== 'undefined') {
        HomeNetflix_pending++;
        FullxmlHttpGet(
            PlayClip_BaseUrl,
            Play_base_backup_headers_Array,
            HomeNetflix_onGames,
            HomeNetflix_onGamesError,
            seq,
            null,
            'POST',
            gamesQuery.replace('%y', '')
        );
    }

    if (!AddUser_UserHasToken() || typeof userVodQuery === 'undefined') {
        HomeNetflix_startTopVod(seq);
    }

    if (typeof topClipQuery !== 'undefined') {
        HomeNetflix_pending++;
        FullxmlHttpGet(
            PlayClip_BaseUrl,
            Play_base_backup_headers_Array,
            HomeNetflix_onClips,
            HomeNetflix_onClipsError,
            seq,
            null,
            'POST',
            topClipQuery.replace('%t', 'LAST_WEEK').replace('%l', '')
        );
    }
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

function HomeNetflix_onFollowingError(seq) {
    if (seq !== HomeNetflix_loadSeq) return;
    HomeNetflix_row0Done = true;
    HomeNetflix_signalSplashReady(false);
    HomeNetflix_failRow(0, seq);
}

function HomeNetflix_parseFollowingLive(d) {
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
    return items;
}

function HomeNetflix_onFollowingParsed(res, seq) {
    if (seq !== HomeNetflix_loadSeq) return;

    var d = HomeNetflix_parseResponse(res);
    if (!d) {
        HomeNetflix_row0Done = true;
        HomeNetflix_signalSplashReady(false);
        HomeNetflix_failRow(0, seq);
        return;
    }

    HomeNetflix_loadAnyResponse = true;
    var items = HomeNetflix_parseFollowingLive(d);
    if (items.length) HomeNetflix_loadHadItems = true;
    HomeNetflix_setRowItems(0, items);
    HomeNetflix_row0Done = true;
    HomeNetflix_signalSplashReady(false);
    if (Main_values.Main_Go === Main_Home && items.length && typeof Main_HideLoadDialog === 'function') {
        Main_HideLoadDialog();
    }
    if (HomeNetflix_row0Done && HomeNetflix_row3Done) HomeNetflix_startSecondaryRows(seq);
    HomeNetflix_renderFollowingSummary();
    HomeNetflix_requestDone(seq);
}

function HomeNetflix_refreshToast(text) {
    if (Main_IsOn_OSInterface && typeof OSInterface_showToast === 'function') OSInterface_showToast(text);
    else if (typeof Main_showWarningDialog === 'function') Main_showWarningDialog(text, 1500);
}

function HomeNetflix_applyFollowingRefresh(items) {
    HomeNetflix_topRefreshTimer = Main_clearTimeout(HomeNetflix_topRefreshTimer);
    var keepLogin = '';
    if (HomeNetflix_focusRow === 0 && HomeNetflix_rows[0].items[HomeNetflix_cols[0]]) {
        var cur = HomeNetflix_rows[0].items[HomeNetflix_cols[0]];
        keepLogin = cur && cur.data ? cur.data[6] : '';
    }
    if (items.length) HomeNetflix_loadHadItems = true;
    var wasPreserve = HomeNetflix_loadPreserveFocus;
    HomeNetflix_loadPreserveFocus = true;
    HomeNetflix_setRowItems(0, items);
    HomeNetflix_loadPreserveFocus = wasPreserve;
    if (keepLogin && items.length && HomeNetflix_focusRow === 0) {
        for (var i = 0; i < items.length; i++) {
            if (items[i].data && items[i].data[6] === keepLogin) {
                HomeNetflix_cols[0] = i;
                break;
            }
        }
        HomeNetflix_ensureVisible(0);
    }
    HomeNetflix_loadedAt = Date.now();
    HomeNetflix_followingSig = '';
    HomeNetflix_heroKey = '';
    HomeNetflix_renderFollowingSummary();
    if (Main_values.Main_Go === Main_Home) {
        HomeNetflix_stopPreview(false);
        HomeNetflix_rebuildHeroForRefresh();
        HomeNetflix_render();
    }
}

function HomeNetflix_onFollowingRefresh(res, seq) {
    if (seq !== HomeNetflix_topRefreshSeq) return;
    HomeNetflix_topRefreshTimer = Main_clearTimeout(HomeNetflix_topRefreshTimer);
    HomeNetflix_topRefreshing = false;
    var d = HomeNetflix_parseResponse(res);
    if (!d) {
        HomeNetflix_refreshToast('No se pudo actualizar');
        return;
    }
    HomeNetflix_applyFollowingRefresh(HomeNetflix_parseFollowingLive(d));
    HomeNetflix_refreshToast('Actualizado');
}

function HomeNetflix_onFollowingRefreshError(seq) {
    if (seq !== HomeNetflix_topRefreshSeq) return;
    HomeNetflix_topRefreshTimer = Main_clearTimeout(HomeNetflix_topRefreshTimer);
    HomeNetflix_topRefreshing = false;
    HomeNetflix_refreshToast('No se pudo actualizar');
}

function HomeNetflix_refreshTop() {
    if (HomeNetflix_topRefreshing) return;
    // Only block if the initial primary rows (row 0 / row 3) are still loading.
    if (HomeNetflix_loading && !(HomeNetflix_row0Done && HomeNetflix_row3Done)) return;

    // With a logged-in user and a visible followed-live row, refresh only that
    // row (it feeds the top-left list and the first row of channels) and
    // restart the preview.
    if (
        AddUser_UserHasToken() &&
        typeof userLiveQuery !== 'undefined' &&
        typeof Main_OAuth_User_Headers !== 'undefined' &&
        HomeNetflix_rows[0] &&
        HomeNetflix_rows[0].items.length
    ) {
        HomeNetflix_topRefreshing = true;
        var seq = ++HomeNetflix_topRefreshSeq;
        HomeNetflix_topRefreshTimer = Main_clearTimeout(HomeNetflix_topRefreshTimer);
        HomeNetflix_topRefreshTimer = Main_setTimeout(
            function () {
                if (seq !== HomeNetflix_topRefreshSeq) return;
                HomeNetflix_topRefreshSeq++;
                HomeNetflix_topRefreshing = false;
                HomeNetflix_refreshToast('No se pudo actualizar');
            },
            8000,
            HomeNetflix_topRefreshTimer
        );
        HomeNetflix_refreshToast('Actualizando…');
        FullxmlHttpGet(
            PlayClip_BaseUrl,
            Main_OAuth_User_Headers,
            HomeNetflix_onFollowingRefresh,
            HomeNetflix_onFollowingRefreshError,
            seq,
            null,
            'POST',
            userLiveQuery.replace('%y', '')
        );
        return;
    }

    // No visible followed-live list (no user token or nobody live):
    // refresh all Home data instead (focus and visible rows are preserved;
    // no blocking loading dialog), then re-request the preview.
    HomeNetflix_refreshToast('Actualizando…');
    HomeNetflix_restartPreviewOnLoad = true;
    HomeNetflix_loadAll();
}

function HomeNetflix_onFollowingVodError(seq) {
    if (seq !== HomeNetflix_loadSeq) return;
    if (!HomeNetflix_rows[1].items.length) HomeNetflix_setRowItems(1, []);
    if (!HomeNetflix_topVodStarted) HomeNetflix_startTopVod(seq);
    HomeNetflix_requestDone(seq);
}

function HomeNetflix_onFollowingVod(res, seq) {
    if (seq !== HomeNetflix_loadSeq) return;

    var d = HomeNetflix_parseResponse(res);
    if (!d) {
        HomeNetflix_onFollowingVodError(seq);
        return;
    }

    HomeNetflix_loadAnyResponse = true;
    var items = [];
    var recent = [];
    var cutoff = Date.now() - 14 * 86400000;
    if (d.data && d.data.currentUser && d.data.currentUser.followedVideos && d.data.currentUser.followedVideos.edges) {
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

    var row1Items = items.slice(0, 24);
    if (row1Items.length) HomeNetflix_loadHadItems = true;
    HomeNetflix_setRowItems(1, row1Items);

    if (row1Items.length) {
        var popPool = recent.length >= 4 ? recent.slice() : items.slice();
        popPool.sort(function (a, b) {
            return (b.data[13] || 0) - (a.data[13] || 0);
        });
        var row2Items = popPool.slice(0, 24);
        if (row2Items.length) HomeNetflix_loadHadItems = true;
        HomeNetflix_setRowItems(2, row2Items);
    } else {
        HomeNetflix_setRowItems(2, []);
        if (!HomeNetflix_topVodStarted) HomeNetflix_startTopVod(seq);
    }

    HomeNetflix_requestDone(seq);
}

function HomeNetflix_onLiveResponse(resultObj, seq) {
    if (seq !== HomeNetflix_loadSeq) return;

    var status = resultObj && typeof resultObj.status === 'number' ? resultObj.status : 200;
    if (status !== 200) {
        if ((status === 401 || status === 403) && !HomeNetflix_liveAuthRetried) {
            HomeNetflix_liveAuthRetried = true;
            AddCode_AppToken(0, HomeNetflix_retryLiveToken, HomeNetflix_onLiveAuthError, seq);
            return;
        }
        if (
            status === 429 &&
            !AddUser_UserHasToken() &&
            typeof Main_showWarningDialog === 'function' &&
            typeof STR_NO_TOKEN_WARNING_429 !== 'undefined'
        ) {
            Main_showWarningDialog(STR_NO_TOKEN_WARNING_429, 10000);
        }
        HomeNetflix_onLiveError(seq);
        return;
    }

    var parsed = HomeNetflix_parseResponse(resultObj);
    if (!parsed) {
        HomeNetflix_onLiveError(seq);
        return;
    }
    HomeNetflix_onLiveParsed(parsed, seq);
}

function HomeNetflix_retryLiveToken(seq) {
    if (seq !== HomeNetflix_loadSeq) return;
    HomeNetflix_sendLive(seq);
}

function HomeNetflix_onLiveAuthError(seq) {
    if (seq !== HomeNetflix_loadSeq) return;
    HomeNetflix_onLiveError(seq);
}

function HomeNetflix_onLiveError(seq) {
    if (seq !== HomeNetflix_loadSeq) return;
    HomeNetflix_row3Done = true;
    HomeNetflix_signalSplashReady(false);
    HomeNetflix_failRow(3, seq);
}

function HomeNetflix_parseLiveResponse(responseObj) {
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
    return items;
}

function HomeNetflix_onLiveParsed(responseObj, seq) {
    if (seq !== HomeNetflix_loadSeq) return;

    HomeNetflix_loadAnyResponse = true;
    var items = HomeNetflix_parseLiveResponse(responseObj);

    if (!items.length && !HomeNetflix_liveRetried) {
        // One retry: headers may have been rebuilt after the first attempt.
        HomeNetflix_liveRetried = true;
        HttpGetSetMainHeader();
        if (AddUser_UserIsSet()) HttpGetSetUserHeader();
        HomeNetflix_sendLive(seq);
        return;
    }

    if (items.length) HomeNetflix_loadHadItems = true;
    HomeNetflix_setRowItems(3, items);
    HomeNetflix_row3Done = true;
    HomeNetflix_signalSplashReady(false);
    if (Main_values.Main_Go === Main_Home && items.length && typeof Main_HideLoadDialog === 'function') {
        Main_HideLoadDialog();
    }
    if (HomeNetflix_row0Done && HomeNetflix_row3Done) HomeNetflix_startSecondaryRows(seq);
    HomeNetflix_requestDone(seq);
}

function HomeNetflix_onGamesError(seq) {
    if (seq !== HomeNetflix_loadSeq) return;
    HomeNetflix_failRow(4, seq);
}

function HomeNetflix_onGames(res, seq) {
    if (seq !== HomeNetflix_loadSeq) return;

    var d = HomeNetflix_parseResponse(res);
    if (!d) {
        HomeNetflix_onGamesError(seq);
        return;
    }

    HomeNetflix_loadAnyResponse = true;
    var items = [];
    if (d.data && d.data.games && d.data.games.edges) {
        var edges = d.data.games.edges;
        for (var i = 0; i < edges.length && items.length < 24; i++) {
            var node = edges[i].node;
            if (!node || !node.boxArtURL) continue;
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
    if (items.length) HomeNetflix_loadHadItems = true;
    HomeNetflix_setRowItems(4, items);
    HomeNetflix_requestDone(seq);
}

function HomeNetflix_onVodError(seq) {
    if (seq !== HomeNetflix_loadSeq) return;
    HomeNetflix_failRow(2, seq);
}

function HomeNetflix_onVod(res, seq) {
    if (seq !== HomeNetflix_loadSeq) return;

    var d = HomeNetflix_parseResponse(res);
    if (!d) {
        HomeNetflix_onVodError(seq);
        return;
    }

    HomeNetflix_loadAnyResponse = true;
    var recent = [];
    var all = [];
    var cutoff = Date.now() - 14 * 86400000;
    if (d.data && d.data.games && d.data.games.edges) {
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
    var rowItems = pool.slice(0, 24);
    if (rowItems.length) HomeNetflix_loadHadItems = true;
    HomeNetflix_setRowItems(2, rowItems);
    HomeNetflix_requestDone(seq);
}

function HomeNetflix_onClipsError(seq) {
    if (seq !== HomeNetflix_loadSeq) return;
    HomeNetflix_failRow(5, seq);
}

function HomeNetflix_onClips(res, seq) {
    if (seq !== HomeNetflix_loadSeq) return;

    var d = HomeNetflix_parseResponse(res);
    if (!d) {
        HomeNetflix_onClipsError(seq);
        return;
    }

    HomeNetflix_loadAnyResponse = true;
    var items = [];
    if (d.data && d.data.games && d.data.games.edges) {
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
    if (items.length) HomeNetflix_loadHadItems = true;
    HomeNetflix_setRowItems(5, items);
    HomeNetflix_requestDone(seq);
}

/* ---------------- DOM ---------------- */

function HomeNetflix_cardHtml(ri, item, i) {
    var rowType = HomeNetflix_rows[ri].type;
    var cls = rowType === 'game' ? 'home_card home_card_game' : 'home_card home_card_stream';
    var badgeDot = rowType === 'live' ? '<span class="home_badge_dot"></span>' : '';
    var badge = item.badge ? '<span class="home_badge">' + badgeDot + HomeNetflix_escapeHtml(item.badge) + '</span>' : '';
    var safeName = HomeNetflix_escapeHtml(item.name);
    var safeSub = HomeNetflix_escapeHtml(item.sub);
    var metaInner = item.avatar
        ? '<div class="home_meta_row"><img class="home_avatar" loading="lazy" decoding="async" src="' + item.avatar + '">' +
          '<div class="home_meta_text"><div class="home_name">' + safeName + '</div>' +
          '<div class="home_sub">' + safeSub + '</div></div></div>'
        : '<div class="home_name">' + safeName + '</div><div class="home_sub">' + safeSub + '</div>';
    return (
        '<div class="' + cls + '" id="home_card_' + ri + '_' + i + '">' +
        '<div class="home_thumb" id="home_thumb_' + ri + '_' + i + '"><img loading="lazy" decoding="async" src="' + item.thumb + '">' + badge + '</div>' +
        '<div class="home_meta">' + metaInner + '</div></div>'
    );
}

function HomeNetflix_findCardEl(target, boundary) {
    var el = target;
    while (el && el !== boundary) {
        if (el.id && el.id.indexOf('home_card_') === 0) return el;
        el = el.parentNode;
    }
    return null;
}

function HomeNetflix_buildRow(ri) {
    var track = document.getElementById('home_track_' + ri);
    if (!track) return;
    var html = '';
    var items = HomeNetflix_rows[ri].items;
    for (var i = 0; i < items.length; i++) html += HomeNetflix_cardHtml(ri, items[i], i);
    track.innerHTML = html;

    if (!track.getAttribute('data-delegated')) {
        track.setAttribute('data-delegated', '1');
        track.addEventListener('click', HomeNetflix_onCardClick);
        track.addEventListener('mousedown', HomeNetflix_onCardPointerDown);
        track.addEventListener('mouseup', HomeNetflix_onCardPointerUp);
        track.addEventListener('mouseleave', HomeNetflix_onCardPointerCancel);
        track.addEventListener('touchstart', HomeNetflix_onCardPointerDown, { passive: true });
        track.addEventListener('touchend', HomeNetflix_onCardPointerUp);
        track.addEventListener('touchcancel', HomeNetflix_onCardPointerCancel);
        track.addEventListener('touchmove', HomeNetflix_onCardTouchMove, { passive: true });
    }
}

function HomeNetflix_parseCardId(el) {
    if (!el || !el.id) return null;
    var parts = el.id.split('_');
    var ri = parseInt(parts[2], 10);
    var ci = parseInt(parts[3], 10);
    if (isNaN(ri) || isNaN(ci)) return null;
    return { ri: ri, ci: ci };
}

function HomeNetflix_holdDelay() {
    var timeout = typeof Screens_KeyUptimeout === 'number' ? Screens_KeyUptimeout : 400;
    return Math.min(Math.max(timeout, 400), 700);
}

function HomeNetflix_onCardPointerDown(event) {
    if (event.type === 'mousedown' && event.button !== 0) return;
    var cardEl = HomeNetflix_findCardEl(event.target, event.currentTarget);
    var pos = HomeNetflix_parseCardId(cardEl);
    if (!pos) return;
    var row = HomeNetflix_rows[pos.ri];
    if (!row || (row.type !== 'live' && row.type !== 'vod' && row.type !== 'clip')) return;

    HomeNetflix_cardHoldTimer = Main_clearTimeout(HomeNetflix_cardHoldTimer);
    HomeNetflix_cardHoldTriggered = false;
    var pt = event.touches && event.touches[0] ? event.touches[0] : event;
    HomeNetflix_cardDownX = pt.clientX || 0;
    HomeNetflix_cardDownY = pt.clientY || 0;

    HomeNetflix_cardHoldTimer = Main_setTimeout(
        function () {
            HomeNetflix_focusRow = pos.ri;
            HomeNetflix_cols[pos.ri] = pos.ci;
            HomeNetflix_focusHero = false;
            HomeNetflix_userMoved = true;
            HomeNetflix_cardHoldTriggered = HomeNetflix_openChannelForItem(pos.ri, pos.ci);
        },
        HomeNetflix_holdDelay(),
        HomeNetflix_cardHoldTimer
    );
}

function HomeNetflix_onCardPointerUp() {
    HomeNetflix_cardHoldTimer = Main_clearTimeout(HomeNetflix_cardHoldTimer);
}

function HomeNetflix_onCardPointerCancel() {
    HomeNetflix_cardHoldTimer = Main_clearTimeout(HomeNetflix_cardHoldTimer);
    HomeNetflix_cardHoldTriggered = false;
}

function HomeNetflix_onCardTouchMove(event) {
    if (!HomeNetflix_cardHoldTimer || !event.touches || !event.touches[0]) return;
    var dx = event.touches[0].clientX - HomeNetflix_cardDownX;
    var dy = event.touches[0].clientY - HomeNetflix_cardDownY;
    if (Math.abs(dx) > 12 || Math.abs(dy) > 12) {
        HomeNetflix_onCardPointerCancel();
    }
}

function HomeNetflix_onCardClick(event) {
    if (HomeNetflix_cardHoldTriggered) {
        HomeNetflix_cardHoldTriggered = false;
        event.preventDefault();
        event.stopPropagation();
        return;
    }
    if (Main_values.Main_Go !== Main_Home || HomeNetflix_opening) return;
    var cardEl = HomeNetflix_findCardEl(event.target, event.currentTarget);
    var pos = HomeNetflix_parseCardId(cardEl);
    if (!pos) return;
    HomeNetflix_focusRow = pos.ri;
    HomeNetflix_cols[pos.ri] = pos.ci;
    HomeNetflix_focusHero = false;
    HomeNetflix_userMoved = true;
    HomeNetflix_ensureVisible(pos.ri);
    HomeNetflix_render();
    HomeNetflix_openFocused();
}

function HomeNetflix_ensureHeroShell(hero) {
    if (HomeNetflix_heroBuilt && document.getElementById('home_hero_video') && document.getElementById('home_hero_following')) {
        return;
    }
    hero.innerHTML =
        '<div class="home_hero_video" id="home_hero_video"><img class="home_hero_img" id="home_hero_img"></div>' +
        '<div class="home_hero_shade"></div>' +
        '<div class="home_hero_info">' +
        '<div class="home_hero_channel" id="home_hero_channel"></div>' +
        '<div class="home_hero_title" id="home_hero_title"></div>' +
        '<div class="home_hero_meta">' +
        '<span class="home_hero_pill" id="home_hero_pill"></span>' +
        '<span class="home_hero_meta_text" id="home_hero_badge"></span>' +
        '<span class="home_hero_meta_text" id="home_hero_uptime"></span>' +
        '</div>' +
        '<div class="home_hero_game" id="home_hero_game"></div>' +
        '</div>' +
        '<div class="home_hero_following" id="home_hero_following" style="display:none"></div>';
    HomeNetflix_heroBuilt = true;
    HomeNetflix_followingSig = '';
}

function HomeNetflix_buildHero(item, type, key) {
    if (!item) return;
    if (key && HomeNetflix_heroKey === key && HomeNetflix_heroBuilt) return;
    HomeNetflix_heroKey = key || '';
    var hero = document.getElementById('home_hero');
    if (!hero) return;
    HomeNetflix_heroName = item.name || '';
    HomeNetflix_heroLogin = item.data && item.data[6] ? item.data[6] : '';

    var imgUrl = item.thumb;
    if (type === 'live' && item.data && item.data[0]) {
        imgUrl = item.data[0].replace('{width}x{height}', '1280x720');
    } else if (type === 'game' && item.data && item.data[2]) {
        imgUrl = item.data[2].replace('{width}x{height}', '1200x1600');
    }

    var badgeText = STR_LIVE;
    var isLiveType = type === 'live';
    if (type === 'vod') {
        badgeText = typeof STR_VIDEOS !== 'undefined' ? STR_VIDEOS : 'VOD';
    } else if (type === 'clip') {
        badgeText = typeof STR_CLIPS !== 'undefined' ? STR_CLIPS : 'Clip';
    } else if (type === 'game') {
        badgeText = typeof STR_GAMES !== 'undefined' ? STR_GAMES : 'Game';
    }

    HomeNetflix_ensureHeroShell(hero);

    var imgEl = document.getElementById('home_hero_img');
    if (imgEl && imgEl.getAttribute('src') !== imgUrl) {
        imgEl.setAttribute('src', imgUrl);
    }

    var chEl = document.getElementById('home_hero_channel');
    if (chEl) chEl.textContent = item.name || '';

    var titleEl = document.getElementById('home_hero_title');
    if (titleEl) titleEl.textContent = item.title || '';

    var pillEl = document.getElementById('home_hero_pill');
    if (pillEl) {
        pillEl.className = 'home_hero_pill' + (isLiveType ? ' home_hero_pill_live' : '');
        pillEl.innerHTML = (isLiveType ? '<span class="home_hero_pill_dot"></span>' : '') + HomeNetflix_escapeHtml(badgeText);
    }

    var badgeEl = document.getElementById('home_hero_badge');
    if (badgeEl) {
        badgeEl.textContent = item.badge || '';
        badgeEl.style.display = item.badge ? '' : 'none';
    }

    var upEl = document.getElementById('home_hero_uptime');
    if (upEl) {
        var uptime = isLiveType ? HomeNetflix_formatLiveUptime(item) : '';
        upEl.textContent = uptime;
        upEl.style.display = uptime ? '' : 'none';
    }

    var gameEl = document.getElementById('home_hero_game');
    if (gameEl) {
        gameEl.textContent = item.sub || '';
        gameEl.style.display = item.sub ? '' : 'none';
    }

    HomeNetflix_renderFollowingSummary();
    HomeNetflix_schedulePreview(item, type);
}

function HomeNetflix_formatLiveUptime(item) {
    if (!item || !item.data || !item.data[12]) return '';
    var started = new Date(item.data[12]).getTime();
    if (!started || isNaN(started)) return '';
    var elapsed = new Date().getTime() - started;
    if (elapsed < 0) return '';
    if (elapsed < 60000) return '<1m';
    return Play_timeDay(elapsed);
}

function HomeNetflix_updateFollowingActive() {
    var list = document.getElementById('home_hero_following_list');
    var items = HomeNetflix_rows[0] && HomeNetflix_rows[0].items ? HomeNetflix_rows[0].items : [];
    if (!list || !items.length) return;
    var activeIdx = -1;
    var children = list.children;
    for (var i = 0; i < children.length && i < items.length; i++) {
        var it = items[i];
        var login = it.data && it.data[6] ? it.data[6] : '';
        var isActive = (login && HomeNetflix_heroLogin && login === HomeNetflix_heroLogin) || (it.name && it.name === HomeNetflix_heroName);
        if (isActive) activeIdx = i;
        children[i].classList.toggle('home_hero_following_active', Boolean(isActive));
    }
    var posEl = document.getElementById('home_hero_following_pos');
    if (posEl) {
        if (activeIdx >= 0) posEl.textContent = activeIdx + 1 + '/' + items.length + ' · ';
        else if (HomeNetflix_focusRow === 0) posEl.textContent = (HomeNetflix_cols[0] || 0) + 1 + '/' + items.length + ' · ';
        else posEl.textContent = '';
    }
}

function HomeNetflix_renderFollowingSummary() {
    var box = document.getElementById('home_hero_following');
    if (!box) return;
    var items = HomeNetflix_rows[0] && HomeNetflix_rows[0].items ? HomeNetflix_rows[0].items : [];
    if (!items.length) {
        HomeNetflix_followingSig = '';
        box.style.display = 'none';
        return;
    }
    var limit = Math.min(items.length, 12);
    var sigParts = [items.length];
    for (var s = 0; s < limit; s++) {
        var si = items[s];
        sigParts.push((si.data && si.data[6] ? si.data[6] : si.name) + '|' + (si.sub || '') + '|' + (si.badge || ''));
    }
    var sig = sigParts.join(';');
    if (sig === HomeNetflix_followingSig && document.getElementById('home_hero_following_list')) {
        HomeNetflix_updateFollowingActive();
        box.style.display = '';
        return;
    }
    HomeNetflix_followingSig = sig;

    var html =
        '<div class="home_hero_following_hdr">' +
        '<span>En directo (' + items.length + ')</span>' +
        '<span class="home_hero_following_hint"><span id="home_hero_following_pos"></span>↑ Actualizar</span>' +
        '</div><div class="home_hero_following_list" id="home_hero_following_list">';
    for (var i = 0; i < limit; i++) {
        var it = items[i];
        var av = it.avatar
            ? '<img class="home_hero_following_avatar" decoding="async" src="' + it.avatar + '">'
            : '<span class="home_hero_following_avatar"></span>';
        var game = it.sub ? '<span class="home_hero_following_game">' + HomeNetflix_escapeHtml(it.sub) + '</span>' : '';
        var uptime = HomeNetflix_formatLiveUptime(it);
        var liveTime = '<span class="home_hero_following_time"' + (uptime ? '' : ' style="display:none"') + '>' + HomeNetflix_escapeHtml(uptime) + '</span>';
        var viewers = it.badge
            ? '<span class="home_hero_following_viewers"><span class="home_hero_following_dot"></span>' + HomeNetflix_escapeHtml(it.badge) + '</span>'
            : '';
        html +=
            '<div class="home_hero_following_item">' +
            '<div class="home_hero_following_left">' + av +
            '<div class="home_hero_following_text"><span class="home_hero_following_name">' + HomeNetflix_escapeHtml(it.name) + '</span>' + game + '</div>' +
            '</div>' +
            '<div class="home_hero_following_right">' + liveTime + viewers + '</div>' +
            '</div>';
    }
    html += '</div>';
    if (items.length > limit) html += '<div class="home_hero_following_more">+' + (items.length - limit) + ' más</div>';
    box.innerHTML = html;
    box.style.display = '';
    HomeNetflix_updateFollowingActive();
}

function HomeNetflix_stopPreview(keepPreviewPlayer) {
    HomeNetflix_previewTimer = Main_clearTimeout(HomeNetflix_previewTimer);
    HomeNetflix_previewSeq++;
    var videoBox = document.getElementById('home_hero_video');
    if (videoBox) videoBox.classList.remove('home_hero_playing');
    if (!keepPreviewPlayer) {
        HomeNetflix_previewActive = false;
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
    HomeNetflix_previewActive = true;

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

// Force a fresh hero build (and preview request) after a user-requested
// refresh, even when the focus sits on a row below the top one.
function HomeNetflix_rebuildHeroForRefresh() {
    if (!HomeNetflix_hasAnyItems()) {
        HomeNetflix_stopPreview();
        HomeNetflix_showEmptyHero();
        return;
    }
    var first = HomeNetflix_firstNonEmptyRow();
    var ri = HomeNetflix_focusRow;
    if (ri > first || !HomeNetflix_rows[ri] || !HomeNetflix_rows[ri].items.length) ri = first;
    var ci = HomeNetflix_cols[ri] || 0;
    if (!HomeNetflix_rows[ri].items[ci]) ci = 0;
    HomeNetflix_heroRow = ri;
    HomeNetflix_heroCol = ci;
    HomeNetflix_heroKey = '';
    HomeNetflix_buildHero(HomeNetflix_rows[ri].items[ci], HomeNetflix_rows[ri].type, ri + '_' + ci);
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

function HomeNetflix_openChannelForItem(ri, ci) {
    if (!HomeNetflix_rows[ri] || !HomeNetflix_rows[ri].items) return false;
    var item = HomeNetflix_rows[ri].items[ci];
    var type = HomeNetflix_rows[ri].type;
    if (!item || !item.data) return false;

    var screenType = type === 'live' ? 0 : type === 'vod' ? 1 : type === 'clip' ? 2 : -1;
    if (screenType < 0) return false;

    HomeNetflix_opening = true;
    HomeNetflix_stopPreview(false);
    if (typeof Main_HideWelcomeDialog === 'function') Main_HideWelcomeDialog();

    var opened = Screens_OpenChannelData(item.data, screenType);
    if (!opened) HomeNetflix_opening = false;
    return opened;
}

function HomeNetflix_onKeyEnterHold() {
    HomeNetflix_keyEnterTriggered = true;
    Main_removeEventListener('keyup', HomeNetflix_key_up);
    var ri = HomeNetflix_focusRow;
    if (!HomeNetflix_openChannelForItem(ri, HomeNetflix_cols[ri])) {
        HomeNetflix_openFocused();
    }
}

function HomeNetflix_key_up(event) {
    if (event.keyCode !== KEY_ENTER) return;
    HomeNetflix_keyEnterTimer = Main_clearTimeout(HomeNetflix_keyEnterTimer);
    Main_removeEventListener('keyup', HomeNetflix_key_up);
    Main_addEventListener('keydown', HomeNetflix_key_fun);
    if (!HomeNetflix_keyEnterTriggered) {
        HomeNetflix_openFocused();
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
            if (HomeNetflix_focusHero || HomeNetflix_focusRow === HomeNetflix_firstNonEmptyRow()) {
                HomeNetflix_refreshTop();
            } else {
                HomeNetflix_moveRow(-1);
            }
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
            HomeNetflix_resetBack();
            event.preventDefault();
            if (event.repeat) break;
            HomeNetflix_keyEnterTriggered = false;
            Main_removeEventListener('keydown', HomeNetflix_key_fun);
            Main_addEventListener('keyup', HomeNetflix_key_up);
            HomeNetflix_keyEnterTimer = Main_setTimeout(
                HomeNetflix_onKeyEnterHold,
                HomeNetflix_holdDelay(),
                HomeNetflix_keyEnterTimer
            );
            break;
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
                // Double Back on Home closes the app (finishAndRemoveTask),
                // not minimize (moveTaskToBack) as before.
                if (Main_IsOn_OSInterface) OSInterface_mclose(true);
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

/*
 * SmartTwitchTV - Feed DOM creation: side feed, main feed, VOD feed, game feed
 * Split from UserLiveFeedobj.js (behaviour unchanged, functions stay global).
 */

function UserLiveFeedobj_SetBottomText(pos) {
    Play_HideWarningMidleDialog();

    var i = 0,
        len = UserLiveFeedobj_MAX - 1;
    for (i; i < len; i++) {
        Main_RemoveClass('feed_end_' + i, 'feed_end_name_focus');
    }

    Main_AddClass('feed_end_' + pos, 'feed_end_name_focus');

    len = UserLiveFeedobj_MAX - 2;

    Main_innerHTML('feed_end_0', UserLiveFeedobj_CurrentAGameEnable ? UserLiveFeedobj_CurrentAGameNameEnter : STR_GAMES);
    Main_innerHTML('feed_end_2', Play_data.data[3] !== '' ? Play_data.data[3] : STR_NO_GAME);
    Main_innerHTML(
        'feed_end_6',
        UserLiveFeedobj_CurrentUserAGameEnable ? UserLiveFeedobj_CurrentUserAGameNameEnter : STR_USER + STR_SPACE_HTML + STR_GAMES
    );

    if (Settings_Obj_default('hide_etc_help_text') === 1) {
        Main_RemoveClass('feed_end', 'opacity_zero');

        UserLiveFeedobj_SetBottomTextId = Main_setTimeout(
            function () {
                Main_AddClass('feed_end', 'opacity_zero');
            },
            1500,
            UserLiveFeedobj_SetBottomTextId
        );
    }
}

function UserLiveFeedobj_CreateSideFeed(id, data) {
    return (
        '<div id="' +
        UserLiveFeed_side_ids[3] +
        id +
        '" class="side_panel_feed"><div id="' +
        UserLiveFeed_side_ids[0] +
        id +
        '" class="side_panel_div"><div id="' +
        UserLiveFeed_side_ids[2] +
        id +
        '" style="width: 100%;"><div id="' +
        UserLiveFeed_side_ids[4] +
        id +
        '" style="display: none;">' +
        data[1] +
        '</div><div id="' +
        UserLiveFeed_side_ids[5] +
        id +
        '" class="side_panel_iner_div1"><img id="' +
        UserLiveFeed_side_ids[1] +
        id +
        '" alt="" class="side_panel_channel_img" src="' +
        data[9] +
        '" onerror="this.onerror=null;this.src=\'' +
        IMG_404_LOGO +
        '\';"></div><div id="' +
        UserLiveFeed_side_ids[6] +
        id +
        '" class="side_panel_iner_div2"><div id="' +
        UserLiveFeed_side_ids[7] +
        id +
        '" class="side_panel_new_title">' +
        Main_ReplaceLargeFont(data[1]) +
        '</div><div id="' +
        UserLiveFeed_side_ids[8] +
        id +
        '" class="side_panel_new_game">' +
        data[3] +
        '</div></div><div id="' +
        UserLiveFeed_side_ids[9] +
        id +
        '" class="side_panel_iner_div3"><div id="' +
        UserLiveFeed_side_ids[10] +
        id +
        '" style="text-align: center;"><i id="' +
        UserLiveFeed_side_ids[11] +
        id +
        '" class="icon-' +
        (!data[8] ? 'circle" style="color: red;' : 'refresh" style="') +
        ' font-size: 55%; "></i><div id="' +
        UserLiveFeed_side_ids[12] +
        id +
        '" style="font-size: 58%;">' +
        data[4] +
        '</div></div></div></div></div></div></div>'
    );
}

function UserLiveFeedobj_CreatFeed(pos, y, id, data, Extra_when, Extra_vodimg, force_VOD) {
    if (!data[1]) data[1] = data[6];
    var div = document.createElement('div');

    div.setAttribute('id', UserLiveFeed_ids[3] + id);
    UserLiveFeed_DataObj[pos][y] = data;

    div.className = 'user_feed_thumb';

    var image = '';

    if (force_VOD) {
        image = Extra_vodimg + Main_randomImg;
    } else {
        image = data[0] ? data[0].replace('{width}x{height}', Main_VideoSize) + Main_randomImg : '';
    }

    div.innerHTML =
        '<div id="' +
        UserLiveFeed_ids[0] +
        id +
        '" class="stream_thumbnail_player_feed"><div class="stream_thumbnail_live_img"><img id="' +
        UserLiveFeed_ids[1] +
        id +
        '" class="stream_img" alt="" src="' +
        image +
        '" onerror="this.onerror=null;this.src=\'' +
        IMG_404_VIDEO +
        '\';" ></div><div class="stream_thumbnail_feed_text_holder"><div class="stream_text_holder"><div style="line-height: 2vh; transform: translateY(10%);"><div id="' +
        UserLiveFeed_ids[2] +
        id +
        '" class="stream_info_live_name" style="width:63.5%; white-space: nowrap; text-overflow: ellipsis; display: inline-block; overflow: hidden;">' +
        '<i class="icon-' +
        (data[8] ? 'refresh' : 'circle') +
        ' live_icon strokedeline' +
        (force_VOD ? ' hideimp' : '') +
        '" style="color: ' +
        (data[8] ? '#FFFFFF' : 'red') +
        ';"></i> ' +
        (Extra_vodimg || force_VOD
            ? '<div class="vodicon_text ' + (force_VOD ? '' : 'hideimp') + '" style="background: #00a94b;">&nbsp;&nbsp;VOD&nbsp;&nbsp;</div>&nbsp;'
            : '<div style="display: none;"></div>') + //empty div to prevent error when childNodes[2].classList.remove
        data[1] +
        '</div><div class="stream_info_live" style="width: 36%; float: right; text-align: right; display: inline-block; font-size: 70%;">' +
        data[5] +
        '</div></div><div class="' +
        (Extra_when ? 'stream_info_live_title_single_line' : 'stream_info_live_title') +
        '" id="' +
        UserLiveFeed_ids[7] +
        id +
        '" >' +
        Main_ReplaceLargeFont(twemoji.parse(data[2])) +
        '</div><div class="stream_info_live" id="' +
        UserLiveFeed_ids[8] +
        id +
        '" >' +
        (data[3] !== '' ? STR_PLAYING + data[3] : '') +
        '</div><div id="' +
        UserLiveFeed_ids[4] +
        id +
        '" class="stream_info_live"><span id="' +
        UserLiveFeed_ids[5] +
        id +
        '" >' +
        STR_SINCE +
        data[11] +
        '</span><span id="' +
        UserLiveFeed_ids[6] +
        id +
        '" >' +
        STR_SPACE_HTML +
        STR_FOR +
        data[4] +
        STR_SPACE_HTML +
        Main_GetViewerStrings(data[13]) +
        '</span></div>' +
        (Extra_when
            ? '<div class="stream_info_live">' +
              STR_WATCHED +
              Main_videoCreatedAtWithHM(Extra_when) +
              STR_BR +
              STR_UNTIL +
              Play_timeMs(Extra_when - (data[12] ? new Date(data[12]).getTime() : 0)) +
              '</div>'
            : '') +
        '</div></div></div>';

    return div;
}

function UserLiveFeedobj_CreateVodFeed(pos, x, id, data, Extra_when, Extra_until) {
    var div = document.createElement('div');

    div.setAttribute('id', UserLiveFeed_ids[3] + id);
    UserLiveFeed_DataObj[pos][x] = data;

    div.className = 'user_feed_thumb';

    div.innerHTML =
        '<div id="' +
        UserLiveFeed_ids[0] +
        id +
        '" class="stream_thumbnail_player_feed"><div class="stream_thumbnail_live_img"><img id="' +
        UserLiveFeed_ids[1] +
        id +
        '" class="stream_img" alt="" src="' +
        data[0] +
        '" onerror="this.onerror=null;this.src=\'' +
        IMG_404_VOD +
        '\';"><div id="' +
        UserLiveFeed_ids[4] +
        id +
        '" class="vod_watched" style="width: ' +
        (Main_history_Watched_Obj[data[7]] ? Main_history_Watched_Obj[data[7]] : 0) +
        '%;"></div></div><div class="stream_thumbnail_feed_text_holder"><div class="stream_text_holder"><div style="line-height: 2vh; transform: translateY(10%);"><div id="' +
        UserLiveFeed_ids[2] +
        id +
        '" class="stream_info_live_name" style="width:63.5%; white-space: nowrap; text-overflow: ellipsis; display: inline-block; overflow: hidden;">' +
        '<i class="icon-circle live_icon strokedeline" style="color: #00a94b;"></i> ' +
        data[1] +
        '</div><div class="stream_info_live" style="width:36%; float: right; text-align: right; display: inline-block; font-size: 70%;">' +
        data[5] +
        '</div></div><div class="' +
        (Extra_when ? 'stream_info_live_title_single_line' : 'stream_info_live_title') +
        '">' +
        data[10] +
        '</div>' +
        '<div class="stream_info_live">' +
        (data[3] !== '' && data[3] !== null ? STR_STARTED + STR_PLAYING + data[3] : '') +
        '</div>' +
        '<div style="line-height: 2vh;"><div class="stream_info_live" style="width: 74%; display: inline-block;">' +
        STR_STREAM_ON +
        data[2] +
        '</div><div class="stream_info_live" style="width: 26%; display: inline-block; float: right; text-align: right;">' +
        Play_timeS(data[11]) +
        '</div></div><div class="stream_info_live_title" style="font-family: \'Roboto\';">' +
        data[4] +
        Main_GetViewsStrings(data[13]) +
        (Extra_when ? ', ' + STR_WATCHED + Main_videoCreatedAtWithHM(Extra_when) + STR_SPACE_HTML + STR_UNTIL + Play_timeS(Extra_until) : '') +
        '</div></div></div>';

    return div;
}

function UserLiveFeedobj_CreatGameFeed(pos, x, id, data) {
    var div = document.createElement('div');
    data[14] = data[2]; //To make Main_values.UserLiveFeed_LastPositionId work

    div.setAttribute('id', UserLiveFeed_ids[3] + id);
    UserLiveFeed_DataObj[pos][x] = data;

    div.className = 'user_feed_thumb_game';

    var boxArtURL = data[3] ? data[3].replace('{width}x{height}', Main_GameSize) : '';

    div.innerHTML =
        '<div id="' +
        UserLiveFeed_ids[0] +
        id +
        '" class="stream_thumbnail_game_feed"><div class="stream_thumbnail_feed_game"><img id="' +
        UserLiveFeed_ids[1] +
        id +
        '" class="stream_img" alt="" src="' +
        boxArtURL +
        '" onerror="this.onerror=null;this.src=\'' +
        IMG_404_GAME +
        '\';"></div><div class="stream_thumbnail_game_feed_text_holder"><div class="stream_text_holder"><div id="' +
        UserLiveFeed_ids[2] +
        id +
        '" class="stream_info_game_name">' +
        data[0] +
        '</div>' +
        (data[1] !== '' ? '<div class="stream_info_live" style="width: 100%; display: inline-block;">' + data[1] + '</div>' : '') +
        '</div></div></div>';

    return div;
}

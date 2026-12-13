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

//Global
var UserLiveFeedobj_AGamesPos = 0;
var UserLiveFeedobj_GamesPos = 1;
var UserLiveFeedobj_FeaturedPos = 2;
var UserLiveFeedobj_CurrentGamePos = 3;
var UserLiveFeedobj_LivePos = 4;
//User
var UserLiveFeedobj_UserLivePos = 5;
var UserLiveFeedobj_UserHistoryPos = 6;
var UserLiveFeedobj_UserGamesPos = 7;
var UserLiveFeedobj_UserAGamesPos = 8;
var UserLiveFeedobj_UserVodPos = 9;
var UserLiveFeedobj_UserVodHistoryPos = 10;

var UserLiveFeedobj_FeedSort = [
    [null, 'viewersCount', 0], //0
    [null, 'viewersCount', 1], //1
    ['broadcaster', 'login', 1], //2
    ['broadcaster', 'login', 0], //3
    ['game', 'displayName', 1], //4
    ['game', 'displayName', 0], //5
    [null, 'createdAt', 0], //6
    [null, 'createdAt', 1] //7
];

var UserLiveFeedobj_FeedFeatureSort = [
    [null, 'viewersCount', 0], //0
    [null, 'viewersCount', 1], //1
    ['broadcaster', 'login', 1], //2
    ['broadcaster', 'login', 0], //3
    ['game', 'displayName', 1], //4
    ['game', 'displayName', 0], //5
    [null, 'createdAt', 0], //6
    [null, 'createdAt', 1] //7
];

// var UserLiveFeedobj_FeedSortGames = [
//     [null, 'viewers', 0],//0
//     [null, 'viewers', 1],//2
//     ['game', 'name', 1],//3
//     ['game', 'name', 0],//4
//     [null, 'channels', 0],//5
//     [null, 'channels', 1]//6
// ];

// var UserLiveFeedobj_FeedSortHost = [
//     [null, 'viewers', 0],//0
//     [null, 'viewers', 1],//1
//     ['channel', 'name', 1],//2
//     ['channel', 'name', 0],//3
//     [null, 'meta_game', 1],//4
//     [null, 'meta_game', 0],//5
//     [null, 'created_at', 0],//6
//     [null, 'created_at', 1]//7
// ];

//Check bellow java before define more current max is 0 to 24, 1 is used by the side panel
//public String[][] ExtraPlayerHandlerResult = new String[25][100];

var UserLiveFeed_FeedPosX = UserLiveFeedobj_UserLivePos; //Default pos
var UserLiveFeedobj_MAX = UserLiveFeedobj_UserVodHistoryPos;
var UserLiveFeedobj_MAX_No_user = UserLiveFeedobj_LivePos;

function UserLiveFeedobj_StartDefault(pos) {
    if (UserLiveFeed_status[pos]) {
        if (UserLiveFeed_ObjNotNull(pos)) {
            Main_values.UserLiveFeed_LastPositionId[pos] =
                UserLiveFeed_DataObj[pos][UserLiveFeed_FeedPosY[pos]][UserLiveFeed_FeedPosX >= UserLiveFeedobj_UserVodPos ? 7 : 14];

            if (!UserLiveFeed_obj[pos].Game_changed) {
                Main_values.UserLiveFeed_LastPosition[pos] = UserLiveFeed_FeedPosY[pos] < 100 ? UserLiveFeed_FeedPosY[pos] : 0;
            }
        }
    }

    Main_date_Ms = new Date().getTime();
    UserLiveFeed_lastRefresh[pos] = new Date().getTime();
    UserLiveFeed_obj[pos].offsettopFontsize = Settings_Obj_default('global_font_offset');
    UserLiveFeed_cell[pos] = [];
    UserLiveFeed_idObject[pos] = {};
    UserLiveFeed_DataObj[pos] = {};

    UserLiveFeed_itemsCount[pos] = 0;
    Main_emptyWithEle(UserLiveFeed_obj[pos].div);
    UserLiveFeed_status[pos] = false;
    UserLiveFeed_FeedPosY[pos] = 0;
    UserLiveFeed_FeedSetPosLast[pos] = 0;
    UserLiveFeed_obj[pos].offset = 0;
    UserLiveFeed_obj[pos].loadingMore = false;
    UserLiveFeed_obj[pos].cursor = null;
    UserLiveFeed_obj[pos].dataEnded = false;
    UserLiveFeed_obj[pos].div.style.transform = 'translateX(0px)';

    UserLiveFeed_obj[pos].sorting = Settings_value.live_feed_sort.defaultValue;
    UserLiveFeed_obj[pos].ContentLang = Main_ContentLang;
    UserLiveFeed_obj[pos].Lang = Settings_AppLang;
    UserLiveFeed_obj[pos].enable_mature = Settings_value.enable_mature.defaultValue;

    if (UserLiveFeed_isPreviewShowing()) {
        UserLiveFeed_obj[pos].div.classList.remove('hide');
    }
}

function UserLiveFeedobj_CheckToken() {
    Main_clearTimeout(Main_CheckResumeFeedId);

    if (UserLiveFeed_status[UserLiveFeedobj_UserLivePos] && Sidepannel_ObjNotNull(UserLiveFeedobj_UserLivePos)) {
        Main_values.UserSidePannel_LastPositionId = UserLiveFeed_DataObj[UserLiveFeedobj_UserLivePos][Sidepannel_PosFeed][14];
        Main_values.UserSidePannel_LastPosition = Sidepannel_PosFeed;
    }

    Main_ShowElementWithEle(Sidepannel_SidepannelLoadingDialog);
    UserLiveFeed_PreloadImgs = [];
    Sidepannel_PosFeed = 0;
    Main_emptyWithEle(Sidepannel_ScroolDoc);
    Main_textContentWithEle(Sidepannel_PosCounter, '');
    Sidepannel_Html = '';
    Main_SetStyleById('side_panel_warn', 'display', 'none');

    UserLiveFeed_loadChannelOffsset = 0;
    UserLiveFeed_followerChannels = [];

    UserLiveFeedobj_StartDefault(UserLiveFeedobj_UserLivePos);

    UserLiveFeed_token = AddUser_UsernameArray[0].access_token;

    UserLiveFeed_token = Bearer + UserLiveFeed_token;
    UserLiveFeedobj_loadChannelUserLive();

    //Main_Log('UserLiveFeedobj_CheckToken end');
}

function UserLiveFeedobj_loadDataPrepare(pos) {
    UserLiveFeed_loadingData[pos] = true;
    Screens_Some_Screen_Is_Refreshing = true;
}

function UserLiveFeedobj_BaseLoad(url, callback, CheckOffset, pos) {
    if (CheckOffset) UserLiveFeedobj_CheckOffset(pos);

    BaseXmlHttpGet(url, callback, UserLiveFeedobj_loadDataError, pos, null, UserLiveFeed_obj[pos].useHelix);
}

function UserLiveFeedobj_loadDataError(pos) {
    if (!UserLiveFeed_obj[pos].loadingMore) {
        UserLiveFeed_loadingData[pos] = false;
        Screens_Some_Screen_Is_Refreshing = false;
        UserLiveFeed_Showloading(false);
        Main_HideElementWithEle(Sidepannel_SidepannelLoadingDialog);

        if (UserLiveFeed_isPreviewShowing() && pos === UserLiveFeed_FeedPosX) {
            if (pos === UserLiveFeedobj_UserLivePos && (!AddUser_UserIsSet() || !AddUser_UsernameArray[0].access_token)) {
                UserLiveFeedobj_HolderDiv(pos, STR_NOKUSER_WARNING);
            } else {
                UserLiveFeedobj_HolderDiv(pos, STR_REFRESH_PROBLEM);
            }
        }

        if (pos === UserLiveFeedobj_UserLivePos && Sidepannel_isShowingUserLive()) {
            Main_HideWarningDialog();
            Sidepannel_showWarningDialog(STR_REFRESH_PROBLEM, 5000);
        }
    } else {
        UserLiveFeed_obj[pos].loadingMore = false;
        UserLiveFeed_obj[pos].dataEnded = true;
    }
}

function UserLiveFeedobj_Empty(pos) {
    UserLiveFeedobj_HolderDiv(
        pos,
        pos === UserLiveFeedobj_UserVodHistoryPos || pos === UserLiveFeedobj_UserHistoryPos ? STR_HISTORY_EMPTY_CONTENT : STR_REFRESH_PROBLEM
    );
}

function UserLiveFeedobj_HolderDiv(pos, text) {
    Main_innerHTMLWithEle(
        UserLiveFeed_obj[pos].div,
        '<div class="strokicon" style="max-width: 100%;word-wrap: break-word;white-space: normal;color: #FFFFFF;text-align: center;vertical-align: middle;transform: translateY(20vh);font-size: 150%;"> ' +
            text +
            '</div>'
    );
}

var UserLiveFeedobj_LiveFeedOldUserName = '';
function UserLiveFeedobj_ShowFeed() {
    UserLiveFeedobj_SetBottomText(UserLiveFeedobj_UserLivePos - 1);

    if (AddUser_UserIsSet()) {
        UserLiveFeedobj_ShowFeedCheck(UserLiveFeedobj_UserLivePos, UserLiveFeedobj_LiveFeedOldUserName !== AddUser_UsernameArray[0].name);
        UserLiveFeedobj_LiveFeedOldUserName = AddUser_UsernameArray[0].name;
    }
}

function UserLiveFeedobj_ShowFeedCheck(pos, forceRefressh) {
    if (Main_isScene2DocVisible() && !UserLiveFeed_isPreviewShowing()) {
        UserLiveFeed_Show();
    }

    if (
        forceRefressh ||
        !UserLiveFeed_ObjNotNull(pos) ||
        new Date().getTime() > UserLiveFeed_lastRefresh[pos] + Settings_GetAutoRefreshTimeout() ||
        UserLiveFeed_obj[pos].offsettopFontsize !== Settings_Obj_default('global_font_offset') ||
        !UserLiveFeed_obj[pos].AddCellsize ||
        (UserLiveFeed_obj[pos].CheckContentLang && !Main_A_equals_B(UserLiveFeed_obj[pos].ContentLang, Main_ContentLang)) ||
        (UserLiveFeed_obj[pos].CheckSort && !Main_A_equals_B(UserLiveFeed_obj[pos].sorting, Settings_value.live_feed_sort.defaultValue)) ||
        UserLiveFeed_obj[pos].enable_mature !== Settings_value.enable_mature.defaultValue ||
        !Main_A_equals_B(UserLiveFeed_obj[pos].Lang, Settings_AppLang)
    ) {
        if (UserLiveFeed_loadingData[pos]) {
            if (UserLiveFeed_isPreviewShowing()) {
                UserLiveFeed_Showloading(true);
                UserLiveFeed_obj[pos].div.classList.remove('hide');
            }
        } else {
            UserLiveFeed_StartLoad();
        }
    } else {
        UserLiveFeed_obj[pos].div.classList.remove('hide');

        UserLiveFeed_FeedAddFocus(true, pos);
    }

    UserLiveFeedobj_SetLastRefresh(pos);

    if (UserLiveFeed_obj[pos].Screen) {
        Main_EventScreen(UserLiveFeed_obj[pos].Screen);
    }
}

function UserLiveFeedobj_SetLastRefresh(pos) {
    if (!UserLiveFeed_lastRefresh[pos]) return;

    Main_innerHTML('feed_last_refresh', STR_LAST_REFRESH + Play_timeDay(new Date().getTime() - UserLiveFeed_lastRefresh[pos]));
}

function UserLiveFeedobj_HideFeed() {
    UserLiveFeed_CheckIfIsLiveSTop();
    UserLiveFeed_obj[UserLiveFeedobj_UserLivePos].div.classList.add('hide');
}

//Live history end

//Live end

//Featured end

var UserLiveFeedobj_CurrentGameName = '';
//Current game end

var UserLiveFeedobj_GamesFeedOldUserName = '';
//User Games end

//Current user a game Start
var UserLiveFeedobj_CurrentUserAGameEnable = false;
var UserLiveFeedobj_CurrentUserAGameName = '';
var UserLiveFeedobj_CurrentUserAGameNameEnter = null;
var UserLiveFeedobj_CurrentUserAGameIdEnter = null;
//Current user a game end

//Games end

//Current a game Start
var UserLiveFeedobj_CurrentAGameEnable = false;
var UserLiveFeedobj_CurrentAGameName = '';
var UserLiveFeedobj_CurrentAGameNameEnter = null;
var UserLiveFeedobj_CurrentAGameIdEnter = null;
//Current a game end

var UserLiveFeedobj_SetBottomTextId;
// function UserLiveFeedobj_CreatBanner(pos, y, id, obj) {
//     var div = document.createElement('div');

//     div.setAttribute('id', UserLiveFeed_ids[3] + id);
//     UserLiveFeed_DataObj[pos][y] = obj;

//     div.className = 'user_feed_thumb';

//     var image = obj.image;

//     div.innerHTML = '<div id="' + UserLiveFeed_ids[0] + id + '" class="stream_thumbnail_player_feed"><div class="stream_thumbnail_live_img"><img id="' +
//         UserLiveFeed_ids[1] + id + '" class="banner_16by9_img" alt="" src="' + image + '" onerror="this.onerror=null;this.src=\'' + IMG_AFFILIATED_16by9 +
//         '\';" ></div><div class="stream_thumbnail_feed_text_holder"><div class="stream_text_holder"><div style="line-height: 2vh; transform: translateY(10%);"><div id="' + UserLiveFeed_ids[2] + id +
//         '" class="stream_info_live_name" style="width:99%; text-align: center; white-space: nowrap; text-overflow: ellipsis; display: inline-block; overflow: hidden;"><br><br></div></div><div class="stream_info_live_title" style="max-height: 4em;">' + obj.text +
//         '</div></div></div></div></div>';

//     return div;
// }

// function UserLiveFeedobj_loadDataRefreshTokenError() {
//     //Main_Log('UserLiveFeedobj_loadDataRefreshTokenError');

//     if (!AddUser_UsernameArray[0].access_token) UserLiveFeedobj_CheckToken();
//     else UserLiveFeedobj_loadDataError(UserLiveFeedobj_UserLivePos);
// }

//User VOD Start
var UserLiveFeedobj_VodFeedOldUserName = '';
//User VOD end

//User VOD history end

//Base video fun end

//Base game fun end

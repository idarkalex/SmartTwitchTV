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

//Variable initialization
var smartTwitchTV;
var Main_isTV;
var Main_isDebug = false;

var Main_cursorYAddFocus = -1;

var Main_Search = 0;
var Main_Live = 1;
var Main_Users = 2;
var Main_Featured = 3;
var Main_games = 4;
var Main_Vod = 5;
var Main_Clip = 6;
var Main_UserLive = 7;
var Main_usergames = 8;
var Main_UserVod = 9;
var Main_UserChannels = 10;
var Main_SearchGames = 11;
var Main_SearchLive = 12;
var Main_SearchChannels = 13;
var Main_ChannelContent = 14;
var Main_ChannelVod = 15;
var Main_ChannelClip = 16;
var Main_addUser = 17;
var Main_aGame = 18;
var Main_AGameVod = 19;
var Main_AGameClip = 20;
var Main_HistoryLive = 21;
var Main_HistoryVod = 22;
var Main_HistoryClip = 23;
var Main_Password = 24;
var Main_Blocked = 25;
var Main_SearchVod = 26;
var Main_Home = 27;

var Main_History = [Main_HistoryLive, Main_HistoryVod, Main_HistoryClip];

var Main_GoBefore = '';
var Main_values = {
    Main_Go: 27,
    Main_Before: 27,
    Main_BeforeSearch: 27,
    Main_BeforeChannel: 27,
    Main_BeforeAgame: Main_games,
    Main_BeforeChannelisSet: false,
    Main_BeforeAgameisSet: false,
    Main_selectedChannel: '',
    Main_selectedChannelDisplayname: '',
    Main_selectedChannelLogo: '',
    Main_selectedChannel_id: '',
    Main_gameSelected: '',
    Main_gameSelected_id: '',
    Main_OldGameSelected: null,
    Play_isHost: false,
    Users_AddcodePosition: 0,
    Play_WasPlaying: 0,
    ChannelVod_vodId: '',
    Search_data: '',
    gameSelectedOld: null,
    Games_return: false,
    Search_isSearching: false,
    Play_ChatForceDisable: false,
    Never_run_new: true,
    Chat_font_size_new: 75,
    ChatBackground: 12,
    Main_selectedChannelPartner: false,
    Sidepannel_IsUser: false,
    My_channel: false,
    DeviceCheck2: false,
    MiboxRevertCheck: false,
    Never_run_phone: true,
    Codec_is_Check_1: false,
    OS_is_Check: false,
    Restore_Backup_Check: false,
    UserSidePannel_LastPositionId: null,
    UserSidePannel_LastPosition: 0,
    UserLiveFeed_LastPositionId: [],
    UserLiveFeed_LastPosition: [],
    IsUpDating: false,
    WasLangChanged: false,
    firebaseId: null,
    banner_pos: 0,
    banner_16by9_pos: 0,
    MaxInstancesWarn: false,
    AddCode_main_token: null,
    API_Change: true,
    Password_data: null,
    OverwriteBlock: 0,
    BlockSort: false,
    checkedEnhancedStream: false,
    HistoryPos: 0
};

var Main_VideoSizeAll = ['384x216', '512x288', '640x360', '896x504', '1280x720'];
var Main_GameSizeAll = ['179x250', '272x380', '340x475', '476x665', '773x1080'];
var Main_SidePannelSizeAll = ['640x360', '896x504', '1280x720', '1536x864', '1920x1080'];
var Main_SidePannelSize = '1280x720';
var Main_VideoSize = '640x360';
var Main_GameSize = '340x475';

var Main_values_Play_data;
var Main_values_History_data = {}; //The obj is defined in AddUser_RestoreUsers()
var Main_LastClickFinish = true;
var Main_newUsercode = 0;
var Main_ExitCursor = 0;
var Main_ExitDialogID = null;
var Main_IsDayFirst = false;
var Main_SearchInput;
var Main_PasswordInput;
var Main_ChatLiveInput;
var Main_updateClockId;
var Main_ContentLang = '';
var Main_Periods = [];
var Main_addFocusVideoOffset = 0;
var Main_FirstRun = true;
var Main_FirstLoad = false;
var Main_RunningTime = 0;

var Main_base_string_header;
var Main_base_array_header;
var Main_Bearer_Headers = [];
var Main_OAuth_User_Headers = [];
var Main_Bearer_User_Headers = [];
var Main_Headers = [];
var Main_Headers_Backup = [];
var Main_kraken_api = 'https://api.twitch.tv/kraken/';
var Main_helix_api = 'https://api.twitch.tv/helix/';
var Main_Authorization = 'Authorization';
var Main_OAuth = 'OAuth ';
var Main_TwitchV5Flag = '&api_version=5';
var Main_TwitchV5Flag_I = '?api_version=5';

var Main_classThumb = 'stream_thumbnail_focused';
var Main_DataAttribute = 'data-array';

var Main_Periods_Helix = [0, 1, 7, 30, 0];
var Main_update_show_toast = false;
var Main_IsOn_OSInterfaceVersion = '';
var Main_ClockOffset = 0;
var Main_IsOn_OSInterface = 0;
var Main_randomImg = '?' + Math.random();

var Main_Scene1Doc;
var Main_Scene2Doc;
var Main_started = false;
var Main_about_dialog_div;
var Main_vodOffset = 0;
var Main_body = document.body;
var Main_loadingSafetyTimeoutId;
//Variable initialization end

// this function call will be used only when running the app/ folder, release maker will remove this
Main_Start();

// function Main_TestSetBlockedFirstRun() {
//     var codecs = Main_SetBlockedGetCodecs();
//     console.log('Main_SetBlockedGetCodecs', codecs);

//     console.log(Main_SetBlockedGetToBlock(codecs));
//     console.log(
//         //only one av1 google
//         Main_SetBlockedGetToBlock(
//             JSON.parse(
//                 '[{"instances":32,"maxbitrate":"120 Mbps","maxlevel":"5.2","maxresolution":"3840x2176","name":"OMX.Nvidia.h264.decode","resolutions":"160p : 960 fps | 360p : 960 fps | 480p : 960 fps | 720p : 555 fps | 1080p : 245 fps | 1440p : 138 fps | 2160p : 61 fps","type":"video/avc"},{"instances":32,"maxbitrate":"48 Mbps","maxlevel":"5.2","maxresolution":"4080x4080","name":"OMX.google.h264.decoder","resolutions":"160p : 960 fps | 360p : 960 fps | 480p : 960 fps | 720p : 546 fps | 1080p : 240 fps | 1440p : 136 fps | 2160p : 60 fps","type":"video/avc"},{"instances":-1,"maxbitrate":"48 Mbps","maxlevel":"5.2","maxresolution":"4080x4080","name":"OMX.chico.h264.decoder","resolutions":"160p : 960 fps | 360p : 960 fps | 480p : 960 fps | 720p : 546 fps | 1080p : 240 fps | 1440p : 136 fps | 2160p : 60 fps","type":"video/avc"},{"instances":32,"maxbitrate":"120 Mbps","maxlevel":"High 5.2","maxresolution":"4096x4096","name":"c2.goldfish.hevc.decoder","resolutions":"160p : 480 fps | 360p : 480 fps | 480p : 480 fps | 720p : 480 fps | 900p : 364 fps | 1080p : 254 fps | 1440p : 144 fps | 2160p : 64 fps","type":"video/hevc"},{"instances":32,"maxbitrate":"10 Mbps","maxlevel":"High 5.2","maxresolution":"4096x4096","name":"c2.android.hevc.decoder","resolutions":"160p : 960 fps | 360p : 741 fps | 480p : 417 fps | 720p : 139 fps | 900p : 88 fps | 1080p : 62 fps | 1440p : 35 fps | 2160p : 15 fps","type":"video/hevc"},{"instances":32,"maxbitrate":"10 Mbps","maxlevel":"High 5.2","maxresolution":"4096x4096","name":"OMX.google.hevc.decoder","resolutions":"160p : 960 fps | 360p : 741 fps | 480p : 417 fps | 720p : 139 fps | 900p : 88 fps | 1080p : 62 fps | 1440p : 35 fps | 2160p : 15 fps","type":"video/hevc"},{"instances":32,"maxbitrate":"40 Mbps","maxlevel":"32768","maxresolution":"2048x2048","name":"c2.android.av1.decoder","resolutions":"160p : 960 fps | 360p : 356 fps | 480p : 205 fps | 720p : 68 fps | 900p : 43 fps | 1080p : 30 fps","type":"video/av01"},{"instances":32,"maxbitrate":"40 Mbps","maxlevel":"32768","maxresolution":"2048x2048","name":"c2.google.av1.decoder","resolutions":"160p : 960 fps | 360p : 356 fps | 480p : 205 fps | 720p : 68 fps | 900p : 43 fps | 1080p : 30 fps","type":"video/av01"}]'
//             )
//         )
//     );
// }

var Main_showWarningDialogId;
function Main_showSettings() {
    Main_HideControlsDialog();
    Main_HideWarningDialog();
    Main_ExitCurrent(Main_values.Main_Go);
    Main_CounterDialogRst();
    Settings_init();
}

// function Main_videoqualitylang(video_height, average_fps, language) {
//     video_height = video_height + ''; //stringfy doesnot work 8|
//     if (!video_height.indexOf('x')) video_height = video_height.slice(-3);

//     average_fps = Main_Calculatefps(average_fps);

//     return video_height + 'p' + average_fps + (language !== '' ? ' [' + language.toUpperCase() + ']' : '');
// }

// function Main_Calculatefps(fps) {
//     if (fps > 88 && fps < 92) return 90;
//     else if (fps > 58 && fps < 62) return 60;
//     else if (fps > 28 && fps < 32) return 30;

//     return Math.ceil(fps);
// }

function Main_is_rerun(content) {
    return !Main_A_includes_B(content + '', 'live');
}

function Main_ThumbNull(y, x, thumbnail) {
    return Main_getElementById(thumbnail + y + '_' + x) !== null;
}

function Main_ReStartScreens(preventRefresh) {
    if (Sidepannel_isShowingUserLive()) {
        Main_addEventListener('keydown', Sidepannel_handleKeyDown);

        if (!Sidepannel_PlayerViewSidePanelSet) {
            Sidepannel_SetPlayerViewSidePanel();
        }

        if (Play_PreviewId) {
            OSInterface_SidePanelPlayerRestore();
        }

        Sidepannel_AddFocusLiveFeed(true);

        Main_SaveValues(true);
    } else {
        Main_SwitchScreen(false, preventRefresh);
    }
}

function Main_SwitchScreen(removekey, preventRefresh) {
    //Main_Log('Main_SwitchScreen removekey ' + removekey + ' Main_Go ' + Main_values.Main_Go);

    if (Main_values.Main_Go !== Main_addUser && !AddUser_UserHasToken()) {
        Main_ShowLoginLanding();
        return;
    }
    Main_HideLoginLanding();

    Main_HideWarningDialog();
    if (Main_values.Main_Go !== Main_ChannelContent) {
        Main_values.Main_BeforeChannelisSet = false;
    }

    if (Main_values.Main_Go !== Main_aGame) {
        Main_values.Main_BeforeAgameisSet = false;
    }

    if (ScreenObj[Main_values.Main_Go]) {
        ScreenObj[Main_values.Main_Go].init_fun(preventRefresh);
    } else {
        ScreenObj[Main_Home].init_fun();
    }

    if (removekey && ScreenObj[Main_values.Main_Go]) {
        Main_removeEventListener('keydown', ScreenObj[Main_values.Main_Go].key_fun);
    }

    Main_SaveValues(true);
}

//var used to allow to search in a search result,
//without looping over and over when using back
var OpenSearchBefore;

function Main_OpenSearch() {
    if (!Main_values.Search_isSearching) {
        Main_values.Main_BeforeSearch = Main_values.Main_Go;
        OpenSearchBefore = null;
    } else {
        OpenSearchBefore = Main_values.Main_Go;
    }

    Main_ExitCurrent(Main_values.Main_Go);
    Main_values.Main_Go = Main_Search;
    Main_HideWarningDialog();
    Main_CounterDialogRst();
    Search_init();
}

function Main_OpenPassword() {
    Settings_cursorYBackup = Settings_cursorY;
    Main_ExitCurrent(Main_values.Main_Go);
    Main_values.Main_Go = Main_Password;
    Main_HideWarningDialog();
    Main_CounterDialogRst();
    Password_init();
}

var Main_SaveValuesWithTimeoutId;
function Main_SaveValuesWithTimeout() {
    Main_SaveValuesWithTimeoutId = Main_setTimeout(Main_SaveValues, 500, Main_SaveValuesWithTimeoutId);
}

function Main_SaveValues(backup) {
    Main_setItem('Main_values', JSON.stringify(Main_values));
    Main_setItem('Play_data', JSON.stringify(Play_data));

    if (backup) {
        GDriveBackup();
    }
}

function Main_RestoreValues() {
    Main_values = Screens_assign(Main_values, Main_getItemJson('Main_values', {}));
    Play_data = Screens_assign(Play_data, Main_getItemJson('Play_data', {}));
}

function Main_ExitCurrent(ExitCurrent) {
    //Main_Log('Main_ExitCurrent ' + ExitCurrent);
    if (ScreenObj[ExitCurrent] && ScreenObj[ExitCurrent].exit_fun) ScreenObj[ExitCurrent].exit_fun();
    if (Main_isElementShowing('settings_holder')) Settings_exit();
}

function Main_RestoreTopLabel() {
    Main_IconLoad('label_refresh', 'icon-refresh', STR_REFRESH + ':' + STR_GUIDE);
    Main_IconLoad('label_thumb', 'icon-options', STR_THUMB_OPTIONS_TOP);
}

function Main_cleanTopLabel() {
    Main_IconLoad('label_thumb', 'icon-return', STR_GOBACK);
}

var checkUpdates = true;

var Main_checkWebVersionId;
var Main_checkWebVersionResumeId;
var Main_HasUpdate;
var Main_Ischecking;
var Main_IsWebupdate;
var Main_ChangeDialogVisible;
var Main_UpdateCursor = 0;
var Main_UpdateDialogLastCheck;
var Main_UpdateDialogVisible;
function Main_YRst(y) {
    Main_cursorYAddFocus = y;
}

function Main_YchangeAddFocus(y) {
    var position = 0;

    if (Main_cursorYAddFocus < y)
        position = -1; //going down
    else if (Main_cursorYAddFocus > y) position = 1; //going up

    Main_cursorYAddFocus = y;
    return position;
}

//"keyClickDelay, keyClickDelayStart and Main_CantClick" are here to prevent races during click and hold
//That can cause visual glitches and make the user lost sense on were the focus is
//Or cause the app to keep moving up/down seconds after the key has be released
function Main_keyClickDelay() {
    Main_LastClickFinish = true;
}

function Main_keyClickDelayStart() {
    Main_LastClickFinish = false;
    Main_setTimeout(Main_keyClickDelay);
}

function Main_CantClick() {
    return !Main_LastClickFinish;
}

function Main_ThumbOpenIsNull(id, thumbnail) {
    return Main_getElementById(thumbnail + id) === null;
}

function Main_OpenLiveStream(data, id, idsArray, handleKeyDownFunction, checkHistory, screen) {
    if (Main_ThumbOpenIsNull(id, idsArray[0])) return;
    var isHosting = false;

    Main_clearAllPlayerEvents();
    Main_removeEventListener('keydown', handleKeyDownFunction);
    Main_values_Play_data = data;
    Play_data.data = Main_values_Play_data;

    if (checkHistory) {
        var historyPos = Main_history_GetById('live', Play_data.data[7]);

        if (historyPos) {
            if (historyPos.forceVod) {
                Main_OPenAsVod(historyPos);
                return;
            } else {
                //is live check if is the same BroadcastID

                if (!historyPos.vodid) {
                    Main_CheckBroadcastID(Main_values_Play_data[7], idsArray[2] + id);
                } else {
                    Main_EventPlay('live', Main_values_Play_data[6], Main_values_Play_data[3], Main_values_Play_data[15], screen);

                    Main_openStream();
                }

                return;
            }
        }
    }

    isHosting = Main_A_includes_B(Play_data.data[1], STR_USER_HOSTED_BY);
    Main_values.Play_isHost = isHosting;

    if (Main_values.Play_isHost) {
        Play_data.DisplayNameHost = Play_data.data[1];
        Play_data.data[1] = Play_data.data[15];
    }

    if (Main_values.Main_Go === Main_aGame) {
        Main_values.Main_OldGameSelected = Main_values.Main_gameSelected_id;
    }

    Main_openStream();

    Main_EventPlay('live', Main_values_Play_data[6], Main_values_Play_data[3], !isHosting ? Main_values_Play_data[15] : 'HOSTING', screen);

    if (!Main_IsOn_OSInterface && data[0]) {
        Play_SetSceneBackground(data[0].replace('{width}x{height}', '1280x720') + Main_randomImg);
    }
}

var Main_CheckBroadcastID_Id;
var Main_CheckBroadcastIDoc;

function Main_CheckBroadcastID(index, doc) {
    Main_CheckBroadcastID_Id = index;
    Main_CheckBroadcastIDoc = doc;
    Main_CheckBroadcastIDStart();
}

function Main_CheckBroadcastIDStart() {
    var theUrl = Main_helix_api + 'streams?user_id=' + Play_data.data[14];
    BaseXmlHttpGet(theUrl, Main_CheckBroadcastIDStartSucess, Main_openStream, null, null, true);
}

function Main_CheckBroadcastIDStartSucess(response) {
    response = JSON.parse(response);

    if (response.data && response.data.length) {
        if (Main_values_Play_data[7] === response.data[0].id) {
            Main_openStream();
            return;
        }
    }
    var historyPos = Main_history_GetById('live', Main_CheckBroadcastID_Id);

    //force set as vod and set the div
    historyPos.forceVod = true;

    var doc = Main_getElementById(Main_CheckBroadcastIDoc);
    doc.childNodes[0].classList.add('hideimp');
    doc.childNodes[2].classList.remove('hideimp');

    Main_OPenAsVod(historyPos);
}

function Main_isScene1DocVisible() {
    return Main_Scene1Doc ? parseInt(Main_Scene1Doc.style.opacity) : 0;
}

function Main_showScene1Doc() {
    if (!Main_Scene1Doc) return;
    Main_Scene1Doc.style.opacity = 1;

    Main_Scene1Doc.style.pointerEvents = '';
}

function Main_hideScene1Doc() {
    if (!Main_Scene1Doc) return;
    Main_Scene1Doc.style.opacity = 0;

    Main_Scene1Doc.style.pointerEvents = 'none';
}

var Main_hideScene1DocAndCallBackId;
function Main_hideScene1DocAndCallBack(callback) {
    Main_hideScene1Doc();

    //Delay the the call back as it depedes from the Main_Scene1Doc not be visible anymore
    Main_hideScene1DocAndCallBackId = Main_ready(function () {
        Main_setTimeout(callback, 100, Main_hideScene1DocAndCallBackId);
    });
}

function Main_showScene2Doc() {
    if (!Main_Scene2Doc) return;
    Main_Scene2Doc.style.opacity = 1;

    Main_Scene2Doc.style.pointerEvents = '';
}

function Main_hideScene2Doc() {
    if (!Main_Scene2Doc) return;
    Main_Scene2Doc.style.opacity = 0;

    Main_Scene2Doc.style.pointerEvents = 'none';
}

function Main_isScene2DocVisible() {
    return Main_Scene2Doc ? parseInt(Main_Scene2Doc.style.opacity) : 0;
}

function Main_OPenAsVod(historyPos) {
    if (!historyPos.vodid) {
        Main_openStream();
        return;
    }

    Main_values.Main_selectedChannelDisplayname = Main_values_Play_data[1];
    Main_values.Main_selectedChannel = Main_values_Play_data[6];
    Main_values.Main_selectedChannelLogo = Main_values_Play_data[9];
    Main_values.Main_selectedChannelPartner = Main_values_Play_data[10];
    Main_values.Main_selectedChannel_id = Main_values_Play_data[14];

    Play_data.data[3] = Main_values_Play_data[3];
    if (Play_data.data[3] === null) Play_data.data[3] = '';
    ChannelVod_game = Play_data.data[3] ? STR_PLAYING + Play_data.data[3] : '';

    Play_DurationSeconds = 0;

    Main_values.ChannelVod_vodId = historyPos.vodid;
    Main_vodOffset = (historyPos.date - new Date(Main_values_Play_data[12]).getTime()) / 1000;

    if (Main_vodOffset < 0) Main_vodOffset = 1;

    if (Play_isOn) {
        Main_OPenAsVod_shutdownStream();
    }

    if (!Play_PreviewId) Play_showWarningDialog(STR_LIVE_VOD + Play_timeMs(Main_vodOffset * 1000));
    Main_openVod();

    Main_setTimeout(function () {
        if (!Play_IsWarning) Play_HideWarningDialog();
    }, 3000);
}

function Main_OPenAsVod_shutdownStream() {
    Main_OPenAsVod_PreshutdownStream(true);
    Play_data.qualities = [];
    Main_values.Play_WasPlaying = 0;
    UserLiveFeed_PreventHide = false;
}

function Main_OPenAsVod_PreshutdownStream() {
    if (Main_IsOn_OSInterface) {
        OSInterface_stopVideo();
    }

    Play_isOn = false;
    if (Play_MultiEnable) Play_controls[Play_MultiStream].enterKey(false);

    if (!Play_isEndDialogVisible() || true) UserLiveFeed_Hide();

    Play_ClearPlay(true);
    Play_ClearPlayer();
}

function Main_openStream() {
    Main_hideScene1DocAndCallBack(function () {
        Main_showScene2Doc();
        Main_PlayHandleKeyDown();

        if (!Play_EndDialogEnter) {
            Play_HideEndDialog();
        }

        Play_Start();
    });
}

function Main_OpenClip(data, id, idsArray, handleKeyDownFunction, screen) {
    if (Main_ThumbOpenIsNull(id, idsArray[0])) return;

    Main_clearAllPlayerEvents();
    Main_removeEventListener('keydown', handleKeyDownFunction);
    Main_RemoveClass(idsArray[1] + id, 'opacity_zero');

    Main_values_Play_data = data;

    ChannelClip_playUrl = Main_values_Play_data[0];
    Play_DurationSeconds = parseInt(Main_values_Play_data[1]);
    Main_values.Main_selectedChannel_id = Main_values_Play_data[2];

    Play_data.data[3] = Main_values_Play_data[3];
    if (Play_data.data[3] === null) Play_data.data[3] = '';
    ChannelClip_game = Play_data.data[3] !== '' && Play_data.data[3] !== null ? STR_PLAYING + Play_data.data[3] : '';
    ChannelClip_game_Id = Main_values_Play_data[18];

    if (ChannelClip_game_Id) {
        Play_data.data[18] = ChannelClip_game_Id;
    }

    Main_values.Main_selectedChannelDisplayname = Main_values_Play_data[4];
    Main_values.Main_selectedChannelLogo = Main_values_Play_data[5];
    ChannelClip_Id = Main_values_Play_data[7];
    Main_values.Main_selectedChannel = Main_values_Play_data[6];
    Main_values.ChannelVod_vodId = Main_values_Play_data[8];
    ChannelVod_vodOffset = parseInt(Main_values_Play_data[9]);

    ChannelClip_title = Main_values_Play_data[10];
    ChannelClip_language = Main_values_Play_data[11];
    ChannelClip_createdAt = STR_CREATED_AT + Main_values_Play_data[16];
    ChannelClip_views = Main_values_Play_data[14] + STR_VIEWS;
    //ChannelClip_playUrl2 = Main_values_Play_data[15].split("-preview")[0] + ".mp4";

    Main_hideScene1DocAndCallBack(function () {
        Main_showScene2Doc();

        Main_PlayClipHandleKeyDown();
        PlayClip_Start();

        Main_EventPlay('clip', Main_values_Play_data[6], Main_values_Play_data[3], Main_values_Play_data[17], screen);
    });

    if (!Main_IsOn_OSInterface && data[0]) {
        Play_SetSceneBackground(data[15]);
    }
}

function Main_OpenVodStart(data, id, idsArray, handleKeyDownFunction, screen) {
    if (Main_ThumbOpenIsNull(id, idsArray[0])) return;

    Main_clearAllPlayerEvents();
    Main_removeEventListener('keydown', handleKeyDownFunction);
    Main_RemoveClass(idsArray[1] + id, 'opacity_zero');
    Main_values_Play_data = data;

    Main_values.Main_selectedChannelDisplayname = Main_values_Play_data[1];
    ChannelVod_createdAt = Main_values_Play_data[2];

    Play_data.data[3] = Main_values_Play_data[3];
    if (Play_data.data[3] === null) Play_data.data[3] = '';
    ChannelVod_game = Play_data.data[3] !== '' && Play_data.data[3] !== null ? STR_STARTED + STR_PLAYING + Play_data.data[3] : '';
    ChannelVod_views = Main_values_Play_data[4];

    if (Main_values_Play_data[16]) {
        Play_data.data[18] = Main_values_Play_data[16];
    }

    Main_values.Main_selectedChannel = Main_values_Play_data[6];
    Main_values.ChannelVod_vodId = Main_values_Play_data[7];

    ChannelVod_language = Main_values_Play_data[9];
    ChannelVod_title = Main_values_Play_data[10];
    Play_DurationSeconds = parseInt(Main_values_Play_data[11]);

    Main_values.Main_selectedChannel_id = Main_values_Play_data[14];
    Main_values.Main_selectedChannelLogo = Main_values_Play_data[15];

    Main_openVod();

    Main_EventPlay('vod', Main_values_Play_data[6], Main_values_Play_data[3], Main_values_Play_data[9], screen);

    if (!Main_IsOn_OSInterface && data[0]) {
        Play_SetSceneBackground(data[0].replace(Main_VideoSize, '1280x720'));
    }
}

function Main_openVod() {
    Main_hideScene1DocAndCallBack(function () {
        Main_showScene2Doc();
        Main_PlayVodHandleKeyDown();
        Play_hideChat();
        PlayVod_Start();
    });
}

//center all player key events in one place to prevent key leaks
function Main_PlayVodHandleKeyDown() {
    Main_clearAllPlayerEvents();
    Main_addEventListener('keydown', PlayVod_handleKeyDown);
}

function Main_PlayClipHandleKeyDown() {
    Main_clearAllPlayerEvents();
    Main_addEventListener('keydown', PlayClip_handleKeyDown);
}

function Main_PlayHandleKeyDown() {
    Main_clearAllPlayerEvents();
    Main_addEventListener('keydown', Play_handleKeyDown);
}

function Main_clearAllPlayerEvents() {
    Main_removeEventListener('keydown', Play_handleKeyDown);
    Main_removeEventListener('keydown', PlayVod_handleKeyDown);
    Main_removeEventListener('keydown', PlayClip_handleKeyDown);
    Main_removeEventListener('keydown', ChatLiveControls_handleKeyDown);
    Main_removeEventListener('keydown', ChatLiveControls_KeyboardEvent);
    Main_removeEventListener('keydown', ChatLiveControls_EmotesEvent);
    Main_removeEventListener('keydown', ChatLiveControls_ChooseChat);
    Main_removeEventListener('keydown', ChatLiveControls_OptionsKeyDown);
    Main_removeEventListener('keydown', Play_handleKeyControls);

    Main_removeEventListener('keydown', Play_EndUpclearCalback);

    Main_removeEventListener('keyup', PlayVod_SeekClear);
    Main_removeEventListener('keyup', Play_handleKeyUp);
}

function Main_removeFocus(id, idArray) {
    Screens_LoadPreviewSTop();
    Main_HideWarningDialog();

    Main_RemoveClass(idArray[1] + id, 'opacity_zero');
    Main_RemoveClass(idArray[0] + id, Main_classThumb);
}

var Main_SetUpdateclockId;
var Main_clock_H_M = '';
var Main_date_Ms = 0;
function Main_updateUserFeed() {
    //Main_Log('Main_updateUserFeed');

    if (
        AddUser_UserIsSet() &&
        AddUser_UsernameArray[0].access_token &&
        !UserLiveFeed_isPreviewShowing() &&
        !Sidepannel_isShowingUserLive() &&
        !UserLiveFeed_loadingData[UserLiveFeedobj_UserLivePos]
    ) {
        UserLiveFeed_RefreshLive();
        UserLiveFeedobj_LiveFeedOldUserName = AddUser_UsernameArray[0].name;
    }
}

function Main_ExitDialog(event) {
    event.stopPropagation();

    switch (event.keyCode) {
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            Main_HideExitDialog();
            break;
        case KEY_RIGHT:
            Main_ExitCursor++;
            if (Main_ExitCursor > 2) Main_ExitCursor = 0;
            Main_ExitCursorSet();
            Main_clearExitDialog();
            Main_setExitDialog();
            break;
        case KEY_LEFT:
            Main_ExitCursor--;
            if (Main_ExitCursor < 0) Main_ExitCursor = 2;
            Main_ExitCursorSet();
            Main_clearExitDialog();
            Main_setExitDialog();
            break;
        case KEY_ENTER:
            if (!Main_IsOn_OSInterface || !Main_ExitCursor) Main_HideExitDialog();
            else if (Main_ExitCursor === 1) {
                Main_HideExitDialog();
                OSInterface_mclose(false);
            } else if (Main_ExitCursor === 2) OSInterface_mclose(true);
            break;
        default:
            break;
    }
}

function Main_ReloadScreen() {
    //Main_Log('Main_ReloadScreen ' + Main_values.Main_Go);
    Screens_clear = true;
    ChannelContent_clear = true;

    if (Main_values.Main_Go !== Main_ChannelContent) {
        Main_values.Main_BeforeChannelisSet = false;
    }

    if (Main_values.Main_Go !== Main_aGame) {
        Main_values.Main_BeforeAgameisSet = false;
    }

    Main_CounterDialogRst();

    ScreenObj[Main_values.Main_Go].isReloadScreen = true;
    ScreenObj[Main_values.Main_Go].start_fun();
}

// use http://www.fileformat.info/info/unicode/char/16EB/index.html
// Replace "16EB" with is the char ᛫ by the result of "string.charCodeAt(i).toString(16).toUpperCase()"
// To see supported fonts and etc info about the unknown char
// function Main_PrintUnicode(string) { // jshint ignore:line
//     Main_Log(string);
//var i = 0, len = string.length;
//     for (i; i < len; i++)
//         Main_Log('Character is: ' + string.charAt(i) + " it's Unicode is: \\u" + string.charCodeAt(i).toString(16).toUpperCase());
// }

var Bearer = 'Bearer ';
var Bearer_Header = 'Authorization';
var clientIdHeader = 'Client-ID';

function Main_SetThumb() {
    Main_VideoSize = Main_VideoSizeAll[Settings_value.thumb_quality.defaultValue];
    Main_GameSize = Main_GameSizeAll[Settings_value.thumb_quality.defaultValue];
    Main_SidePannelSize = Main_SidePannelSizeAll[Settings_value.thumb_quality.defaultValue];
}

var Main_history_Watched_Obj = {};

var Main_setHistoryItemId;
function Main_UpdateBlockedHomeScreen() {
    OSInterface_UpdateBlockedChannels();
    OSInterface_UpdateBlockedGames();
}

function Main_GetBlockedJson(type) {
    if (!AddUser_IsUserSet()) {
        return '[]';
    }

    var blockedObj = Main_values_History_data[AddUser_UsernameArray[0].id].blocked[type];
    return JSON.stringify(Object.keys(blockedObj));
}

var Main_ImageLoaderWorker;
var BradcastCheckerWorker;

var Main_StartHistoryworkerId;

//the internet connection may be down do to standby after resume
//java will not call Main_CheckResume() until the internet connection is recognized
function Main_PreventClick(prevent, fun, skipUpPress) {
    if (prevent) {
        window.addEventListener('keydown', fun, true);
        if (!skipUpPress) {
            window.addEventListener('keyup', fun, true);
            window.addEventListener('keypress', fun, true);
        }
    } else {
        window.removeEventListener('keydown', fun, true);
        window.removeEventListener('keyup', fun, true);
        window.removeEventListener('keypress', fun, true);
    }
}

function Main_PreventClickfun(e) {
    e.stopPropagation();
}

var Main_isStopped = false;

function Main_CheckStop() {
    // Called only by JAVA
    Main_isStopped = true;
    Main_PreventClick(true, Main_PreventClickfun);

    //sync backup, but prevent backup in background
    GDriveBackup(true);
    Main_clearTimeout(GDriveBackupTimeoutID);

    //Player related
    ChatLive_Clear(0);
    ChatLive_Clear(1);
    Chat_Clear();
    Settings_DisableAutoMinimizeTimeout();

    Main_clearInterval(Play_ResumeAfterOnlineId);
    Main_clearInterval(Play_ShowPanelStatusId);

    Main_clearInterval(PlayVod_RefreshProgressBarrID);
    Main_clearInterval(PlayVod_SaveOffsetId);

    if (PlayVod_isOn) {
        var vodOffset = OSInterface_getsavedtime() / 1000;
        if (vodOffset) {
            Main_setItem('Main_vodOffset', vodOffset);
        }
    } else if (PlayClip_isOn) PlayClip_Resume();
    else if (Play_isOn && !Play_isEndDialogVisible() && !Play_StayDialogVisible()) {
        if (Play_MultiEnable) {
            var i = 0;

            for (i; i < Play_MultiArray_length; i++) {
                if (Play_MultiArray[i].data.length > 0) {
                    Main_Set_history('live', Play_MultiArray[i].data);
                }
            }
        } else if (PlayExtra_PicturePicture) {
            if (PlayExtra_data.data.length > 0) {
                Main_Set_history('live', PlayExtra_data.data);
            }
            if (Play_data.data.length > 0) {
                Main_Set_history('live', Play_data.data);
            }
        } else if (Play_data.data.length > 0) {
            Main_Set_history('live', Play_data.data);
        }
    }

    Play_screeOn();
    Play_StopStay();
    Main_clearTimeout(Main_setHistoryItemId);
    Main_SaveHistoryItem();
    //General related
    Screens_ClearAnimation(Main_values.Main_Go);

    Main_clearInterval(Settings_burn_in_protectionId);
    Main_clearInterval(Main_updateClockId);
    Main_clearInterval(Main_StartHistoryworkerId);
    Main_clearInterval(Main_checkWebVersionId);
    Main_clearTimeout(Main_checkWebVersionResumeId);
    Main_clearTimeout(Screens_CheckRefreshAfterResumeId);
    Main_clearTimeout(Main_CheckResumeFeedId);
    Main_clearTimeout(Main_CheckResumeVodsId);

    if (Main_CheckAccessibilityVisible()) Main_CheckAccessibilityHide(true);

    if (Main_isElementShowing('chat_send')) ChatLiveControls_Hide();

    if (Play_isControlsDialogVisible) {
        Play_HideControlsDialog();
    }

    //Hide setting if showing
    if (Settings_isVisible()) {
        if (Settings_Codecs_isVisible()) {
            if (Settings_CodecsDialogSet) Settings_RemoveInputFocusKey(Settings_CodecsValue[Settings_CodecsPos].nameType);
            Main_HideElement('dialog_codecs');
            Main_removeEventListener('keydown', Settings_handleKeyDownCodecs);
        } else if (Settings_Dialog_isVisible()) {
            if (SettingsColor_DialogisVisible()) SettingsColor_DialogColorsHide();
            if (Settings_DialogValue.length) Settings_DialoghandleKeyDown(Settings_DialogValue[Settings_DialogPos]);
            Main_HideElement('dialog_settings');
            Main_removeEventListener('keydown', Settings_DialoghandleKeyDown);
        }
        Settings_exit();
        Main_SwitchScreen();
    } else Main_CheckDialogs();

    //Reset Screen img if hiden
    var doc = ScreenObj[Main_values.Main_Go] && ScreenObj[Main_values.Main_Go].ids
        ? Main_getElementById(ScreenObj[Main_values.Main_Go].ids[1] + ScreenObj[Main_values.Main_Go].posY + '_' + ScreenObj[Main_values.Main_Go].posX)
        : null;

    if (doc) Main_RemoveClassWithEle(doc, 'opacity_zero');
    else if (ChannelContent_Isfocused()) {
        Main_RemoveClass(Main_ChannelContent + ChannelContent_Ids[0], 'opacity_zero');
    }
}

function Main_CheckDialogs() {
    if (Main_isAboutDialogVisible() || Main_isControlsDialogVisible()) {
        //Hide about or related if showing

        Main_HideControlsDialog();
        Main_HideChangeDialog();
        Main_HideUpdateDialog();
        Main_HideAboutDialog();
        if (ScreenObj[Main_values.Main_Go]) {
            Main_removeEventListener('keydown', ScreenObj[Main_values.Main_Go].key_controls);
            Main_addEventListener('keydown', ScreenObj[Main_values.Main_Go].key_fun);
            if (ScreenObj[Main_values.Main_Go].addFocus) Screens_addFocus(true, Main_values.Main_Go);
            else ScreenObj[Main_values.Main_Go].init_fun();
        }
    } else if (Main_isExitDialogVisible()) {
        //Hide exit if showing

        Main_HideExitDialog();
    }
}

var Main_CheckResumeFeedId;
var Main_CheckResumeVodsId;
function Main_CheckResume(skipPlay) {
    // Called only by JAVA
    Main_PreventClick(false, Main_PreventClickfun);
    Main_isStopped = false;

    if (Main_isUpdateDialogVisible()) {
        Main_HideLoadDialog();
        Main_values.IsUpDating = false;
    }

    if (Main_isElementShowing('backup_dialog')) {
        Main_HideElement('backup_dialog');
        Main_clearTimeout(GDriveCheckCodeId);
    }

    var UserIsSet = AddUser_UserHasToken();

    //Main_CheckResumeUpdateToken(UserIsSet);

    Main_SetUpdateclock();

    if (!skipPlay && (Main_isScene2DocVisible() || Sidepannel_isShowingUserLive())) {
        Play_CheckResume();
    } else {
        Play_CheckIfIsLiveCleanEnd(); //Reset to Screens_addFocus check for live can work
    }

    if (UserIsSet) {
        Main_CheckResumeFeedId = Main_setTimeout(Main_updateUserFeed, 2000, Main_CheckResumeFeedId);
    }

    Main_StartHistoryworkerId = Main_setInterval(Main_StartHistoryworker, 1000 * 60 * 3, Main_StartHistoryworkerId); //Check it 3 min

    Main_CheckResumeVodsId = Main_setTimeout(Main_StartHistoryworker, 10000, Main_CheckResumeVodsId);

    Main_checkWebVersionId = Main_setInterval(Main_CheckUpdate, 1000 * 60 * 30, Main_checkWebVersionId); //Check it 60 min
    Main_checkWebVersionResumeId = Main_setTimeout(Main_CheckUpdate, 3000, Main_checkWebVersionResumeId);

    //Tecnicly this are only neede if the app fail to refresh when is on background
    UserLiveFeed_CheckRefreshAfterResume();
    Screens_CheckRefreshAfterResumeId = Main_setTimeout(Screens_CheckRefreshAfterResume, 2500, Screens_CheckRefreshAfterResumeId);

    if (!skipPlay) Main_CheckAccessibility();

    Settings_SetAutoMinimizeTimeout();
    Settings_burn_in_protection_start();
}

// function Main_CheckResumeUpdateToken(UserIsSet) {
//     //Check on resume if token has expired and refresh
//     //The token may expire while the device is on standby and on that case even if the app is running
//     //the internet connection may be down (do to standby), on that case the update token fun will run and not work
//     //On that case the expires_when will be less the time now and we need to update on resume
//     //If the app closes next reopen the same check will happen but somewhere else
//     if (UserIsSet && AddUser_UsernameArray[0].access_token && new Date().getTime() - AddUser_UsernameArray[0].expires_when > 0) {
//         AddCode_validateToken(0);
//     }
// }

function Main_CheckAccessibility(skipRefresCheck) {
    //Main_Log('Main_CheckAccessibility');

    if (Main_IsOn_OSInterface) {
        if (Settings_Obj_default('accessibility_warn') && OSInterface_isAccessibilitySettingsOn()) Main_CheckAccessibilitySet();
        else {
            Main_CheckAccessibilityHide(false);
            //if focused and showing force a refresh check

            if (
                (Screens_Isfocused() || ChannelContent_Isfocused()) &&
                !Sidepannel_isShowingUserLive() &&
                !Sidepannel_isShowingMenus() &&
                !skipRefresCheck
            ) {
                if (ScreenObj[Main_values.Main_Go]) Main_removeEventListener('keydown', ScreenObj[Main_values.Main_Go].key_fun);
                Main_SwitchScreen();
            }
        }
    }
}

function Main_CheckAccessibilitySet() {
    //Main_Log('Main_CheckAccessibilitySet');

    Main_innerHTML('dialog_accessibility_text', STR_ACCESSIBILITY_WARN_TEXT);
    Main_ShowElement('dialog_accessibility');
    if (ScreenObj[Main_values.Main_Go]) Main_removeEventListener('keydown', ScreenObj[Main_values.Main_Go].key_fun);
    Main_removeEventListener('keydown', Main_CheckAccessibilityKey);
    if (!Sidepannel_isShowingUserLive() && Main_isScene1DocVisible()) {
        Sidepannel_Hide();
        Main_addEventListener('keydown', Main_CheckAccessibilityKey);
    }
}

function Main_CheckAccessibilityVisible() {
    return Main_isElementShowing('dialog_accessibility');
}

function Main_CheckAccessibilityHide(switchScreen) {
    Main_removeEventListener('keydown', Main_CheckAccessibilityKey);
    Main_HideElement('dialog_accessibility');
    if (switchScreen) Main_SwitchScreen();
}

function Main_CheckAccessibilityKey(event) {
    switch (event.keyCode) {
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
        case KEY_ENTER:
            if (!Main_isControlsDialogVisible() && !Main_isWelcomeDialogVisible() && Main_isScene1DocVisible()) {
                Main_CheckAccessibilityHide(true);
            }
            break;
        default:
            break;
    }
}

function Main_LoadUrl(url) {
    if (Main_IsOn_OSInterface) OSInterface_mloadUrl(url);
    else window.location = url;
}

var Main_LogBuffer = [];
var Main_LogBufferMax = 200;

function Main_onNewIntentClearPlay() {
    Play_ClearPlayer();
    Main_clearAllPlayerEvents();
    Play_isOn = false;
    PlayVod_isOn = false;
    PlayClip_isOn = false;

    if (Play_MultiEnable) {
        //Make sure PP is disabled first, then disable Multistream at last close all players
        PlayExtra_PicturePicture = false;

        Play_controls[Play_MultiStream].enterKey();

        OSInterface_stopVideo();
    } else if (PlayExtra_PicturePicture) {
        PlayExtra_UnSetPanel();
        PlayExtra_PicturePicture = false;
    }
}

function Main_HandleDeeplinkIntent(obj) {
    console.log('Main_HandleDeeplinkIntent', obj);

    var objContent = Main_GetDeeplinkObj(obj);

    console.log('objContent', objContent);

    //TODO make the handle for the objContent

    Main_EventDEEPLINK(obj);
}

function Main_GetDeeplinkObj(obj) {
    //obj = {URL: 'smarttvtwitch://data/Type/Value', screen: 0, type: 'DEEPLINK'}

    //Supported types video, clip, live, screen, search etc that the app may support
    //Supported values video id, live id, clip id or slug, screen of the app live games etc, search type-query

    var urlArray = obj.URL.split('/'),
        type = urlArray[3],
        content = urlArray[4];

    return {type: type, content: content};
}

function Main_onNewIntent(mobj) {
    var obj = JSON.parse(mobj),
        isLive = Main_A_equals_B(obj.type, 'LIVE'),
        isDEEPLINK = Main_A_equals_B(obj.type, 'DEEPLINK');

    //TODO check more cases for problems
    if (isDEEPLINK) {
        Main_HandleDeeplinkIntent(obj);
    } else if (isLive) {
        Play_showBufferDialog();
        Main_CheckResume(true);

        if (Main_isScene2DocVisible()) {
            Main_onNewIntentClearPlay();
        } else if (Sidepannel_isShowingMenus()) {
            Sidepannel_Hide(false);
        } else if (Sidepannel_isShowingUserLiveSide()) {
            Sidepannel_Hide(true);
        } else if (ScreenObj[Main_values.Main_Go].exit_fun) ScreenObj[Main_values.Main_Go].exit_fun();

        Play_data = JSON.parse(JSON.stringify(Play_data_base));
        Play_data.data = ScreensObj_LiveCellArray(obj.obj);

        Main_openStream();

        Main_EventPlay('live', Play_data.data[6], Play_data.data[3], isLive ? Play_data.data[15] : 'HOSTING', Main_EventGetChannelScreen(obj));
    } else if (Main_A_equals_B(obj.type, 'USER')) {
        Main_CheckResume(true);

        //TODO check when side panel is open
        if (Main_isScene2DocVisible()) {
            Main_onNewIntentClearPlay();

            Main_hideScene2Doc();
            Main_showScene1Doc();
        } else if (Sidepannel_isShowingMenus()) {
            Sidepannel_Hide(false);
        }

        if (ScreenObj[Main_values.Main_Go].exit_fun) ScreenObj[Main_values.Main_Go].exit_fun();
        Main_values.Main_Before = Main_values.Main_Go;

        AddUser_init();
    } else if (Main_A_equals_B(obj.type, 'GAME')) {
        Main_CheckResume(true);

        Play_data = JSON.parse(JSON.stringify(Play_data_base));
        Play_data.data[3] = obj.obj.name;
        Play_data.data[18] = obj.obj.id;

        if (Main_isScene2DocVisible()) {
            var PlayVodClip = 1;

            if (PlayVod_isOn) PlayVodClip = 2;
            else if (PlayClip_isOn) PlayVodClip = 3;

            if (Play_MultiEnable) {
                Play_MultiArray[0] = JSON.parse(JSON.stringify(Play_data));
            }

            Play_OpenGame(PlayVodClip);
        } else {
            if (Sidepannel_isShowingUserLiveSide() || Sidepannel_isShowingMenus()) {
                Sidepannel_Hide(false);
            }

            if (!Main_values.Main_BeforeAgameisSet && Main_values.Main_Go !== Main_AGameVod && Main_values.Main_Go !== Main_AGameClip) {
                Main_values.Main_BeforeAgame =
                    Main_values.Main_BeforeChannelisSet &&
                    Main_values.Main_Go !== Main_ChannelContent &&
                    Main_values.Main_Go !== Main_ChannelVod &&
                    Main_values.Main_Go !== Main_ChannelClip
                        ? Main_values.Main_BeforeChannel
                        : Main_values.Main_Go;
                Main_values.Main_BeforeAgameisSet = true;
            }

            Main_ExitCurrent(Main_values.Main_Go);
            Main_values.Main_Go = Main_aGame;

            Main_values.Main_gameSelected = Play_data.data[3];
            Main_values.Main_gameSelected_id = Play_data.data[18];
            Main_ReStartScreens();
        }
    } else if (Main_A_equals_B(obj.type, 'SCREEN')) {
        Main_CheckResume(true);

        if (Main_isScene2DocVisible()) {
            Main_onNewIntentClearPlay();

            Main_hideScene2Doc();
            Main_showScene1Doc();
        } else if (Sidepannel_isShowingUserLiveSide() || Sidepannel_isShowingMenus()) {
            Sidepannel_Hide(false);
        }

        var goTo = Main_onNewIntentGetScreen(obj);

        if (Main_values.Main_Go !== goTo) {
            if (ScreenObj[Main_values.Main_Go].exit_fun) ScreenObj[Main_values.Main_Go].exit_fun();
            Main_values.Main_Before = goTo;
        }
        Main_values.Main_Go = goTo;

        Main_ReStartScreens();
    } else {
        Main_CheckResume();
    }

    if (!isDEEPLINK) Main_EventChannel(obj);
}

function Main_onNewIntentGetScreen(obj) {
    var goTo = Main_values.Main_Go;
    var UserIsSet = AddUser_UserHasToken();

    switch (
        obj.screen //In relateton to java CHANNEL_TYPE_*
    ) {
        case 1:
            goTo = Main_Live;
            break;
        case 2:
            if (UserIsSet) goTo = Main_UserLive;
            break;
        case 3:
            goTo = Main_Featured;
            break;
        case 4:
            goTo = Main_games;
            break;
        case 5:
            if (UserIsSet) goTo = Main_usergames;
            break;
        default:
            break;
    }

    return goTo;
}

window.dataLayer = window.dataLayer || [];
var skipfirebase = false;
var UNKNOWN = 'UNKNOWN';
var Main_EventChannelScreens = [
    'CHANNEL_' + UNKNOWN,
    'CHANNEL_LIVE',
    'CHANNEL_USER_LIVE',
    'CHANNEL_FEATURED',
    'CHANNEL_GAMES',
    'CHANNEL_USER_GAMES',
    'CHANNEL_USER_HOSTS'
];

//obfuscate to avoid key being searchable
//only for testing the code, real keys aren't stored like this
function Main_Set() {
    if (!checkiko) {
        AddCode_clientId = atob(AddCode_clientId);
        AddCode_client_token = atob(AddCode_client_token);
        AddCode_backup_client_id = atob(AddCode_backup_client_id);
        Chat_token = atob(Chat_token);

        Play_Headers = JSON.stringify([['Client-ID', Chat_token]]);
        Play_Headers_Anonymous = Play_Headers; // same at startup, no user logged in yet
    }

    GDriveClientKey = atob(GDriveClientKey);
    GDriveKey = atob(GDriveKey);
}

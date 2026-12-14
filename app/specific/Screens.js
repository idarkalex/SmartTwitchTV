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
var ScreenObj = {};
var Screens_clear = false;
var Screens_KeyEnterID;
var Screens_DialogHideTimout = 10000;
var Screens_KeyUptimeout = 250;
var Screens_ScrollAnimationTimeout = 300; //Same time as animate_height_transition
var Screens_ChangeFocusAnimationFinished = true;
var Screens_ChangeFocusAnimationFast = false;
var Screens_SettingDoAnimations = true;
var Screens_Some_Screen_Is_Refreshing = false;
var Screens_dialog_thumb_div;
var Screens_dialog_thumb_delete_div;
//Start the app in async mode by default

//Initiate all Secondary screens obj and they properties
function Screens_InitScreens() {
    ScreensObj_StartAllVars();

    //Live screens
    ScreensObj_InitLive();
    ScreensObj_InitFeatured();
    ScreensObj_InitAGame();
    //Live user screens
    ScreensObj_InitUserLive();

    //Clips screens
    ScreensObj_InitClip();
    ScreensObj_InitChannelClip();
    ScreensObj_InitAGameClip();

    //Games screens
    ScreensObj_InitGame();
    //Games user screen
    ScreensObj_InitUserGames();

    //Vod screens
    ScreensObj_InitVod();
    ScreensObj_InitAGameVod();
    ScreensObj_InitChannelVod();
    //Vod user screen
    ScreensObj_InitUserVod();

    //Channels screens
    ScreensObj_InitUserChannels();

    //Search screen
    ScreensObj_InitSearchGames();
    ScreensObj_InitSearchLive();
    ScreensObj_InitSearchChannels();
    ScreensObj_InitSearchVod();

    //History screen
    ScreensObj_HistoryLive();
    ScreensObj_HistoryVod();
    ScreensObj_HistoryClip();

    //Blocked screen
    ScreensObj_Blocked();

    Main_addEventListener('keyup', Screens_handleKeyUpAnimationFast);

    for (var property in ScreenObj) {
        ScreenObj[property].key_fun = Screens_handleKeyDown.bind(null, ScreenObj[property].screen);
        ScreenObj[property].key_up = Screens_handleKeyUp.bind(null, ScreenObj[property].screen);
        ScreenObj[property].key_thumb = Screens_ThumbOptionhandleKeyDown.bind(null, ScreenObj[property].screen);
        ScreenObj[property].key_hist = Screens_histhandleKeyDown.bind(null, ScreenObj[property].screen);
        ScreenObj[property].key_histdelete = Screens_histDeleteKeyDown.bind(null, ScreenObj[property].screen);
        //ScreenObj[property].key_offset = Screens_OffSethandleKeyDown.bind(null, ScreenObj[property].screen);
        ScreenObj[property].key_period = Screens_PeriodhandleKeyDown.bind(null, ScreenObj[property].screen);
        ScreenObj[property].key_controls = Screens_handleKeyControls.bind(null, ScreenObj[property].screen);
    }

    //Etc screen that makes in and out a screen to work
    ScreenObj[Main_Users] = {
        start_fun: Users_StartLoad,
        init_fun: Users_init,
        key_fun: Users_handleKeyDown,
        exit_fun: Users_exit
    };
    ScreenObj[Main_Users].key_controls = Screens_handleKeyControls.bind(null, Main_Users);

    ScreenObj[Main_ChannelContent] = {
        start_fun: ChannelContent_StartLoad,
        init_fun: ChannelContent_init,
        key_fun: ChannelContent_handleKeyDown,
        exit_fun: ChannelContent_exit
    };
    ScreenObj[Main_ChannelContent].key_controls = Screens_handleKeyControls.bind(null, Main_ChannelContent);

    //Home screen (Netflix-style mixed rows) — registered after the loop above
    //so its key_fun is not overwritten by the stock grid handler (like Users).
    HomeNetflix_Init();

    Screens_dialog_thumb_div = Main_getElementById('dialog_thumb_opt');
    Screens_dialog_thumb_delete_div = Main_getElementById('yes_no_dialog');

    Main_setTimeout(Main_Startfirebase);
    Screens_first_init();
}

//TODO cleanup not used when finished migrate all
function Screens_ScreenIds(base, key) {
    return [
        key + '_thumbdiv_', //0
        key + '_img_', //1
        key + '_title_', //2
        key + '_data_', //3
        base + '_scroll', //4
        key + '_animated_', //5
        key + '_row_', //6
        key + '_watched_', //7
        key + '_time_', //8
        key + '_since_', //9
        key + '_views_', //10
        key + '_innerTitle_', //11
        key + '_game_' //12
    ];
}

function Screens_assign() {
    var ret = {},
        i = 0,
        j,
        arguments_length = arguments.length;

    for (i; i < arguments_length; i++) {
        var obj = arguments[i],
            keys = Object.keys(obj),
            keys_length = keys.length;

        for (j = 0; j < keys_length; j++) {
            ret[keys[j]] = obj[keys[j]];
        }
    }
    return ret;
}

//Variable initialization end

function Screens_first_init() {
    var Last_obj = OSInterface_GetLastIntentObj(),
        obj,
        live_channel_call,
        game_channel_call,
        screen_channel_call,
        tempGame;

    //
    if (Last_obj) {
        obj = JSON.parse(Last_obj);

        live_channel_call = Main_A_equals_B(obj.type, 'LIVE');

        if (!live_channel_call) {
            game_channel_call = Main_A_equals_B(obj.type, 'GAME');

            if (!game_channel_call) {
                screen_channel_call = Main_A_equals_B(obj.type, 'SCREEN');

                if (!screen_channel_call && !Main_A_equals_B(obj.type, 'DEEPLINK')) OSInterface_mCheckRefreshToast(parseInt(obj));
            }
        }

        if (obj.type && obj.screen) Main_EventChannel(obj);
    }

    var startScreen = Settings_value.start_screen.defaultValue;

    if (live_channel_call) {
        Main_values.Play_WasPlaying = 1;

        Play_data = JSON.parse(JSON.stringify(Play_data_base));
        Play_data.data = ScreensObj_LiveCellArray(obj.obj);

        startScreen = 1;
    } else if (game_channel_call) {
        Main_values.Play_WasPlaying = 0;
        Main_GoBefore = Main_aGame;
        Play_data = JSON.parse(JSON.stringify(Play_data_base));
        Play_data.data[3] = obj.obj.name;
        Play_data.data[18] = obj.obj.id;
        startScreen = 1;
        Main_values.Main_gameSelected = Play_data.data[3];
        Main_values.Main_gameSelected_id = Play_data.data[18];
    } else if (screen_channel_call) {
        Main_GoBefore = Main_onNewIntentGetScreen(obj);
        Main_values.Play_WasPlaying = 0;
        startScreen = 1;
    }

    if (Main_values.Play_WasPlaying !== 1 || startScreen === 3) {
        tempGame = Play_data.data[3];
        Play_data = JSON.parse(JSON.stringify(Play_data_base));
    }

    //prevent user stuck in user screen without proper user
    //user may be removed in case the user removes app access
    if (
        !AddUser_UserIsSet() &&
        (Main_GoBefore === Main_UserLive ||
            Main_GoBefore === Main_usergames ||
            Main_GoBefore === Main_UserVod ||
            Main_GoBefore === Main_UserChannels ||
            Main_GoBefore === Main_HistoryLive ||
            Main_GoBefore === Main_HistoryVod ||
            Main_GoBefore === Main_HistoryClip ||
            Main_GoBefore === Main_Blocked)
    ) {
        Main_GoBefore = Main_Live;
    }

    Main_values.API_Change = false;

    if (startScreen === 1 && AddUser_UserHasToken()) {
        Main_values.Search_isSearching = false;
        Main_values.Main_BeforeChannelisSet = false;
        Main_values.Main_BeforeAgameisSet = false;
        Main_values.Main_Go = Main_Live;
        ScreenObj[Main_Live].label_init();
        Main_removeEventListener('keydown', ScreenObj[Main_Live].key_fun);
        Main_ShowElementWithEle(ScreenObj[Main_Live].ScrollDoc);
    }

    if (!AddUser_UserHasToken()) {
        Main_values.Play_WasPlaying = 0;
        Main_values.Main_Go = Main_Home;
        Main_ShowLoginLanding();
    } else if (startScreen === 2) {
        Users_beforeUser = Main_GoBefore;
        Main_values.Main_Before = Users_beforeUser;
        Main_values.Play_WasPlaying = 0;
        ScreenObj[Main_Users].init_fun();
    } else if (startScreen === 4) {
        Main_values.Play_WasPlaying = 0;
        ScreenObj[Main_Home].init_fun();
    } else if (startScreen === 3 && Main_values.Play_WasPlaying) {
        Main_values.Main_Go = Main_GoBefore;
        if (Main_values.IsUpDating) {
            Play_showWarningDialog(STR_UPDATE_WARNING_OK, 5000);
        } else if (!live_channel_call) {
            Play_showWarningDialog(STR_RESTORE_PLAYBACK_WARN, 5000);
        }

        if (Main_values.Play_WasPlaying === 1) {
            if (Play_data.data.length > 0) {
                Main_openStream();
            } else {
                ScreenObj[Main_values.Main_Go].init_fun();
            }
        } else {
            Play_data.data[3] = tempGame;
            Main_vodOffset = Main_getItemInt('Main_vodOffset', 0);

            if (!Main_vodOffset) Main_vodOffset = 1;

            Play_DurationSeconds = 0;
            Main_openVod();
        }
    } else if (Main_GoBefore !== Main_Live && Main_GoBefore !== Main_addUser && Main_GoBefore !== Main_Search && Main_GoBefore !== Main_Password) {
        if (Main_newUsercode) Main_HideLoadDialog();

        ScreenObj[Main_GoBefore].init_fun();

        if (Main_values.IsUpDating) Main_showWarningDialog(STR_UPDATE_WARNING_OK, 5000);
    } else {
        //Values that need to be reset to prevent app odd behavior
        Main_values.Search_isSearching = false;
        Main_values.Main_BeforeChannelisSet = false;
        Main_values.Main_BeforeAgameisSet = false;

        Main_values.Main_Go = Main_Home;
        ScreenObj[Main_Home].init_fun();

        if (Main_values.IsUpDating) {
            Main_showWarningDialog(STR_UPDATE_WARNING_OK, 5000);
        }
    }

    Main_ShowElement('topbar');
    Main_ShowElement('clock_holder');
    Main_ShowElement('side_panel_new_holder');
    Main_values.IsUpDating = false;

    if (startScreen === 1 && AddUser_UserHasToken()) {
        Main_setTimeout(function () {
            Sidepannel_Start(null, true, true);
        }, 300);
    }
}

function Screens_SyncSwitchRows(activeKey) {
    var targetKey = activeKey === null || activeKey === undefined ? null : parseInt(activeKey, 10);
    for (var k in ScreenObj) {
        if (ScreenObj[k] && ScreenObj[k].switchRow) {
            if (targetKey !== null && parseInt(k, 10) === targetKey) {
                Main_ShowElementWithEle(ScreenObj[k].switchRow);
            } else {
                Main_HideElementWithEle(ScreenObj[k].switchRow);
            }
        }
    }
}

function Screens_init(key, preventRefresh) {
    //Main_Log('Screens_init ' + ScreenObj[key].screen);
    if (!ScreenObj[key]) return;
    Main_addFocusVideoOffset = -1;
    Main_values.Main_Go = key; //Sidepannel, playclip, Main_updateClock Screens_Isfocused Main_CheckStop use this var
    ScreenObj[key].label_init();
    Screens_SyncSwitchRows(key);

    if (Main_isScene1DocVisible() && !Sidepannel_isShowingUserLive() && !Sidepannel_isShowingMenus()) {
        Main_addEventListener('keydown', ScreenObj[key].key_fun);
    }

    Main_ShowElementWithEle(ScreenObj[key].ScrollDoc);

    if (Main_CheckAccessibilityVisible()) {
        Main_CheckAccessibilitySet();
    } else if (Screens_needsRefresh(key, preventRefresh)) {
        if (!ScreenObj[key].isRefreshing) {
            Screens_StartLoad(key);
        } else {
            Main_showLoadDialog(); // the isRefreshing is running so just show the loading dialog prevent reload the screen
        }
    } else {
        ScreenObj[key].SetPreviewEnable();

        if (Main_values.Main_Go === Main_aGame && key === Main_aGame) AGame_CheckFollow();

        Main_YRst(ScreenObj[key].posY);
        Screens_addFocus(true, key);
        Screens_SetLastRefresh(key);
        Main_HideLoadDialog();
        Main_SaveValuesWithTimeout();
        ScreenObj[key].screen_view();
    }
}

function Screens_needsRefresh(key, preventRefresh) {
    if (!ScreenObj[key]) return true;
    return (
        !ScreenObj[key].status ||
        (!preventRefresh && Screens_RefreshTimeout(key)) ||
        ScreenObj[key].posY < 0 ||
        (ScreenObj[key].DataObj[ScreenObj[key].posY + '_' + ScreenObj[key].posX] && ScreenObj[key].DataObj[ScreenObj[key].posY + '_' + ScreenObj[key].posX].empty) ||
        !ScreenObj[key].offsettop ||
        (ScreenObj[key].CheckContentLang && !Main_A_equals_B(ScreenObj[key].ContentLang, Main_ContentLang)) ||
        !Main_A_equals_B(ScreenObj[key].Lang, Settings_AppLang) ||
        ScreenObj[key].enable_mature !== Settings_value.enable_mature.defaultValue ||
        ScreenObj[key].offsettopFontsize !== Settings_Obj_default('global_font_offset') ||
        ScreenObj[key].OverwriteBlock !== Main_values.OverwriteBlock
    );
}

function Screens_exit(key) {
    //Main_Log('Screens_exit ' + ScreenObj[key].screen);
    if (!ScreenObj[key]) return;

    Main_addFocusVideoOffset = 0;
    if (ScreenObj[key].label_exit) ScreenObj[key].label_exit();
    Main_removeEventListener('keydown', ScreenObj[key].key_fun);
    Main_HideElementWithEle(ScreenObj[key].ScrollDoc);
    Main_HideWarningDialog();
    Screens_ClearAnimation(key);
}

function Screens_StartLoad(key) {
    if (!ScreenObj[key]) return;
    if (key === Main_values.Main_Go && Main_isScene1DocVisible()) {
        Screens_RemoveFocus(key);
        Main_showLoadDialog();
        if (!Main_FirstRun) ScreenObj[key].screen_view();
    }

    Main_date_Ms = new Date().getTime();
    Main_empty(ScreenObj[key].table);
    ScreenObj[key].ScrollDoc.style.transform = '';
    ScreenObj[key].lastRefresh = new Date().getTime();
    Screens_SetLastRefresh(key);
    Play_PreviewVideoEnded = false;
    Main_HideWarningDialog();

    ScreenObj[key].enable_mature = Settings_value.enable_mature.defaultValue;
    ScreenObj[key].tempHtml = [];
    ScreenObj[key].OverwriteBlock = Main_values.OverwriteBlock;
    ScreenObj[key].DataObj = {};
    ScreenObj[key].SetPreviewEnable();
    ScreenObj[key].cursor = null;
    ScreenObj[key].status = false;
    ScreenObj[key].FirstRunEnd = false;
    ScreenObj[key].TopRowCreated = false;
    ScreenObj[key].offset = 0;
    ScreenObj[key].offsettop = 0;
    ScreenObj[key].emptyContent = true;
    ScreenObj[key].idObject = {};
    ScreenObj[key].Cells = [];
    ScreenObj[key].isRefreshing = true;
    Screens_Some_Screen_Is_Refreshing = true;
    ScreenObj[key].itemsCount = 0;
    ScreenObj[key].posX = 0;
    ScreenObj[key].posY = 0;
    ScreenObj[key].row_id = 0;
    ScreenObj[key].currY = 0;
    ScreenObj[key].loadChannelOffsset = 0;
    ScreenObj[key].followerChannels = [];
    ScreenObj[key].followerChannelsDone = false;
    ScreenObj[key].column_id = 0;
    ScreenObj[key].getFollowed = true;
    ScreenObj[key].data = null;
    ScreenObj[key].data_cursor = 0;
    ScreenObj[key].dataEnded = false;
    ScreenObj[key].ContentLang = Main_ContentLang;
    ScreenObj[key].Lang = Settings_AppLang;
    ScreenObj[key].BannerCreated = false;
    ScreenObj[key].skippedCellLoadMore = false;
    ScreenObj[key].LoadOneMoreTimeForced = false;
    ScreenObj[key].LoadAllLangForced = false;

    if (key === Main_values.Main_Go) {
        Main_CounterDialogRst();
    }
    Screens_loadDataRequestStart(key);
}

function Screens_loadDataRequestStart(key) {
    if (!ScreenObj[key]) return;
    ScreenObj[key].loadingData = true;

    if ((ScreenObj[key].screenType === 1 || ScreenObj[key].screenType === 2) && !ScreenObj[key].enable_mature) {
        Screens_loadDataFail(key);
    } else {
        if (
            ScreenObj[key].gameSelected_Id &&
            !ScreenObj[key].itemsCount &&
            !ScreenObj[key].isReloadScreen &&
            ScreenObj[key].hasBackupData &&
            ScreenObj[key].CheckBackupData(ScreenObj[key].gameSelected_Id)
        ) {
            ScreenObj[key].restoreBackup();
        } else {
            Screens_loadDataRequest(key);
        }
    }

    ScreenObj[key].isReloadScreen = false;
}

function Screens_loadDataRequest(key) {
    if (!ScreenObj[key]) return;
    ScreenObj[key].set_url();

    if (ScreenObj[key].isBlocked) {
        ScreenObj[key].blocked_concatenate();
    } else if (ScreenObj[key].isHistory) {
        ScreenObj[key].history_concatenate();
    } else {
        var HeadersArray = AddUser_UserHasToken() ? Main_Bearer_User_Headers : Main_Bearer_Headers;
        var Method = null;
        var PostString = null;

        if (ScreenObj[key].isQuery) {
            HeadersArray = ScreenObj[key].useUserToken ? Main_OAuth_User_Headers : Play_base_backup_headers_Array;
            Method = 'POST';
            PostString = ScreenObj[key].post;
        } else if (!ScreenObj[key].useHelix) {
            HeadersArray = ScreenObj[key].HeadersArray;
        }

        FullxmlHttpGet(
            ScreenObj[key].url + (ScreenObj[key].useHelix || ScreenObj[key].isQuery ? '' : Main_TwitchV5Flag),
            HeadersArray,
            Screens_HttpResultStatus,
            noop_fun,
            key,
            key,
            Method, //Method, null for get
            PostString
        );
    }
}

function Screens_HttpResultStatus(resultObj, key) {
    if (resultObj.status === 200) {
        Screens_concatenate(JSON.parse(resultObj.responseText), key);

        //If the scroll position is at the end of the list after a loading success focus
        if (ScreenObj[key].itemsCount && Main_ThumbOpenIsNull(ScreenObj[key].posY + 1 + '_0', ScreenObj[key].ids[0])) {
            Screens_addFocus(true, key);
        }
    } else if (resultObj.status === 429 && !AddUser_UserHasToken()) {
        Main_showWarningDialog(STR_NO_TOKEN_WARNING_429, 10000);
        Screens_loadDataFail(key);
    } else if (resultObj.status === 401 || resultObj.status === 403) {
        //token expired

        if (AddUser_UserHasToken() && !ScreenObj[key].isQuery) {
            AddCode_validateToken(0);
            Screens_loadDataFail(key);
        } else if (key === Main_UserLive || key === Main_usergames || key === Main_UserVod || key === Main_UserChannels) {
            Screens_loadDataFail(key);
        } else {
            AddCode_AppToken(0, Screens_loadDataRequestStart, Screens_loadDataFail, key);
        }
    } else {
        Screens_loadDataFail(key);
    }
}

function Screens_loadDataFail(key) {
    if (!ScreenObj[key]) return;
    ScreenObj[key].loadingData = false;
    ScreenObj[key].FirstRunEnd = true;
    ScreenObj[key].LoadOneMoreTimeForced = false;

    if (!ScreenObj[key].itemsCount) {
        ScreenObj[key].isRefreshing = false;
        Screens_Some_Screen_Is_Refreshing = false;

        if (Screens_IsInUse(key)) {
            if (!Main_FirstRun) Main_HideLoadDialog();

            if (ScreenObj[key].HasSwitches) {
                ScreenObj[key].addSwitches();
            }

            ScreenObj[key].addEmptyContentBanner(true);

            Screens_loadDataSuccessFinish(key);
        } //else the user has already exited the screen

        if (Main_FirstRun) Screens_loadDataSuccessFinishEnd();
    } else {
        ScreenObj[key].dataEnded = true;
    }
}

function Screens_loadDataSuccess(key) {
    if (!ScreenObj[key]) return;
    var data_length = ScreenObj[key].data.length,
        response_items = data_length - ScreenObj[key].data_cursor,
        currentRowId = ScreenObj[key].row_id;

    //Use appendDiv only if is the intention to add on it run of loadDataSuccess to the row less content then ColumnsCount,
    //with will make the row not be full, intentionally to add more in a new run of loadDataSuccess to that same row

    //If the intention is to load less then ColumnsCount for it row consistently (have multiple not full rows), this function needs to be reworked appendDiv will not solve it, and that doesn't make sense for most screens.

    //appendDiv doesn't applies if the content end and we have less then ColumnsCount to add for the last row

    //var appendDiv = !ScreenObj[key].column_id;

    if (response_items > ScreenObj[key].ItemsLimit) {
        response_items = ScreenObj[key].ItemsLimit;
    }
    //TODO check when this if in needed
    // else if (!ScreenObj[key].loadingData) {
    //     ScreenObj[key].dataEnded = true;
    // }

    if (ScreenObj[key].HasSwitches && !ScreenObj[key].TopRowCreated) {
        ScreenObj[key].addSwitches();
    }

    if (ScreenObj[key].hasBanner() && !ScreenObj[key].BannerCreated && !ScreensObj_banner_added_section) {
        ScreenObj[key].addBanner();
    }

    if (response_items) {
        var response_rows = Math.ceil(response_items / ScreenObj[key].ColumnsCount),
            max_row = ScreenObj[key].row_id + response_rows;

        for (ScreenObj[key].row_id; ScreenObj[key].row_id < max_row; ) {
            if (ScreenObj[key].column_id === ScreenObj[key].ColumnsCount) {
                ScreenObj[key].column_id = 0;
            }

            for (
                ScreenObj[key].column_id;
                ScreenObj[key].column_id < ScreenObj[key].ColumnsCount && ScreenObj[key].data_cursor < data_length;
                ScreenObj[key].data_cursor++
            ) {
                if (ScreenObj[key].data[ScreenObj[key].data_cursor]) {
                    ScreenObj[key].addCell(ScreenObj[key].data[ScreenObj[key].data_cursor]);
                }
            }

            if (ScreenObj[key].column_id === ScreenObj[key].ColumnsCount) {
                ScreenObj[key].Cells[ScreenObj[key].row_id] = Screens_createRow(key);
                ScreenObj[key].tempHtml = [];
                ScreenObj[key].row_id++;

                if (
                    ScreenObj[key].hasBanner() &&
                    ScreenObj[key].BannerTime < new Date().getTime() &&
                    !ScreenObj[key].BannerCreated &&
                    ScreenObj[key].row_id > 2
                ) {
                    ScreenObj[key].addBanner();
                }

                //Content ended and last row is full
                if (ScreenObj[key].data_cursor === data_length && ScreenObj[key].hasBanner() && !ScreenObj[key].BannerCreated) {
                    ScreenObj[key].row_id++;
                    ScreenObj[key].tempHtml = [];
                    ScreenObj[key].addBanner();
                }
            } else if (ScreenObj[key].data_cursor >= data_length) {
                //Content ended and last row is not full

                if (ScreenObj[key].tempHtml.length) {
                    ScreenObj[key].Cells[ScreenObj[key].row_id] = Screens_createRow(key);
                }

                if (ScreenObj[key].hasBanner() && !ScreenObj[key].BannerCreated) {
                    ScreenObj[key].row_id++;
                    ScreenObj[key].tempHtml = [];
                    ScreenObj[key].addBanner();
                }

                break;
            }
        }
    }
    ScreenObj[key].emptyContent = !ScreenObj[key].itemsCount && !ScreenObj[key].status;

    //TODO  improve this it may cause loops in case API bugs out
    if (
        (ScreenObj[key].emptyContent || ScreenObj[key].row_id - currentRowId < 2) &&
        ScreenObj[key].skippedCellLoadMore &&
        response_items &&
        !ScreenObj[key].dataEnded
    ) {
        ScreenObj[key].loadingData = true;
        ScreenObj[key].emptyContent = false;

        ScreenObj[key].LoadOneMoreTimeForced = true;
        Screens_loadDataRequestStart(key);
        return;
    } else if (ScreenObj[key].emptyContent) {
        if (!ScreenObj[key].BannerCreated) {
            if (Settings_Obj_default('loadAll_lang') && ScreenObj[key].hasAllLang && !ScreenObj[key].LoadAllLangForced && Main_ContentLang !== '') {
                ScreenObj[key].LoadAllLangForced = true;
                ScreenObj[key].emptyContent = false;
                ScreenObj[key].data = null;
                ScreenObj[key].isReloadScreen = true;
                ScreenObj[key].cursor = null;
                ScreenObj[key].dataEnded = false;

                Screens_loadDataRequestStart(key);
                return;
            } else {
                ScreenObj[key].addEmptyContentBanner(true);
            }
        } else {
            ScreenObj[key].itemsCount = 1;
            ScreenObj[key].emptyContent = false;

            Main_showWarningDialog(STR_REFRESH_PROBLEM, 0, true);
        }
    }

    Screens_loadDataSuccessFinish(key);

    if (ScreenObj[key].LoadAllLangForced && !ScreenObj[key].BannerCreated && Screens_IsInUse(key)) {
        Main_showWarningDialog(STR_LOAD_ALL_LANG_WARNING, 3000);
    }
}

function Screens_loadDataSuccessFinish(key) {
    if (!ScreenObj[key]) return;
    //Main_Log('Screens_loadDataSuccessFinish ' + ScreenObj[key].screen);
    ScreenObj[key].FirstRunEnd = true;
    if (!ScreenObj[key].status) {
        if (Main_values.Main_Go === Main_aGame && key === Main_aGame) AGame_CheckFollow();

        if (ScreenObj[key].emptyContent) {
            if (Screens_IsInUse(key)) {
                Main_showWarningDialog(ScreenObj[key].emptyContent_STR ? ScreenObj[key].emptyContent_STR() : STR_REFRESH_PROBLEM);
            }
        } else {
            ScreenObj[key].status = true;
            var i,
                Cells_length = ScreenObj[key].Cells.length;

            for (i = 0; i < Cells_length; i++) {
                if (ScreenObj[key].Cells[i]) {
                    ScreenObj[key].tableDoc.appendChild(ScreenObj[key].Cells[i]);
                    ScreenObj[key].Cells[i].style.position = '';
                    ScreenObj[key].Cells[i].style.transition = 'none';
                }
            }

            //Show screen to calculated Screens_setOffset as display none doesn't allow calculation
            //var SceneNotShowing = !Main_isScene1DocVisible();
            var ScrollDocNotShowing = !Main_isElementShowingWithEle(ScreenObj[key].ScrollDoc);

            //if (SceneNotShowing || ScrollDocNotShowing) {
            if (ScrollDocNotShowing) {
                // if (SceneNotShowing) {
                //     Main_AddClassWithEle(Main_Scene1Doc, 'opacity_zero');
                //     Main_showScene1Doc();
                // }
                //if (ScrollDocNotShowing) {
                Main_AddClassWithEle(ScreenObj[key].ScrollDoc, 'opacity_zero');
                Main_ShowElementWithEle(ScreenObj[key].ScrollDoc);
                //}

                Screens_setOffset(1, 0, key);

                //if (ScrollDocNotShowing) {
                Main_HideElementWithEle(ScreenObj[key].ScrollDoc);
                //}
                Main_RemoveClassWithEle(ScreenObj[key].ScrollDoc, 'opacity_zero');

                // if (SceneNotShowing) {
                //     Main_hideScene1Doc();
                // }
                // Main_RemoveClassWithEle(Main_Scene1Doc, 'opacity_zero');
            } else Screens_setOffset(1, 0, key);

            for (i = 0; i < Cells_length; i++) {
                if (ScreenObj[key].Cells[i]) {
                    ScreenObj[key].Cells[i].style.transform = 'translateY(' + i * ScreenObj[key].offsettop + 'em)';
                }
            }
        }
        ScreenObj[key].isRefreshing = false;
        Screens_Some_Screen_Is_Refreshing = false;
        Screens_SetAutoRefresh(key);

        if (Main_FirstRun) {
            //Main_Log('Main_FirstRun ' + Main_FirstRun);

            if (Main_values.Never_run_new) {
                Main_showWelcomeDialog(ScreenObj[key].key_fun, ScreenObj[key].key_controls);
            }

            if (!Main_values.Never_run_new) Screens_addFocus(true, key);

            Main_values.Never_run_new = false;
            Main_values.Never_run_phone = false;

            Screens_loadDataSuccessFinishEnd();
        } else {
            Screens_addFocus(true, key);
            if (Screens_IsInUse(key)) Main_HideLoadDialog();
        }

        Main_SaveValuesWithTimeout();
    } else if (Main_isElementShowingWithEle(ScreenObj[key].ScrollDoc)) {
        Main_CounterDialog(ScreenObj[key].posX, ScreenObj[key].posY, ScreenObj[key].ColumnsCount, ScreenObj[key].itemsCount);
    }
}

function Screens_SetAutoRefresh(key) {
    if (!ScreenObj[key]) return;
    if (
        Settings_Obj_default('auto_refresh_screen') &&
        Settings_Obj_default('auto_refresh_background') &&
        key !== Main_SearchGames &&
        key !== Main_SearchLive &&
        key !== Main_SearchChannels &&
        key !== Main_SearchVod &&
        ScreenObj[key].screenType !== 4
    ) {
        Screens_CheckAutoRefresh(key, Settings_GetAutoRefreshTimeout());
    } else {
        Main_clearTimeout(ScreenObj[key].AutoRefreshId);
    }
}

function Screens_CheckAutoRefresh(key, timeout) {
    if (!ScreenObj[key]) return;
    ScreenObj[key].AutoRefreshId = Main_setTimeout(
        function () {
            if (!ScreenObj[key].isRefreshing) {
                //the screen is not refreshing

                if (
                    Main_isStopped ||
                    (!Main_isScene1DocVisible() && (ScreenObj[key].screenType !== 2 || (!PlayClip_isOn && !PlayClip_OpenAVod))) || //The screen is not showing and is not a clip screen and clip is not playing as clip has the featuring play next that only works if no refresh happens
                    key !== Main_values.Main_Go
                ) {
                    //the screen is not selected

                    if (!Screens_Some_Screen_Is_Refreshing) {
                        ScreenObj[key].isReloadScreen = true;
                        Screens_StartLoad(key);
                    } else {
                        Screens_CheckAutoRefresh(key, 5000);
                    }
                } else {
                    Screens_SetAutoRefresh(key);
                }
            }
        },
        timeout,
        ScreenObj[key].AutoRefreshId
    );
}

var Screens_CheckRefreshAfterResumeId;
function Screens_CheckRefreshAfterResume() {
    if (Settings_Obj_default('auto_refresh_screen') && Settings_Obj_default('auto_refresh_background')) {
        var i = 0,
            run = 1,
            len = Main_HistoryClip + 1,
            date = new Date().getTime(),
            UserIsSet = AddUser_UserIsSet();

        for (i; i < len; i++) {
            if (
                ScreenObj[i] &&
                ScreenObj[i].lastRefresh &&
                i !== Main_SearchGames &&
                i !== Main_SearchLive &&
                i !== Main_SearchChannels &&
                i !== Main_SearchVod &&
                ScreenObj[i].screenType !== 4 &&
                (UserIsSet || !ScreenObj[i].IsUser) && //prevent check a user screen in case all users have be deleted
                date > ScreenObj[i].lastRefresh + Settings_GetAutoRefreshTimeout()
            ) {
                Screens_CheckAutoRefresh(i, run * 5000);
                run++;
            }
        }
    }
}

var CheckAccessibilityWasVisible = false;

function Screens_loadDataSuccessFinishEnd(SkipHidedialog) {
    Main_FirstRun = false;
    if (!SkipHidedialog) Main_HideLoadDialog();

    AddUser_UpdateSidePanelAfterShow();

    if (Main_values.Sidepannel_IsUser) Sidepannel_SetUserLabels();
    else Sidepannel_SetDefaultLabels();

    Sidepannel_SetTopOpacity(Main_values.Main_Go);
    Main_CheckAccessibility(true);
    //Make sure the service is stop
    //Main_Log('Screens_loadDataSuccessFinishEnd');
}

var Screens_LoadPreviewId;
var Screens_UpdateSinceId;
var Screens_handleKeyUpIsClear = false;

var Screens_PeriodDialogID;
var Screens_PeriodDialogPos = 0;

var Screens_ThumbOptionSpecial;

// function Screens_OffSetStart(key, click) {
//     ScreenObj[key].OffSetPos = ScreenObj[key].extraoffset / 100;
//     Screens_setOffSetDialog(key);
//     Main_textContent('dialog_OffSet_text_end', click ? STR_THUMB_OPTIONS_CLICK : STR_THUMB_OPTIONS_KEY);
//     Main_ShowElement('dialog_OffSet');
//     Main_removeEventListener('keydown', ScreenObj[key].key_fun);
//     Main_addEventListener('keydown', ScreenObj[key].key_offset);
// }

// function Screens_setOffSetDialog(key) {
//     Screens_OffSetAddFocus(ScreenObj[key].OffSetPos * 100);
// }

// function Screens_OffSetDialogHide(key) {
//     Main_removeEventListener('keydown', ScreenObj[key].key_offset);
//     Main_addEventListener('keydown', ScreenObj[key].key_fun);
//     Main_HideElement('dialog_OffSet');
// }

// function Screens_OffSetAddFocus(pos) {
//     Main_textContent('dialog_OffSet_val', pos);
//     var maxValue = 5000;

//     if (pos > 0 && pos < maxValue) {
//         Main_getElementById('dialog_OffSet_left').style.opacity = '1';
//         Main_getElementById('dialog_OffSet_right').style.opacity = '1';
//     } else if (pos === maxValue) {
//         Main_getElementById('dialog_OffSet_left').style.opacity = '1';
//         Main_getElementById('dialog_OffSet_right').style.opacity = '0.2';
//     } else {
//         Main_getElementById('dialog_OffSet_left').style.opacity = '0.2';
//         Main_getElementById('dialog_OffSet_right').style.opacity = '1';
//     }
// }

// function Screens_OffSethandleKeyRight(key) {
//     ScreenObj[key].OffSetPos++;
//     if (ScreenObj[key].OffSetPos > 50) ScreenObj[key].OffSetPos = 50;
//     Screens_OffSetAddFocus(ScreenObj[key].OffSetPos * 100);
// }

// function Screens_OffSethandleKeyLeft(key) {
//     ScreenObj[key].OffSetPos--;
//     if (ScreenObj[key].OffSetPos < 0) ScreenObj[key].OffSetPos = 0;
//     Screens_OffSetAddFocus(ScreenObj[key].OffSetPos * 100);
// }

// function Screens_OffSethandleKeyEnter(key) {
//     Screens_OffSetDialogHide(key);
//     if (ScreenObj[key].extraoffset !== ScreenObj[key].OffSetPos) {
//         ScreenObj[key].extraoffset = ScreenObj[key].OffSetPos * 100;
//         ScreenObj[key].SetPeriod();
//         Screens_StartLoad(key);
//     }
// }

// function Screens_OffSethandleKeyDown(key, event) {
//     //Main_Log('ScreenObj[key].key_offset ' + event.keyCode);

//     switch (event.keyCode) {
//         case KEY_KEYBOARD_BACKSPACE:
//         case KEY_RETURN:
//             Screens_OffSetDialogHide(key);
//             break;
//         case KEY_LEFT:
//             Screens_OffSethandleKeyLeft(key);
//             break;
//         case KEY_RIGHT:
//             Screens_OffSethandleKeyRight(key);
//             break;
//         case KEY_PLAY:
//         case KEY_PAUSE:
//         case KEY_PLAYPAUSE:
//         case KEY_KEYBOARD_SPACE:
//         case KEY_ENTER:
//             Screens_OffSethandleKeyEnter(key);
//             break;
//         default:
//             break;
//     }
// }

var Screens_DeleteDialogAll = true;

var Screens_ThumbOptionPosY = 0;

var Screens_values_Play_data;
var Screens_canFollow = false;
var Screens_isFollowing = false;

var Screens_ThumbFollowCheckName = 'dialog_thumb_opt_setting_name_2';
var Screens_ThumbFollowHistory = 'dialog_thumb_opt_setting_name_6';

var Screens_ThumbBlockOveWriteValue = 'dialog_thumb_opt_val_5';
var Screens_ThumbHistoryValue = 'dialog_thumb_opt_val_6';
var Screens_ThumbLangValue = 'dialog_thumb_opt_val_7';
var Screens_ThumbGotoValue = 'dialog_thumb_opt_val_8';

var Screens_ThumbOptionSpecialDefPos = 6;
var Screens_ThumbOptionSpecialDefPosElse = 7;
var Screens_ThumbOptionTotalPosition = 8;

var Screens_ThumbUpdateGameInfoName = null;
var Screens_ThumbOption_CheckFollow_ID;

var Screens_ThumbOptionCanKeyLeft = true;
var Screens_ThumbOption_Follow_ID = 0;

var Screens_ThumbOptionScreens = [];
var Screens_YesNo = [];
var Screens_NoYes = [];
var Screens_ThumbOptionArrays = [];
var Screens_ThumbOptionPosXArrays = [];
var Screens_ThumbOptionGOTO = [];
var Screens_ThumbOptionLanguages = [];
var Screens_ThumbOptionLanguagesTitles = [];

var Screens_UpdatePlaybackTimeId;

var AGame_following = false;

var AGame_CheckFollowGameQuery = '{"query":"{game(id: \\"%x\\") {self{follow{followedAt}}}}"}';
var AGame_CheckFollowGameId;
var Screens_UnFollowGameQuery =
    '{"operationName":"FollowGameButton_UnfollowGame","variables":{"input":{"gameID":"%x"}},"extensions":{"persistedQuery":{"version":1,"sha256Hash":"811e02e396ebba0664f21ff002f2eff3c6f57e8af9aedb4f4dfa77cefd0db43d"}}}';

var Screens_FollowGameQuery =
    '{"operationName":"FollowGameButton_FollowGame","variables":{"input":{"gameID":"%x"}},"extensions":{"persistedQuery":{"version":1,"sha256Hash":"b846b65ba4bc9a3561dbe2d069d95deed9b9e031bcfda2482d1bedd84a1c2eb3"}}}';
var Screens_FollowUnfollowGameId;

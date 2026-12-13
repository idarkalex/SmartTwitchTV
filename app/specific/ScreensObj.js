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

//Spacing for release maker not trow errors from jshint
var Main_ItemsLimitMax = 100;

//The values of thumbnail and related for it screen type
var Main_ReloadLimitOffsetGames = 1.35;
var Main_ReloadLimitOffsetVideos = 1.5;

var Main_ItemsLimitVideo = 32;
var Main_ColumnsCountVideo = 3;
var Main_ItemsReloadLimitVideo = Math.floor(Main_ItemsLimitVideo / Main_ColumnsCountVideo / Main_ReloadLimitOffsetVideos);

var Main_ItemsLimitGame = 30;
var Main_ColumnsCountGame = 7;
var Main_ItemsReloadLimitGame = Math.floor(Main_ItemsLimitGame / Main_ColumnsCountGame / Main_ReloadLimitOffsetGames);

var Main_ItemsLimitChannel = 36;
var Main_ColumnsCountChannel = 6;
var Main_ItemsReloadLimitChannel = Math.floor(Main_ItemsLimitChannel / Main_ColumnsCountChannel / Main_ReloadLimitOffsetVideos);

var ChannelClip_game = '';
var ChannelClip_views = '';
var ChannelClip_title = '';
var ChannelClip_playUrl = '';
var ChannelClip_createdAt = '';
var ChannelClip_language = '';
var ChannelClip_Id = 0;
var ChannelClip_game_Id = null;

var ChannelVod_vodOffset = 0;
var ChannelVod_language = '';
var ChannelVod_createdAt = '';
var ChannelVod_views = '';
var ChannelVod_title = '';
var ChannelVod_game = '';

var DefaultPreviewDelay = 200; //To avoid multiple simultaneous request
var DefaultHttpGetTimeout = 20000;
var noop_fun = function () {};
var ScreensObj_banner_added_section = false;

var AffiliatedTIme = 60 * 120 * 1000;

var userGameQuery = '{"query":"{user(id:\\"%x\\"){followedGames(first:100,type:LIVE){nodes{id,displayName,boxArtURL,viewersCount,channelsCount}}}}"}';
var featuredQuery =
    '{"query":"{featuredStreams(first:10,acceptedMature:%m%x){stream{type,game{displayName,id},isMature,title,id,previewImageURL,viewersCount,createdAt,broadcaster{roles{isPartner},id,login,displayName,language,profileImageURL(width:300)}}}}"}';
var topClipQuery =
    '{"query":"{games(first: 100) {edges{node{id,name,clips(first:50,criteria:{period:%t%l}){edges{node{title,videoOffsetSeconds,viewCount,slug,language,durationSeconds,createdAt,id,video{id},thumbnailURL(width:480,height: 272),broadcaster{id,displayName,login}}}}}}}}"}';
var topVodQuery =
    '{"query":"{games(first: 30) {edges{node{id,name,videos(first:20,types:%a%l,sort:VIEWS){edges{node{duration,viewCount,language,title,animatedPreviewURL,createdAt,id,thumbnailURLs(width:640,height:360),creator{id,displayName,login}}}}}}}}"}';
//,languages:"EN"

var gamesQuery = '{"query":"{games(first:100 %y){pageInfo{hasNextPage},edges{cursor,node{id,displayName,boxArtURL,viewersCount,channelsCount}}}}"}';

var userLiveQuery =
    '{"operationName":"FollowingLive_CurrentUser","query":"query,FollowingLive_CurrentUser{currentUser{followedLiveUsers(first:100 %y){pageInfo{hasNextPage},edges{cursor,node{stream{type,game{displayName,id},isMature,title,id,previewImageURL,viewersCount,createdAt,broadcaster{roles{isPartner},id,login,displayName,language,profileImageURL(width:300)}}}}}}}"}';

var userLiveByIdsQuery =
    '{"query":"{users(ids: %a ){stream{type,game{displayName,id},isMature,title,id,previewImageURL,viewersCount,createdAt,broadcaster{roles{isPartner},id,login,displayName,language,profileImageURL(width:300)}}}}"}';

var userVodQuery =
    '{"operationName":"FollowedVideos_CurrentUser","query":"query FollowedVideos_CurrentUser{currentUser{followedVideos(%y first:100,types:%x,sort:%t){pageInfo{hasNextPage},edges{cursor,node{game{displayName,id},duration,viewCount,language,title,animatedPreviewURL,createdAt,id,thumbnailURLs(width:640,height:360),creator{id,displayName,login}}}}}}"}';

var userChannelQuery =
    '{"operationName":"ChannelFollows","query":"query,ChannelFollows{currentUser{follows(first:100 %y){pageInfo{hasNextPage},edges{cursor,node{id,displayName,login,followers(){totalCount},profileImageURL(width:300),roles{isPartner},stream{id}}}}}}"}';

var searchCannelQuery =
    '{"query":"{searchFor(userQuery:\\"%x\\",platform:\\"web\\",target:{%y index:USER,limit:100}){users{cursor,pageInfo{hasNextPage}items{id,displayName,login,followers(){totalCount},profileImageURL(width:300),roles{isPartner},stream{id}}}}}"}';
var searchGamesQuery =
    '{"query":"{searchFor(userQuery:\\"%x\\",platform:\\"web\\",target:{%y index:GAME,limit:100}){games{cursor,pageInfo{hasNextPage}items{id,displayName,boxArtURL,viewersCount,channelsCount}}}}"}';
var searchLiveQuery =
    '{"query":"{searchFor(userQuery:\\"%x\\",platform:\\"web\\",target:{%y index:LIVE,limit:100}){liveChannels{cursor,pageInfo{hasNextPage}items{stream{type,game{displayName,id},isMature,title,id,previewImageURL,viewersCount,createdAt,broadcaster{roles{isPartner},id,login,displayName,language,profileImageURL(width:300)}}}}}}"}';
var searchVodQuery =
    '{"query":"{searchFor(userQuery:\\"%x\\",platform:\\"web\\",target:{%y index:VOD,limit:100}){videos{cursor,pageInfo{hasNextPage}items{game{displayName,id},duration,viewCount,language,title,animatedPreviewURL,createdAt,id,thumbnailURLs(width:640,height:360),creator{id,displayName,login}}}}}"}';
var liveQuery =
    '{"query":"{streams(first: 30, options:{sort:VIEWER_COUNT %l} %c) {pageInfo { hasNextPage },edges{cursor, node{ type,game{displayName,id},isMature,title,id,previewImageURL,viewersCount,createdAt,broadcaster{roles{isPartner},id,login,displayName,language,profileImageURL(width:300)} }}}}"}';
var channelVodQuery =
    '{"query":"{user(id: \\"%c\\") { videos(%y first:100,types:%x,sort:%t){pageInfo{hasNextPage},edges{cursor,node{game{id, displayName}, id,duration,viewCount,language,title,animatedPreviewURL,createdAt,id, thumbnailURLs(width: 640, height: 360),creator{id,displayName,login}}}}}}"}';
var channelClipQuery =
    '{"query":"{user(id: \\"%c\\") { clips(%y first:100,criteria:{period:%t}){pageInfo{hasNextPage},edges{cursor,node{game{id, displayName}, id, title,videoOffsetSeconds,viewCount,slug,language,durationSeconds,createdAt,video{id}, thumbnailURL(width: 480, height: 272),broadcaster{id,login,displayName}}}}}}"}';

var Base_obj;
var Base_Vod_obj;
var Base_Live_obj;
var Base_Clip_obj;
var Base_Game_obj;
var Base_Channel_obj;
var Base_History_obj;

function ScreensObj_StartAllVars() {
    ScreensObj_CreateBaseObj();
    ScreensObj_CreateBaseVodObj();
    ScreensObj_CreateBaseLiveObj();
    ScreensObj_CreateBaseClipObj();
    ScreensObj_CreateBaseGameObj();
    ScreensObj_CreateBaseChannelObj();
    ScreensObj_CreateBaseHistoryObj();
}

function ScreensObj_CreateBaseObj() {
    Base_obj = {
        posX: 0,
        posY: -1,
        currY: 0,
        row_id: 0,
        offsettopFontsize: 0,
        offsettop: 0,
        column_id: 0,
        dataEnded: false,
        idObject: {},
        loadingData: false,
        itemsCount: 0,
        MaxOffset: 0,
        offset: 0,
        enable_mature: 0,
        visiblerows: 4,
        status: false,
        FirstRunEnd: false,
        emptyContent: true,
        itemsCountCheck: false,
        isRefreshing: false,
        Headers: Main_Headers,
        data: null,
        token: null,
        data_cursor: 0,
        lastRefresh: 0,
        PreviewEnable: 0,
        DataObj: {},
        tempHtml: '',
        focusPos: '',
        IsOpen: 0,
        Lang: '',
        BannerTime: 0,
        url: PlayClip_BaseUrl,
        SetPreviewEnable: function () {
            this.PreviewEnable =
                (this.screenType === 0 && Settings_Obj_default('show_live_player')) ||
                (this.screenType === 1 && Settings_Obj_default('show_vod_player')) ||
                (this.screenType === 2 && Settings_Obj_default('show_clip_player'));
        },
        AutoRefreshId: null,
        key_fun_start: function () {
            return Screens_handleKeyDown.bind(null, this.screen);
        },
        exit_fun: function () {
            Screens_exit(this.screen);
        },
        init_fun: function (preventRefresh) {
            Screens_init(this.screen, preventRefresh);
        },
        start_fun: function () {
            Screens_StartLoad(this.screen);
        },
        loadDataSuccess: function () {
            Screens_loadDataSuccess(this.screen);
        },
        Set_Scroll: function () {
            this.ScrollDoc = Main_getElementById(this.ids[4]);
            this.tableDoc = Main_getElementById(this.table);
        },
        addrow: Screens_addrow,
        key_exit: function (goSidepanel) {
            //TODO overwrite this on if object
            Screens_RemoveAllFocus(this.screen);

            if (this.screen === Main_aGame && !goSidepanel) {
                if (Main_values.Games_return) {
                    Main_values.Main_Go = Main_SearchGames;
                    Main_values.Main_gameSelected_id = Main_values.gameSelected_IdOld;
                    Main_values.gameSelected_IdOld = null;
                } else {
                    Main_values.Main_Go = Main_values.Main_BeforeAgame;
                    Main_values.Main_BeforeAgame = Main_games;
                }

                Screens_BasicExit(Main_values.Main_Go, this.screen);
                Main_SwitchScreen();
            } else if (
                (this.screen === Main_SearchLive ||
                    this.screen === Main_SearchGames ||
                    this.screen === Main_SearchChannels ||
                    this.screen === Main_SearchVod) &&
                !goSidepanel
            ) {
                if (Main_values.Main_Go === Main_values.Main_BeforeSearch) Main_values.Main_Go = Main_Live;
                else Main_values.Main_Go = Main_values.Main_BeforeSearch;
                Main_values.Search_isSearching = false;
                Screens_BasicExit(Main_values.Main_Go, this.screen);
                Main_SwitchScreen();
            } else if ((this.screen === Main_AGameClip || this.screen === Main_AGameVod) && !goSidepanel) {
                Screens_BasicExit(Main_aGame, this.screen);
                Main_SwitchScreen();
            } else if ((this.screen === Main_ChannelClip || this.screen === Main_ChannelVod) && !goSidepanel) {
                Screens_BasicExit(Main_ChannelContent, this.screen);
                Main_SwitchScreen();
            } else Screens_OpenSidePanel(false, this.screen);
        },
        concatenate: function (responseObj) {
            //Allow a method to overwrite part of the answer
            this.concatenateAfter(responseObj);
        },
        concatenateAfter: function (responseObj) {
            if (this.data) {
                if (responseObj[this.object]) {
                    this.data.push.apply(this.data, responseObj[this.object]);
                    this.offset = this.data.length;
                }

                this.setMax(responseObj);

                if (this.LoadOneMoreTimeForced) {
                    this.LoadOneMoreTimeForced = false;
                    this.loadDataSuccess();
                    return;
                }
            } else {
                this.data = responseObj[this.object];
                if (this.data) {
                    this.offset = this.data.length;
                    this.setMax(responseObj);
                } else {
                    this.data = [];
                }

                this.loadDataSuccess();
            }

            this.loadingData = false;

            if (this.hasBackupData) {
                this.setBackupData(responseObj, this.data, this.lastRefresh, this.gameSelected_Id);
            }
        },
        setBackupData: function (responseObj, data, lastScreenRefresh, game) {
            //make sure game is always a string to avoid issues withe backup obj
            game = game + '';

            if (!this.BackupData) {
                this.BackupData = {
                    data: {},
                    lastScreenRefresh: {},
                    responseObj: {},
                    ContentLang: {},
                    Lang: {},
                    enable_mature: {},
                    offsettopFontsize: {}
                };
            }

            this.eraseBackupData(game);

            this.BackupData.data[game] = JSON.parse(JSON.stringify(data));
            this.BackupData.responseObj[game] = responseObj;
            this.BackupData.lastScreenRefresh[game] = lastScreenRefresh;
            this.BackupData.enable_mature[game] = Settings_value.enable_mature.defaultValue;

            this.BackupData.ContentLang[game] = Main_ContentLang;
            this.BackupData.Lang[game] = Settings_AppLang;
            this.BackupData.offsettopFontsize[game] = this.offsettopFontsize ? this.offsettopFontsize : Settings_Obj_default('global_font_offset');
        },
        eraseBackupData: function (game) {
            //make sure game is always a string to avoid issues withe backup obj
            game = game + '';

            if (this.BackupData) {
                this.BackupData.data[game] = null;
                this.BackupData.ContentLang[game] = null;
                this.BackupData.Lang[game] = null;
                this.BackupData.lastScreenRefresh[game] = 0;
            }

            if (this.ScreenBackup) {
                this.ScreenBackup[game] = null;
            }
        },
        CheckBackupData: function (game) {
            if (!game) {
                return false;
            }
            //make sure game is always a string to avoid issues withe backup obj
            game = game + '';
            return (
                this.BackupData &&
                this.BackupData.data[game] &&
                this.BackupData.data[game].length &&
                Main_A_equals_B(this.BackupData.ContentLang[game], Main_ContentLang) &&
                Main_A_equals_B(this.BackupData.Lang[game], Settings_AppLang) &&
                this.BackupData.enable_mature[game] === Settings_value.enable_mature.defaultValue &&
                this.BackupData.offsettopFontsize[game] === Settings_Obj_default('global_font_offset') &&
                (!Settings_Obj_default('auto_refresh_screen') ||
                    new Date().getTime() < this.BackupData.lastScreenRefresh[game] + Settings_GetAutoRefreshTimeout())
            );
        },
        restoreBackup: function () {
            //make sure game is always a string to avoid issues withe backup obj

            var game = this.gameSelected_Id + '';

            this.data = JSON.parse(JSON.stringify(this.BackupData.data[game]));
            this.offset = this.data.length;
            this.setMax(this.BackupData.responseObj[game]);
            this.lastRefresh = this.BackupData.lastScreenRefresh[game];

            var hasFullBackup = this.ScreenBackup && this.ScreenBackup[game] && this.ScreenBackup[game].style;

            if (hasFullBackup) {
                this.RestoreBackupScreen(game);
                Screens_addFocus(true, this.screen);
                if (Screens_IsInUse(this.screen)) Main_HideLoadDialog();
            } else {
                this.loadDataSuccess();
            }

            this.loadingData = false;
            Screens_SetLastRefresh(this.screen);
        },
        BackupScreen: function (game) {
            //make sure game is always a string to avoid issues withe backup obj
            game = game + '';

            if (!this.ScreenBackup) {
                this.ScreenBackup = {};
            }

            this.ScreenBackup[game] = {};

            if (!this.data || !this.data.length) {
                this.ScreenBackup[game] = null;
                return;
            }

            this.ScreenBackup[game].style = this.ScrollDoc.style.transform;
            this.ScreenBackup[game].innerHTML = '';
            this.ScreenBackup[game].innerHTML = this.tableDoc.innerHTML;
            this.ScreenBackup[game].DataObj = JSON.parse(JSON.stringify(this.DataObj));
            this.ScreenBackup[game].idObject = JSON.parse(JSON.stringify(this.idObject));

            this.ScreenBackup[game].Cells = Main_Slice(this.Cells);

            this.ScreenBackup[game].cursor = this.cursor;
            this.ScreenBackup[game].offset = this.offset;
            this.ScreenBackup[game].offsettop = this.offsettop;
            this.ScreenBackup[game].emptyContent = this.emptyContent;
            this.ScreenBackup[game].itemsCount = this.itemsCount;
            this.ScreenBackup[game].posX = this.posX;
            this.ScreenBackup[game].posY = this.posY;
            this.ScreenBackup[game].row_id = this.row_id;
            this.ScreenBackup[game].currY = this.currY;
            this.ScreenBackup[game].column_id = this.column_id;
            this.ScreenBackup[game].data_cursor = this.data_cursor;
            this.ScreenBackup[game].dataEnded = this.dataEnded;
            this.ScreenBackup[game].BannerCreated = this.BannerCreated;
        },
        RestoreBackupScreen: function (game) {
            //make sure game is always a string to avoid issues withe backup obj
            game = game + '';

            this.ScrollDoc.style.transform = this.ScreenBackup[game].style;
            this.tableDoc.innerHTML = this.ScreenBackup[game].innerHTML;
            this.Cells = Main_Slice(this.ScreenBackup[game].Cells);

            //Backup of cells and the innerHTML disconnects the div in the table and on the Backup array
            var array = this.tableDoc.getElementsByClassName(this.rowClass),
                i = 0,
                len = array.length;

            for (i; i < len; i++) {
                this.Cells[array[i].id.split(this.ids[6])[1]] = array[i];
            }

            this.DataObj = JSON.parse(JSON.stringify(this.ScreenBackup[game].DataObj));
            this.idObject = JSON.parse(JSON.stringify(this.ScreenBackup[game].idObject));

            this.cursor = this.ScreenBackup[game].cursor;
            this.offset = this.ScreenBackup[game].offset;
            this.offsettop = this.ScreenBackup[game].offsettop;
            this.emptyContent = this.ScreenBackup[game].emptyContent;
            this.itemsCount = this.ScreenBackup[game].itemsCount;
            this.posX = this.ScreenBackup[game].posX;
            this.posY = this.ScreenBackup[game].posY;
            this.row_id = this.ScreenBackup[game].row_id;
            this.currY = this.ScreenBackup[game].currY;
            this.currY = this.ScreenBackup[game].currY;
            this.column_id = this.ScreenBackup[game].column_id;
            this.data_cursor = this.ScreenBackup[game].data_cursor;
            this.dataEnded = this.ScreenBackup[game].dataEnded;
            this.BannerCreated = this.ScreenBackup[game].BannerCreated;

            this.status = true;
            this.FirstRunEnd = true;
            this.TopRowCreated = true;
            this.isRefreshing = false;
            Screens_Some_Screen_Is_Refreshing = false;
            Screens_SetAutoRefresh(this.screen);
            Main_SaveValuesWithTimeout();
        },
        screen_view: function () {
            if (this.ScreenName) Main_EventScreen(this.ScreenName);
        },
        OpenVodStart: function () {
            Main_OpenVodStart(Screens_GetObj(this.screen), this.posY + '_' + this.posX, this.ids, this.key_fun, this.ScreenName);
        },
        OpenClip: function () {
            Main_OpenClip(Screens_GetObj(this.screen), this.posY + '_' + this.posX, this.ids, this.key_fun, this.ScreenName);
        },
        OpenLiveStream: function (checkHistory) {
            Main_OpenLiveStream(Screens_GetObj(this.screen), this.posY + '_' + this.posX, this.ids, this.key_fun, checkHistory, this.ScreenName);
        },
        hasBanner: function () {
            return this.showBanner && Settings_Obj_default('show_banner');
        },
        addBanner: function () {
            return null;
        },
        emptyBanner: function (forceAdd) {
            var refreshProblemString = this.CheckContentLang ? STR_REFRESH_PROBLEM_ENTER_LANG : STR_REFRESH_PROBLEM_ENTER;
            var bannerString = this.enable_mature ? refreshProblemString : STR_MATURE_DISABLED;
            ScreensObj_addBanner(
                {
                    image: 'https://idarkalex.github.io/SmartTwitchTV/apk/app/src/main/res/mipmap-nodpi/ic_splash.png',
                    text: this.emptyContent_STR ? this.emptyContent_STR() : bannerString,
                    empty: true
                },
                this.screen,
                forceAdd
            );
        },
        addEmptyContentBanner: function (showWarning) {
            if (this.hasBanner()) {
                this.addBanner();

                if (showWarning) {
                    Main_showWarningDialog(STR_REFRESH_PROBLEM, 0, true);
                }
            } else {
                this.emptyBanner();
            }

            this.itemsCount = 1;
            this.emptyContent = false;
        },
        is_a_Banner: function () {
            var obj_id = this.posY + '_' + this.posX;

            if (this.posY > -1 && this.DataObj[obj_id].image) {
                this.banner_click(obj_id);

                return true;
            }

            return false;
        },
        banner_click: function (obj_id) {
            if (this.DataObj[obj_id] && this.DataObj[obj_id].event_name) {
                Main_EventBanner(this.DataObj[obj_id].event_name + '_click', this.ScreenName, this.DataObj[obj_id].image);
            }

            if (this.DataObj[obj_id] && this.DataObj[obj_id].url) {
                UserLiveFeed_OpenBannerUrl(this.DataObj[obj_id]);
            } else {
                Main_ReloadScreen();
            }
        }
    };
}

function ScreensObj_CreateBaseVodObj() {
    Base_Vod_obj = {
        ItemsLimit: Main_ItemsLimitVideo,
        ColumnsCount: Main_ColumnsCountVideo,
        ItemsReloadLimit: Main_ItemsReloadLimitVideo,
        thumbclass: 'stream_thumbnail_live_holder',
        rowClass: 'animate_height_transition',
        visiblerows: 2, // theme-a rows are 40% tall (image + meta below): 2 fit on screen
        histPosXName: 'HistoryVod_histPosX',
        screenType: 1,
        addFocus: function (forceScroll, key) {
            this.AnimateThumb(this);
            Screens_addFocusVideo(forceScroll, key);
        },
        setTODialog: function (skipShowDelete) {
            if (!skipShowDelete) {
                Main_AddClass('dialog_thumb_opt_setting_-1', 'hideimp');
            }
            Main_textContent(Screens_ThumbFollowHistory, STR_HISTORY_VOD_DIS);
        },
        setMax: function (tempObj) {
            if (this.useHelix) {
                this.cursor = tempObj.pagination.cursor;

                if (!this.cursor || this.cursor === '') this.dataEnded = true;
            } else {
                if (tempObj[this.object].length < Main_ItemsLimitMax - 5) this.dataEnded = true;
            }
        },
        img_404: IMG_404_VOD,
        HasSwitches: true,
        period: ['day', 'week', 'month', 'all'],
        AnimateThumbId: null,
        HasAnimateThumb: true,
        Vod_newImg: new Image(),
        AnimateThumb: ScreensObj_AnimateThumbId,
        addCell: function (cell) {
            var channelId = this.isQuery && cell.creator ? cell.creator.id : cell.user_id;

            //skip check if game is blocked as we are on the blocked game section
            var skipBlockedCheck = this.screen === Main_AGameVod && AddUser_IsUserSet() && Screens_getGameIsBlocked(this.gameSelected_Id);

            var isNotBlocked = Screens_isNotBlocked(
                skipBlockedCheck ? null : channelId,
                this.screen !== Main_AGameVod ? cell.game_id : null, //skip game check if on game screen
                this.screen === Main_ChannelVod //skip all check if on channel screen
            );

            if (!this.idObject[cell.id] && isNotBlocked) {
                this.itemsCount++;
                this.idObject[cell.id] = 1;

                this.tempHtml.push(
                    Screens_createCellVod(
                        this.row_id + '_' + this.column_id,
                        this.ids,
                        ScreensObj_VodCellArray(cell, this.isQuery, this.gameSelected_Id, this.gameSelected_name),
                        this.screen
                    )
                );

                this.column_id++;
            } else {
                this.skippedCellLoadMore = true;
            }
        }
    };
}

function ScreensObj_CreateBaseLiveObj() {
    Base_Live_obj = {
        ItemsReloadLimit: Main_ItemsReloadLimitVideo,
        ItemsLimit: Main_ItemsLimitVideo,
        ColumnsCount: Main_ColumnsCountVideo,
        rowClass: 'animate_height_transition',
        thumbclass: 'stream_thumbnail_live_holder',
        visiblerows: 2, // theme-a rows are 40% tall (image + meta below): 2 fit on screen
        histPosXName: 'HistoryLive_histPosX',
        screenType: 0,
        img_404: IMG_404_VIDEO,
        setMax: function (tempObj) {
            if (this.useHelix) {
                this.cursor = tempObj.pagination.cursor;

                if (!this.cursor || this.cursor === '') {
                    this.dataEnded = true;
                }
            } else if (!this.skipSetMax) {
                this.MaxOffset = tempObj._total;

                if (!tempObj[this.object]) {
                    this.dataEnded = true;
                } else if (typeof this.MaxOffset === 'undefined') {
                    if (tempObj[this.object].length < 90) this.dataEnded = true;
                } else {
                    if (this.data.length >= this.MaxOffset) this.dataEnded = true;
                }
            }
        },
        setTODialog: function (skipShowDelete) {
            if (!skipShowDelete) {
                Main_AddClass('dialog_thumb_opt_setting_-1', 'hideimp');
            }
            Main_textContent(Screens_ThumbFollowHistory, STR_HISTORY_LIVE_DIS);
        },
        check_offset: function () {
            if (this.offset >= 900 || (typeof this.MaxOffset !== 'undefined' && this.offset && this.offset + Main_ItemsLimitMax > this.MaxOffset))
                this.dataEnded = true;
        },
        addCell: function (cell) {
            if (this.isQuery) {
                this.addCellQuery(cell);
            } else {
                this.addCellTemp(cell);
            }
        },
        addCellTemp: function (cell) {
            var id_cell = this.useHelix ? cell.user_id : cell.channel._id;

            //skip check if game is blocked as we are on the blocked game section
            var skipBlockedCheck = this.screen === Main_aGame && AddUser_IsUserSet() && Screens_getGameIsBlocked(this.gameSelected_Id);

            var isNotBlocked = Screens_isNotBlocked(
                skipBlockedCheck ? null : cell.user_id,
                this.screen === Main_aGame ? null : cell.game_id, //skip game check if on game screen
                this.IsUser
            );

            if (!this.idObject[id_cell] && ScreensObj_CheckIsMature(cell) && isNotBlocked) {
                this.itemsCount++;
                this.idObject[id_cell] = 1;

                this.tempHtml.push(Screens_createCellLive(this.row_id + '_' + this.column_id, this.ids, ScreensObj_LiveCellArray(cell), this.screen));

                this.column_id++;
            } else {
                this.skippedCellLoadMore = true;
            }
        },
        addCellQuery: function (cell) {
            if (!cell || !cell.stream) {
                return;
            }

            var id_cell = cell.stream.broadcaster ? cell.stream.broadcaster.id : null;
            var id = cell.stream.id;
            var isNotBlocked = Screens_isNotBlocked(id_cell, cell.stream.game ? cell.stream.game.id : null, this.IsUser);

            if (!this.idObject[id] && isNotBlocked) {
                this.itemsCount++;
                this.idObject[id] = 1;

                this.tempHtml.push(
                    Screens_createCellLive(this.row_id + '_' + this.column_id, this.ids, ScreensObj_LiveQueryCellArray(cell), this.screen)
                );

                this.column_id++;
            } else {
                this.skippedCellLoadMore = true;
            }
        },
        key_play: function () {
            if (this.is_a_Banner()) {
                return;
            }

            if (this.itemsCount) {
                Main_RemoveClass(this.ids[1] + this.posY + '_' + this.posX, 'opacity_zero');
                this.OpenLiveStream(false);
            }
        },
        refreshThumb: function () {
            var id = this.posY + '_' + this.posX;

            if (!Screens_ObjNotNull(this.screen) || this.DataObj[id].image) {
                return;
            }
            var url = this.DataObj[id][0].replace('{width}x{height}', Main_VideoSize) + Main_randomImg;
            var div = Main_getElementById(this.ids[1] + id);

            if (div) {
                Play_seek_previews_img.onload = function () {
                    div.src = url;
                };

                Play_seek_previews_img.src = url;
            }
        },
        addFocus: function (forceScroll, key) {
            this.refreshThumb(this);
            Screens_addFocusVideo(forceScroll, key);
        }
    };
}

function ScreensObj_CreateBaseClipObj() {
    Base_Clip_obj = {
        HeadersArray: Main_Bearer_Headers,
        ItemsLimit: Main_ItemsLimitVideo,
        TopRowCreated: false,
        ItemsReloadLimit: Main_ItemsReloadLimitVideo,
        ColumnsCount: Main_ColumnsCountVideo,
        addFocus: Screens_addFocusVideo,
        rowClass: 'animate_height_transition',
        thumbclass: 'stream_thumbnail_live_holder',
        visiblerows: 2, // theme-a rows are 40% tall (image + meta below): 2 fit on screen
        histPosXName: 'HistoryClip_histPosX',
        screenType: 2,
        cursor: null,
        OldUserName: '',
        object: 'data',
        period: ['day', 'week', 'month', 'all'],
        img_404: IMG_404_VOD,
        setTODialog: function (skipShowDelete) {
            if (!skipShowDelete) {
                Main_AddClass('dialog_thumb_opt_setting_-1', 'hideimp');
            }
            Main_textContent(Screens_ThumbFollowHistory, STR_HISTORY_CLIP_DIS);
        },
        HasSwitches: true,
        SwitchesIcons: ['history', 'play-1'],
        addSwitches: function () {
            ScreensObj_addSwitches([STR_SPACE_HTML + STR_SPACE_HTML + STR_SWITCH_CLIP, STR_SPACE_HTML + STR_SPACE_HTML + STR_PLAY_ALL], this.screen);
        },
        setMax: function (tempObj) {
            if (this.useHelix) {
                this.cursor = tempObj.pagination.cursor;
                if (!this.cursor) this.dataEnded = true;
            }
        },
        key_play: function () {
            if (this.is_a_Banner()) {
                return;
            }

            if (this.posY === -1) {
                if (!this.loadingData) {
                    if (!this.posX) {
                        Screens_PeriodStart(this.screen);
                        return;
                    } else if (!this.DataObj['0_0'].image) {
                        PlayClip_All = true;
                        Screens_removeFocusFollow(this.screen);
                        this.posX = 0;
                        this.posY = 0;
                    } else {
                        return;
                    }
                } else return;
            }

            this.OpenClip();
            ScreensObj_gameCheckAndBackup(this.screen);
        },
        Cells: [],
        addCell: function (cell) {
            var idValue = this.useHelix || this.isQuery ? cell.id : cell.tracking_id;
            var channelId = this.isQuery && cell.broadcaster ? cell.broadcaster.id : cell.broadcaster_id;

            //skip check if game is blocked as we are on the blocked game section
            var skipBlockedCheck = this.screen === Main_AGameClip && AddUser_IsUserSet() && Screens_getGameIsBlocked(this.gameSelected_Id);

            var isNotBlocked = Screens_isNotBlocked(
                skipBlockedCheck ? null : channelId,
                this.screen !== Main_AGameClip ? cell.game_id : null, //skip game check if on game screen
                this.IsUser || this.screen === Main_ChannelClip //skip all check if on channel screen
            );

            if (!this.idObject[idValue] && isNotBlocked) {
                this.itemsCount++;
                this.idObject[idValue] = 1;

                this.tempHtml.push(
                    Screens_createCellClip(
                        this.row_id + '_' + this.column_id,
                        this.ids,
                        ScreensObj_ClipCellArray(cell, this.isQuery, this.gameSelected_name),
                        this.screen
                    )
                );

                this.column_id++;
            } else {
                this.skippedCellLoadMore = true;
            }
        }
    };
}

function ScreensObj_CreateBaseGameObj() {
    Base_Game_obj = {
        HeadersArray: Main_base_array_header,
        thumbclass: 'stream_thumbnail_game_holder',
        ItemsReloadLimit: Main_ItemsReloadLimitGame,
        ItemsLimit: Main_ItemsLimitGame,
        rowClass: 'animate_height_transition_games',
        ColumnsCount: Main_ColumnsCountGame,
        visiblerows: 3,
        addFocus: Screens_addFocusVideo,
        img_404: IMG_404_GAME,
        screenType: 3,
        key_play: function () {
            if (this.is_a_Banner()) return;

            Main_removeFocus(this.posY + '_' + this.posX, this.ids);

            var data = Screens_GetObj(this.screen);

            Main_values.Main_gameSelected_id = data[3];
            Main_values.Main_gameSelected = data[1];

            Main_removeEventListener('keydown', this.key_fun);
            Main_values.Main_BeforeAgame = this.screen;
            Main_values.Main_Go = Main_aGame;
            Main_values.Main_BeforeAgameisSet = true;

            Main_addFocusVideoOffset = 0;
            Main_removeEventListener('keydown', this.key_fun);
            Main_HideElementWithEle(this.ScrollDoc);

            ScreenObj[Main_values.Main_Go].BeforeAgame = Main_values.Main_BeforeAgame;

            Main_SwitchScreen();
        },
        setMax: function (tempObj) {
            if (this.useHelix) {
                this.cursor = tempObj.pagination.cursor;
                if (!this.cursor || this.cursor === '') this.dataEnded = true;
            } else {
                this.MaxOffset = tempObj._total;
                if (this.data.length >= this.MaxOffset) this.dataEnded = true;
            }
        },
        addCell: function (cell) {
            var hasLive = this.isLive || this.screen === Main_games;
            var game = this.hasGameProp && !this.isQuery ? cell.game : cell;

            var id_cell = this.useHelix || this.isQuery ? game.id : game._id;
            var isNotBlocked = Screens_isNotBlocked(null, id_cell, this.IsUser);

            if (!this.idObject[id_cell] && isNotBlocked) {
                this.itemsCount++;
                this.idObject[id_cell] = 1;

                if (this.useHelix) {
                    this.tempHtml.push(
                        Screens_createCellGame(
                            this.row_id + '_' + this.column_id,
                            this.ids,
                            [
                                game.box_art_url ? game.box_art_url.replace(this.isSearch ? '52x72' : '{width}x{height}', Main_GameSize) : '', //0
                                game.name, //1
                                '', //2
                                id_cell //3
                            ],
                            this.screen
                        )
                    );
                } else if (this.isQuery) {
                    if (!game) {
                        return;
                    }
                    this.tempHtml.push(
                        Screens_createCellGame(
                            this.row_id + '_' + this.column_id,
                            this.ids,
                            [
                                game.boxArtURL ? game.boxArtURL.replace('{width}x{height}', Main_GameSize) : '', //0
                                game.displayName, //1
                                (cell.viewersCount ? Main_formatNumber(cell.viewersCount) : 0) +
                                    STR_SPACE_HTML +
                                    Main_GetViewerStrings(cell.viewersCount ? cell.viewersCount : 0), //2
                                id_cell //3
                            ],
                            this.screen
                        )
                    );
                } else {
                    this.tempHtml.push(
                        Screens_createCellGame(
                            this.row_id + '_' + this.column_id,
                            this.ids,
                            [
                                game.box && game.box.template ? game.box.template.replace('{width}x{height}', Main_GameSize) : '', //0
                                game.name, //1
                                hasLive
                                    ? Main_formatNumber(cell.viewers) +
                                      STR_SPACE_HTML +
                                      Main_GetViewerStrings(cell.viewers)
                                    : '', //2
                                game._id //3
                            ],
                            this.screen
                        )
                    );
                }

                this.column_id++;
            } else {
                this.skippedCellLoadMore = true;
            }
        }
    };
}

function ScreensObj_CreateBaseChannelObj() {
    Base_Channel_obj = {
        ItemsLimit: Main_ItemsLimitChannel,
        ColumnsCount: Main_ColumnsCountChannel,
        addFocus: Screens_addFocusChannel,
        ItemsReloadLimit: Main_ItemsReloadLimitChannel,
        thumbclass: 'stream_thumbnail_channel_holder',
        rowClass: 'animate_height_transition_channel',
        screenType: 4,
        img_404: IMG_404_LOGO,
        setMax: function (tempObj) {
            if (this.useHelix) {
                this.cursor = tempObj.pagination.cursor;
                if (!this.cursor || this.cursor === '') this.dataEnded = true;
            } else if (!this.isQuery) {
                this.MaxOffset = tempObj._total;
                if (this.data.length >= this.MaxOffset || typeof this.MaxOffset === 'undefined') this.dataEnded = true;
            }
        },
        addCellTemp: function (cell) {
            var isNotBlocked = Screens_isNotBlocked(cell.id, null, this.IsUser);

            if (!this.idObject[cell.id] && isNotBlocked) {
                this.itemsCount++;
                this.idObject[cell.id] = 1;

                this.tempHtml.push(
                    Screens_createCellChannel(
                        this.row_id + '_' + this.column_id,
                        this.ids,
                        ScreensObj_ChannelCellArray(cell, this.isQuery),
                        this.screen
                    )
                );

                this.column_id++;
            } else {
                this.skippedCellLoadMore = true;
            }
        },
        base_key_play: function (go_screen, IsFollowing) {
            if (this.is_a_Banner()) return;

            if (Main_ThumbOpenIsNull(this.posY + '_' + this.posX, this.ids[0])) return;

            var data = Screens_GetObj(this.screen);

            Main_values.Main_selectedChannel_id = data[1];
            Main_values.Main_selectedChannelDisplayname = data[3];
            Main_values.Main_selectedChannelLogo = data[2];
            Main_values.Main_selectedChannel = data[0];

            Main_removeEventListener('keydown', this.key_fun);
            Main_values.Main_BeforeChannel = go_screen;
            Main_values.Main_Go = Main_ChannelContent;
            Main_values.Main_BeforeChannelisSet = true;
            ChannelContent_UserChannels = IsFollowing;
            Screens_exit(this.screen);
            Main_SwitchScreen();
        }
    };
}

function ScreensObj_CreateBaseHistoryObj() {
    Base_History_obj = {
        ItemsReloadLimit: Main_ItemsReloadLimitVideo,
        ItemsLimit: Main_ItemsLimitVideo,
        ColumnsCount: Main_ColumnsCountVideo,
        addFocus: Screens_addFocusVideo,
        rowClass: 'animate_height_transition',
        thumbclass: 'stream_thumbnail_live_holder',
        visiblerows: 2, // theme-a rows are 40% tall (image + meta below): 2 fit on screen
        isHistory: true,
        streamerID: {},
        HasSwitches: true,
        key_pgDown: Main_Blocked,
        key_pgUp: Main_UserChannels,
        histPosY: 0,
        emptyContent_STR: function () {
            return STR_HISTORY_EMPTY_CONTENT;
        },
        histPosXTemp: [0, 0, 0, 0],
        sorting: [],
        sortingValues: [
            ['date', 0],
            ['date', 1],
            ['name', 1],
            ['name', 0],
            ['game', 1],
            ['game', 0],
            ['views', 0],
            ['views', 1],
            ['created_at', 0],
            ['created_at', 1]
        ],
        sortingPos: 0,
        Upsorting: function () {
            this.sorting = [
                STR_NEWEST,
                STR_OLDEST,
                STR_NAME_A_Z,
                STR_NAME_Z_A,
                STR_GAME_A_Z,
                STR_GAME_Z_A,
                STR_VIWES_MOST,
                STR_VIWES_LOWEST,
                STR_CREATED_NEWEST,
                STR_CREATED_OLDEST
            ];
        },
        histEna: [],
        histEnaPos: 0,
        histClean: [],
        histCleanPos: 0,
        UpEna: function () {
            this.histEna = [STR_YES, STR_NO];

            this.histClean = [STR_YES, STR_NO];
        },
        histArrays: [],
        UpArrays: function () {
            this.histArrays = [this.sorting, this.histEna, [STR_PRESS_ENTER_D], this.histClean];
        },
        set_url: noop_fun,
        history_concatenate: function () {
            this.streamerID = {};
            this.data = AddUser_UserIsSet() ? JSON.parse(JSON.stringify(Main_values_History_data[AddUser_UsernameArray[0].id][this.Type])) : [];

            Main_History_Sort(this.data, this.sortingValues[this.histPosX[0]][0], this.sortingValues[this.histPosX[0]][1]);
            this.dataEnded = true;
            this.loadDataSuccess();
            this.loadingData = false;
        },
        history_exit: function () {
            if (this.status) {
                Screens_removeFocusFollow(this.screen);
                this.posY = 0;
                this.posX = 0;
                Main_AddClass(this.ids[0] + '0_' + this.posX, Main_classThumb);
            }
            Main_removeEventListener('keydown', this.key_fun);
            Main_HideElementWithEle(this.ScrollDoc);
        },
        sethistMainDialog: function () {
            this.Upsorting();
            this.UpEna();
            this.UpArrays();

            Screens_histSetArrow(this.screen);

            Main_textContent('dialog_hist_val_1', this.histArrays[1][this.histPosX[1]]);

            //History dialog pos 4 was added after, push in case was saved before the change
            if (this.histPosX.length < 4) this.histPosX.push(0);

            Main_textContent('dialog_hist_val_3', this.histArrays[3][this.histPosX[3]]);

            Main_SetStyleById('dialog_hist_left_1', 'opacity', '0');
            Main_SetStyleById('dialog_hist_right_1', 'opacity', '0');
            this.histPosXTemp = Main_Slice(this.histPosX);
        }
    };
}

var ScreensObj_getVodAnimatedUrlPost = '{"query":"{video(id:\\"%x\\"){animatedPreviewURL}}"}';

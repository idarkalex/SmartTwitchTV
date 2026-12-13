/*
 * SmartTwitchTV - History screens, blocked list and top labels
 * Split from ScreensObj.js (behaviour unchanged, functions stay global).
 */

function ScreensObj_HistoryLive() {
    var key = Main_HistoryLive;

    ScreenObj[key] = Screens_assign(
        {
            Type: 'live',
            ids: Screens_ScreenIds('HistoryLive', key),
            ScreenName: 'HistoryLive',
            table: 'stream_table_historylive',
            screen: key,
            img_404: IMG_404_VIDEO,
            histPosXName: 'HistoryLive_histPosX',
            screenType: 0,
            histPosX: Main_getItemJson('HistoryLive_histPosX', [0, 0, 0, 0]),
            sethistDialog: function () {
                Main_textContent('dialog_hist_setting_name_1', STR_HISTORY_LIVE_DIS);
                Main_innerHTML('dialog_hist_text', STR_LIVE + STR_SPACE_HTML + STR_HISTORY + STR_SPACE_HTML + STR_SETTINGS);
                this.sethistMainDialog();
            },
            setTODialog: function (skipShowDelete) {
                if (!skipShowDelete) {
                    Main_RemoveClass('dialog_thumb_opt_setting_-1', 'hideimp');
                }
                if (ScreenObj[key].posY > -1 && Main_A_includes_B(Main_getElementById(this.ids[1] + this.posY + '_' + this.posX).src, 's3_vods')) {
                    Main_textContent(Screens_ThumbFollowHistory, STR_HISTORY_VOD_DIS);
                } else {
                    Main_textContent(Screens_ThumbFollowHistory, STR_HISTORY_LIVE_DIS);
                }
            },
            label_init: function () {
                Main_values.HistoryPos = 0;
                ScreensObj_TopLableUserInit(this.screen);
                ScreensObj_SetTopLable(
                    STR_USER,
                    STR_HISTORY + STR_SPACE_HTML + STR_LIVE + STR_SPACE_HTML + '(' + this.sorting[this.histPosX[0]] + ')'
                );
            },
            history_Type: function () {
                return STR_LIVE;
            },
            addCell: function (cell) {
                //cell.data[14] check here to a bug that introduce emtpy values todo maybe can be removed ins some months
                if (!this.idObject[cell.data[7]] && cell.data[14] && cell.data[14] !== '') {
                    this.itemsCount++;
                    this.idObject[cell.data[7]] = 1;

                    this.tempHtml.push(
                        Screens_createCellLive(
                            this.row_id + '_' + this.column_id,
                            this.ids,
                            cell.data,
                            this.screen,
                            cell.date,
                            cell.vodimg,
                            (this.streamerID[cell.data[14]] && cell.vodid) || cell.forceVod
                        )
                    );

                    //If there is alredy one stream shoing all the rest is a VOD
                    this.streamerID[cell.data[14]] = 1;
                    this.column_id++;
                }
            },
            SwitchesIcons: ['movie-play', 'movie', 'settings'],
            addSwitches: function () {
                ScreensObj_addSwitches(
                    [
                        STR_SPACE_HTML + STR_SPACE_HTML + STR_HISTORY + STR_SPACE_HTML + STR_VIDEOS,
                        STR_SPACE_HTML + STR_SPACE_HTML + STR_HISTORY + STR_SPACE_HTML + STR_CLIPS,
                        STR_SPACE_HTML + STR_SPACE_HTML + STR_HISTORY + STR_SPACE_HTML + STR_LIVE + STR_SPACE_HTML + STR_SETTINGS
                    ],
                    this.screen
                );
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_History_obj);
    ScreenObj[key].Upsorting();
    ScreenObj[key].Set_Scroll();
    ScreenObj[key].key_play = function (click) {
        if (this.is_a_Banner()) return;

        if (this.posY === -1) {
            if (this.posX === 0) {
                Main_values.Main_Go = Main_HistoryVod;
                this.history_exit();
                Main_SwitchScreen();
            } else if (this.posX === 1) {
                Main_values.Main_Go = Main_HistoryClip;
                this.history_exit();
                Main_SwitchScreen();
            } else Screens_histStart(this.screen, click);
        } else {
            if (this.itemsCount) {
                Main_RemoveClass(this.ids[1] + this.posY + '_' + this.posX, 'opacity_zero');
                this.OpenLiveStream(true);
            }
        }
    };
}

function ScreensObj_HistoryVod() {
    var key = Main_HistoryVod;

    ScreenObj[key] = Screens_assign(
        {
            Type: 'vod',
            ids: Screens_ScreenIds('HistoryVod', key),
            ScreenName: 'HistoryVod',
            table: 'stream_table_historyvod',
            screen: key,
            screenType: 1,
            img_404: IMG_404_VOD,
            Vod_newImg: new Image(),
            HasAnimateThumb: true,
            AnimateThumb: ScreensObj_AnimateThumbId,
            histPosXName: 'HistoryVod_histPosX',
            histPosX: Main_getItemJson('HistoryVod_histPosX', [0, 0, 0, 0]),
            sethistDialog: function () {
                Main_textContent('dialog_hist_setting_name_1', STR_HISTORY_VOD_DIS);
                Main_innerHTML('dialog_hist_text', STR_VIDEOS + STR_SPACE_HTML + STR_HISTORY + STR_SPACE_HTML + STR_SETTINGS);
                this.sethistMainDialog();
            },
            setTODialog: function (skipShowDelete) {
                if (!skipShowDelete) {
                    Main_RemoveClass('dialog_thumb_opt_setting_-1', 'hideimp');
                }
                Main_textContent(Screens_ThumbFollowHistory, STR_HISTORY_VOD_DIS);
            },
            history_Type: function () {
                return STR_VIDEOS;
            },
            label_init: function () {
                Main_values.HistoryPos = 1;
                ScreensObj_TopLableUserInit(this.screen);

                ScreensObj_SetTopLable(
                    STR_USER,
                    STR_HISTORY + STR_SPACE_HTML + STR_VIDEOS + STR_SPACE_HTML + '(' + this.sorting[this.histPosX[0]] + ')'
                );
            },
            key_play: function (click) {
                if (this.is_a_Banner()) return;

                if (this.posY === -1) {
                    if (this.posX === 0) {
                        Main_values.Main_Go = Main_HistoryLive;
                        this.history_exit();
                        Main_SwitchScreen();
                    } else if (this.posX === 1) {
                        Main_values.Main_Go = Main_HistoryClip;
                        this.history_exit();
                        Main_SwitchScreen();
                    } else Screens_histStart(this.screen, click);
                } else this.OpenVodStart();
            },
            addCell: function (cell) {
                if (!this.idObject[cell.data[7]]) {
                    this.itemsCount++;
                    this.idObject[cell.data[7]] = 1;

                    this.tempHtml.push(
                        Screens_createCellVod(this.row_id + '_' + this.column_id, this.ids, cell.data, this.screen, cell.date, cell.watched)
                    );

                    this.column_id++;
                }
            },
            SwitchesIcons: ['play', 'movie', 'settings'],
            addSwitches: function () {
                ScreensObj_addSwitches(
                    [
                        STR_SPACE_HTML + STR_SPACE_HTML + STR_HISTORY + STR_SPACE_HTML + STR_LIVE,
                        STR_SPACE_HTML + STR_SPACE_HTML + STR_HISTORY + STR_SPACE_HTML + STR_CLIPS,
                        STR_SPACE_HTML + STR_SPACE_HTML + STR_HISTORY + STR_SPACE_HTML + STR_VIDEOS + STR_SPACE_HTML + STR_SETTINGS
                    ],
                    this.screen
                );
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_History_obj);

    ScreenObj[key].addFocus = function (forceScroll, key) {
        this.AnimateThumb(this);
        Screens_addFocusVideo(forceScroll, key);
    };
    ScreenObj[key].Upsorting();
    ScreenObj[key].Set_Scroll();
}

function ScreensObj_HistoryClip() {
    var key = Main_HistoryClip;

    ScreenObj[key] = Screens_assign(
        {
            Type: 'clip',
            ids: Screens_ScreenIds('HistoryClip', key),
            ScreenName: 'HistoryClip',
            table: 'stream_table_historyclip',
            screen: key,
            img_404: IMG_404_VOD,
            screenType: 2,
            histPosXName: 'HistoryClip_histPosX',
            histPosX: Main_getItemJson('HistoryClip_histPosX', [0, 0, 0, 0]),
            sethistDialog: function () {
                Main_textContent('dialog_hist_setting_name_1', STR_HISTORY_CLIP_DIS);
                Main_innerHTML('dialog_hist_text', STR_CLIPS + STR_SPACE_HTML + STR_HISTORY + STR_SPACE_HTML + STR_SETTINGS);
                this.sethistMainDialog();
            },
            setTODialog: function (skipShowDelete) {
                if (!skipShowDelete) {
                    Main_RemoveClass('dialog_thumb_opt_setting_-1', 'hideimp');
                }
                Main_textContent(Screens_ThumbFollowHistory, STR_HISTORY_CLIP_DIS);
            },
            history_Type: function () {
                return STR_CLIPS;
            },
            label_init: function () {
                Main_values.HistoryPos = 2;
                ScreensObj_TopLableUserInit(this.screen);

                ScreensObj_SetTopLable(
                    STR_USER,
                    STR_HISTORY + STR_SPACE_HTML + STR_CLIPS + STR_SPACE_HTML + '(' + this.sorting[this.histPosX[0]] + ')'
                );
            },
            key_play: function (click) {
                if (this.is_a_Banner()) return;

                if (this.posY === -1) {
                    if (this.posX === 0) {
                        Main_values.Main_Go = Main_HistoryLive;
                        this.history_exit();
                        Main_SwitchScreen();
                    } else if (this.posX === 1) {
                        Main_values.Main_Go = Main_HistoryVod;
                        this.history_exit();
                        Main_SwitchScreen();
                    } else Screens_histStart(this.screen, click);
                } else {
                    this.OpenClip();
                }
            },
            addCell: function (cell) {
                if (!this.idObject[cell.data[7]]) {
                    this.itemsCount++;
                    this.idObject[cell.data[7]] = 1;

                    this.tempHtml.push(
                        Screens_createCellClip(this.row_id + '_' + this.column_id, this.ids, cell.data, this.screen, cell.date, cell.watched)
                    );

                    this.column_id++;
                }
            },
            SwitchesIcons: ['play', 'movie-play', 'settings'],
            addSwitches: function () {
                ScreensObj_addSwitches(
                    [
                        STR_SPACE_HTML + STR_SPACE_HTML + STR_HISTORY + STR_SPACE_HTML + STR_LIVE,
                        STR_SPACE_HTML + STR_SPACE_HTML + STR_HISTORY + STR_SPACE_HTML + STR_VIDEOS,
                        STR_SPACE_HTML + STR_SPACE_HTML + STR_HISTORY + STR_SPACE_HTML + STR_CLIPS + STR_SPACE_HTML + STR_SETTINGS
                    ],
                    this.screen
                );
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_History_obj);
    ScreenObj[key].Upsorting();
    ScreenObj[key].Set_Scroll();
}

function ScreensObj_Blocked() {
    var key = Main_Blocked;

    ScreenObj[key] = Screens_assign(
        {
            isBlocked: true,
            ids: Screens_ScreenIds('blocked', key),
            ScreenName: 'blocked',
            table: 'stream_table_blocked',
            screen: key,
            isGame: true,
            set_url: noop_fun,
            img_404: IMG_404_GAME, //IMG_404_GAME game IMG_404_LOGO channel
            screenType: 3, //4 channel 3 game
            ItemsReloadLimit: Main_ItemsReloadLimitGame, // Main_ItemsReloadLimitGame or Main_ItemsReloadLimitChannel
            ItemsLimit: Main_ItemsLimitGame, //Main_ItemsLimitGame or Main_ItemsLimitChannel
            ColumnsCount: Main_ColumnsCountGame, //Main_ColumnsCountGame or Main_ColumnsCountChannel
            addFocus: Screens_addFocusVideo, //Screens_addFocusVideo or Screens_addFocusChannel
            rowClass: 'animate_height_transition_blocked_games', // animate_height_transition_blocked_games or animate_height_transition_blocked_channel
            thumbclass: 'stream_thumbnail_blocked_game_holder', //stream_thumbnail_blocked_game_holder or stream_thumbnail_blocked_channel_holder
            visiblerows: 3, // 3 or 5
            HasSwitches: true,
            key_pgDown: Main_UserLive,
            key_pgUp: Main_HistoryLive,
            sortByDate: Main_values.BlockSort,
            label_init: function () {
                ScreensObj_CheckUser(this.screen);
                ScreensObj_TopLableUserInit(this.screen);
                var mainTitle = 'Blocked',
                    extraInfoType = this.isGame ? STR_GAMES : STR_CHANNELS,
                    extraInfoSort = this.sortByDate ? STR_BLOCK_SORT_DATE : STR_BLOCK_SORT_NAME,
                    extraInfo = extraInfoType + STR_SPACE_HTML + extraInfoSort;

                ScreensObj_SetTopLable(mainTitle, extraInfo);
            },
            addCell: function (cell) {
                var createFun = this.isGame ? Screens_createCellGame : Screens_createCellChannel;
                var id = cell.data[this.isGame ? 3 : 1];

                if (!this.idObject[id]) {
                    this.itemsCount++;
                    this.idObject[id] = 1;

                    this.tempHtml.push(createFun(this.row_id + '_' + this.column_id, this.ids, cell.data, this.screen));
                    this.column_id++;
                }
            },
            SwitchesIcons: ['filmstrip', 'settings'],
            addSwitches: function () {
                this.SwitchesIcons[0] = this.isGame ? 'filmstrip' : 'gamepad';
                var screen = STR_USER_MAKE_ONE + STR_SPACE_HTML + (this.isGame ? STR_CHANNELS : STR_GAMES),
                    sorting = STR_USER_MAKE_ONE + STR_SPACE_HTML + (this.sortByDate ? STR_BLOCK_SORT_NAME : STR_BLOCK_SORT_DATE);

                ScreensObj_addSwitches([STR_SPACE_HTML + screen, STR_SPACE_HTML + sorting], this.screen, '0.4em');
            },
            blockedSort: function () {
                if (this.sortByDate) {
                    //date
                    this.data.sort(function (a, b) {
                        return b.date - a.date;
                    });
                } else {
                    //a-z
                    var position = this.isGame ? 1 : 0;

                    this.data.sort(function (a, b) {
                        return a.data[position] < b.data[position] ? -1 : a.data[position] > b.data[position] ? 1 : 0;
                    });
                }
            },
            blocked_concatenate: function () {
                var type = this.isGame ? 'game' : 'channel';
                this.data =
                    AddUser_UserIsSet() &&
                    Main_values_History_data[AddUser_UsernameArray[0].id].blocked &&
                    Main_values_History_data[AddUser_UsernameArray[0].id].blocked[type]
                        ? Object.values(Main_values_History_data[AddUser_UsernameArray[0].id].blocked[type])
                        : [];

                this.blockedSort();
                this.dataEnded = true;
                this.loadDataSuccess();
                this.loadingData = false;
            },
            emptyContent_STR: function () {
                return STR_BLOCK_EMPTY_CONTENT;
            }
        },
        Base_obj
    );

    ScreenObj[key].key_play_game = Base_Game_obj.key_play;
    ScreenObj[key].key_play_channel = Base_Channel_obj.base_key_play;

    ScreenObj[key].key_play = function () {
        if (this.posY === -1) {
            if (this.posX === 0) {
                this.isGame = !this.isGame;

                if (this.isGame) {
                    this.img_404 = IMG_404_GAME;
                    this.screenType = 3;
                    this.ItemsReloadLimit = Main_ItemsReloadLimitGame;
                    this.ItemsLimit = Main_ItemsLimitGame;
                    this.ColumnsCount = Main_ColumnsCountGame;
                    this.addFocus = Screens_addFocusVideo;
                    this.rowClass = 'animate_height_transition_blocked_games';
                    this.thumbclass = 'stream_thumbnail_blocked_game_holder';
                    this.visiblerows = 3;
                } else {
                    this.img_404 = IMG_404_LOGO;
                    this.screenType = 4;
                    this.ItemsReloadLimit = Main_ItemsReloadLimitChannel;
                    this.ItemsLimit = Main_ItemsLimitChannel;
                    this.ColumnsCount = Main_ColumnsCountChannel;
                    this.addFocus = Screens_addFocusChannel;
                    this.rowClass = 'animate_height_transition_blocked_channel';
                    this.thumbclass = 'stream_thumbnail_blocked_channel_holder';
                    this.visiblerows = 5;
                }

                this.label_init();

                Screens_StartLoad(this.screen);
            } else if (this.posX === 1) {
                this.sortByDate = !this.sortByDate;
                this.label_init();
                Screens_StartLoad(this.screen);

                Main_values.BlockSort = this.sortByDate;
                Main_SaveValuesWithTimeout();
            }
        } else {
            if (this.isGame) {
                this.key_play_game();
            } else {
                this.key_play_channel(key, false);
            }
        }
    };

    ScreenObj[key].addrowGame = Screens_addrow;
    ScreenObj[key].addrowChannel = Screens_addrowChannel;

    ScreenObj[key].addrow = function (forceScroll, y, key, forceAfterDelete) {
        if (this.isGame) {
            ScreenObj[key].addrowGame(forceScroll, y, key, forceAfterDelete);
        } else {
            ScreenObj[key].addrowChannel(forceScroll, y, key, forceAfterDelete);
        }
    };

    ScreenObj[key].Set_Scroll();
}

function ScreensObj_TopLableAgameInit(key) {
    if (Main_values.Main_OldGameSelected === null) {
        Main_values.Main_OldGameSelected = Main_values.Main_gameSelected_id;
    }

    Main_IconLoad('label_thumb', 'icon-return', STR_GOBACK);
    Main_IconLoad('label_refresh', 'icon-refresh', STR_REFRESH + ':' + STR_GUIDE);

    if (
        !Main_A_equals_B_No_Case(Main_values.Main_OldGameSelected, Main_values.Main_gameSelected_id) ||
        !Main_A_equals_B_No_Case(ScreenObj[key].gameSelected_Id, Main_values.Main_gameSelected_id)
    ) {
        ScreenObj[key].status = false;
    }

    ScreenObj[key].gameSelected_Id = Main_values.Main_gameSelected_id;
    ScreenObj[key].gameSelected_name = Main_values.Main_gameSelected;

    Main_values.Main_OldGameSelected = Main_values.Main_gameSelected_id;

    if (Main_values.Sidepannel_IsUser || Main_values.Main_BeforeAgame === Main_usergames) {
        Sidepannel_SetUserLabels();
    } else {
        Sidepannel_SetDefaultLabels();
    }

    if (Main_values.Main_BeforeAgame === Main_Blocked) {
        Sidepannel_Sidepannel_Pos = 9;
    } else {
        Sidepannel_Sidepannel_Pos = Main_values.Main_BeforeAgame === Main_usergames ? 4 : 5;
    }

    Sidepannel_SetTopOpacity(Main_values.Main_Go);

    Main_EventAgame(Main_values.Main_gameSelected);
}

function ScreensObj_gameCheckAndBackup(key) {
    if (ScreenObj[key].isGameScreen && ScreenObj[key].Cells && ScreenObj[key].Cells.length && ScreenObj[key].gameSelected_Id) {
        ScreenObj[key].BackupScreen(ScreenObj[key].gameSelected_Id);
    }
}

function ScreensObj_TopLableAgameExit(key) {
    ScreenObj[key].BeforeAgame = null;
    ScreensObj_gameCheckAndBackup(key);

    ScreenObj[key].gameSelected_Id = Main_values.Main_gameSelected_id;
    Main_IconLoad('label_thumb', 'icon-options', STR_THUMB_OPTIONS_TOP);
}

function ScreensObj_TopLableUserInit(key) {
    ScreensObj_CheckUser(key);

    Sidepannel_SetUserLabels();
    Sidepannel_SetTopOpacity(ScreenObj[key].screen);
}

function ScreensObj_CheckUser(key) {
    if (!AddUser_UserIsSet()) return;

    if (ScreenObj[key].OldUserName !== AddUser_UsernameArray[0].name) ScreenObj[key].status = false;
    ScreenObj[key].OldUserName = AddUser_UsernameArray[0].name;
}

function ScreensObj_SetTopLable(text, small_text) {
    Main_innerHTML(
        'top_lable',
        text + STR_SPACE_HTML + (small_text ? '<div style="font-size: 65%;display: inline-block;">' + small_text + '</div>' : '')
    );
}

/*
 * SmartTwitchTV - Screen object initialisers (per screen type)
 * Split from ScreensObj.js (behaviour unchanged, functions stay global).
 */

function ScreensObj_InitVod() {
    var key = Main_Vod;

    ScreenObj[key] = Screens_assign(
        {
            periodMaxPos: 4,
            HeadersArray: Main_base_array_header,
            key_pgDown: Main_Clip,
            key_pgUp: Main_games,
            object: 'vods',
            ids: Screens_ScreenIds('Vod', key),
            ScreenName: 'Vod',
            table: 'stream_table_vod',
            screen: key,
            highlightSTR: 'Vod_highlight',
            CheckContentLang: 1,
            ContentLang: '',
            highlight: Main_getItemBool('Vod_highlight', false),
            periodPos: Main_getItemInt('vod_periodPos', 2),
            base_post: topVodQuery,
            isQuery: true,
            set_url: function () {
                this.dataEnded = true;
                this.post = this.base_post
                    .replace('%l', Main_ContentLang === '' ? '' : ',languages:\\"' + Languages_Selected + '\\"')
                    .replace('%a', this.highlight ? 'HIGHLIGHT' : 'ARCHIVE');
            },
            key_play: function () {
                if (this.is_a_Banner()) return;

                if (this.posY === -1) {
                    if (this.posX === 0) {
                        this.highlight = !this.highlight;
                        this.SetPeriod();
                        Screens_StartLoad(this.screen);
                        Main_setItem(this.highlightSTR, this.highlight ? 'true' : 'false');
                    } else Screens_PeriodStart(this.screen);
                } else this.OpenVodStart();
            },
            SwitchesIcons: ['movie-play'],
            addSwitches: function () {
                ScreensObj_addSwitches([STR_SPACE_HTML + STR_SPACE_HTML + STR_SWITCH_VOD], this.screen);
            },
            label_init: function () {
                ScreensObj_CheckUser(this.screen);

                Sidepannel_SetDefaultLabels();
                Main_values.Sidepannel_IsUser = false;
                Sidepannel_SetTopOpacity(this.screen);
                this.SetPeriod();
            },
            SetPeriod: function () {
                Main_setItem('vod_periodPos', this.periodPos);
                ScreensObj_SetTopLable(STR_VIDEOS, this.highlight ? STR_HIGHLIGHTS : STR_VODS);
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Vod_obj);
    ScreenObj[key].Set_Scroll();

    ScreenObj[key].concatenate = function (responseObj) {
        var hasData = responseObj.data && responseObj.data.games;

        if (hasData) {
            this.data = ScreensObj_FormatTopClipVod(responseObj.data.games.edges, 'videos');
            this.loadDataSuccess();
        }

        this.loadingData = false;
    };
}

function ScreensObj_InitSearchVod() {
    var key = Main_SearchVod;

    ScreenObj[key] = Screens_assign(
        {
            HeadersArray: Main_base_array_header,
            ids: Screens_ScreenIds('SearchVod', key),
            ScreenName: 'SearchVod',
            table: 'stream_table_search_vod',
            screen: key,
            object: 'items',
            isQuery: true,
            base_post: searchVodQuery,
            set_url: function () {
                this.post = this.base_post
                    .replace('%x', Main_values.Search_data)
                    .replace('%y', this.cursor ? 'cursor: \\"' + this.cursor + '\\"' : '');
            },
            label_init: function () {
                Main_values.Search_isSearching = true;
                Main_cleanTopLabel();
                if (this.lastData !== Main_values.Search_data) this.status = false;
                this.lastData = Main_values.Search_data;
                Sidepannel_SetTopOpacity(this.screen);

                ScreensObj_SetTopLable(STR_SEARCH + STR_SPACE_HTML + STR_VIDEOS, "'" + Main_values.Search_data + "'");
            },
            label_exit: function () {
                if (!Main_values.Search_isSearching) Main_RestoreTopLabel();
            },
            key_play: function () {
                if (this.is_a_Banner()) return;

                this.OpenVodStart();
            },
            addCell: function (cell) {
                this.addCellTemp(cell);
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Vod_obj);
    ScreenObj[key].Set_Scroll();
    ScreenObj[key].HasSwitches = false;

    ScreenObj[key].concatenate = function (responseObj) {
        var hasData = responseObj.data && responseObj.data.searchFor && responseObj.data.searchFor.videos && responseObj.data.searchFor.videos.items;

        if (hasData) {
            this.dataEnded = !responseObj.data.searchFor.videos.pageInfo.hasNextPage;
            this.cursor = responseObj.data.searchFor.videos.cursor;

            responseObj = {
                items: responseObj.data.searchFor.videos.items
            };

            var i = 0,
                len = responseObj.items.length;

            for (i; i < len; i++) {
                responseObj.items[i].game_name = responseObj.items[i].game ? responseObj.items[i].game.displayName : null;
                responseObj.items[i].game_id = responseObj.items[i].game ? responseObj.items[i].game.id : null;
            }
        } else {
            this.dataEnded = true;
            this.cursor = null;
        }

        this.concatenateAfter(responseObj);
    };
}

function ScreensObj_InitChannelVod() {
    var key = Main_ChannelVod;

    ScreenObj[key] = Screens_assign(
        {
            periodMaxPos: 2,
            HeadersArray: Main_base_array_header,
            key_pgDown: Main_ChannelClip,
            object: 'edges',
            ids: Screens_ScreenIds('ChannelVod', key),
            ScreenName: 'ChannelVod',
            table: 'stream_table_channel_vod',
            screen: key,
            time: ['TIME', 'VIEWS'],
            extraoffset: 0,
            OffSetPos: 0,
            highlightSTR: 'ChannelVod_highlight',
            highlight: Main_getItemBool('ChannelVod_highlight', false),
            periodPos: Main_getItemInt('ChannelVod_periodPos', 1),
            base_post: channelVodQuery,
            isQuery: true,
            set_url: function () {
                this.post = this.base_post
                    .replace('%c', this.lastselectedChannel)
                    .replace('%x', this.highlight ? 'HIGHLIGHT' : 'ARCHIVE')
                    .replace('%t', this.time[this.periodPos - 1])
                    .replace('%y', this.cursor ? 'after: \\"' + this.cursor + '\\",' : '');
            },
            key_play: function () {
                if (this.is_a_Banner()) return;

                if (this.posY === -1) {
                    if (this.posX === 0) {
                        this.highlight = !this.highlight;
                        this.SetPeriod();
                        Screens_StartLoad(this.screen);
                        Main_setItem(this.highlightSTR, this.highlight ? 'true' : 'false');
                    } else if (this.posX === 1) {
                        this.periodPos++;
                        if (this.periodPos > this.periodMaxPos) this.periodPos = 1;
                        this.SetPeriod();
                        Screens_StartLoad(this.screen);
                    }
                    //else Screens_OffSetStart(this.screen, click);
                } else this.OpenVodStart();
            },
            SwitchesIcons: ['movie-play', 'history'],
            addSwitches: function () {
                ScreensObj_addSwitches(
                    [STR_SPACE_HTML + STR_SPACE_HTML + STR_SWITCH_VOD, STR_SPACE_HTML + STR_SPACE_HTML + STR_SWITCH_TYPE],
                    this.screen
                );
            },
            lastselectedChannel: '',
            label_init: function () {
                ScreensObj_CheckUser(this.screen);

                if (!Main_values.Search_isSearching && Main_values.Main_selectedChannel_id) {
                    ChannelContent_RestoreChannelValue();
                }

                if (Main_values.Main_selectedChannel_id !== this.lastselectedChannel) {
                    this.OffSetPos = 0;
                    this.extraoffset = 0;
                    this.status = false;
                }

                this.lastselectedChannel = Main_values.Main_selectedChannel_id;
                Main_cleanTopLabel();
                Main_IconLoad('label_thumb', 'icon-return', STR_GOBACK);
                this.SetPeriod();
            },
            SetPeriod: function () {
                Main_setItem('UserVod_periodPos', this.periodPos);

                ScreensObj_SetTopLable(
                    Main_values.Main_selectedChannelDisplayname,
                    (this.highlight ? STR_HIGHLIGHTS : STR_VODS) + (this.periodPos === 1 ? STR_RECENT : STR_VIWES) //+ ',' + STR_OFFSET + ScreenObj[this.screen].extraoffset
                );
            },
            label_exit: function () {
                Main_RestoreTopLabel();
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Vod_obj);
    ScreenObj[key].Set_Scroll();

    ScreenObj[key].concatenate = function (responseObj) {
        var hasData = responseObj.data && responseObj.data.user && responseObj.data.user.videos && responseObj.data.user.videos.edges;

        if (hasData) {
            this.dataEnded = !responseObj.data.user.videos.pageInfo.hasNextPage;

            responseObj = {
                edges: responseObj.data.user.videos.edges
            };

            this.cursor =
                responseObj && responseObj.edges && responseObj.edges.length ? responseObj.edges[responseObj.edges.length - 1].cursor : null;

            var i = 0,
                len = responseObj.edges.length;

            for (i; i < len; i++) {
                responseObj.edges[i] = responseObj.edges[i].node;
                responseObj.edges[i].game_name = responseObj.edges[i].game ? responseObj.edges[i].game.displayName : null;
                responseObj.edges[i].game_id = responseObj.edges[i].game ? responseObj.edges[i].game.id : null;
            }
        } else {
            this.dataEnded = true;
            this.cursor = null;
        }

        this.concatenateAfter(responseObj);
    };
}

function ScreensObj_InitAGameVod() {
    var key = Main_AGameVod;

    ScreenObj[key] = Screens_assign(
        {
            useHelix: true,
            isGameScreen: true,
            periodMaxPos: 4,
            HeadersArray: Main_base_array_header,
            object: 'data',
            key_pgDown: Main_Vod,
            key_pgUp: Main_Featured,
            ids: Screens_ScreenIds('AGameVod', key),
            ScreenName: 'AGameVod',
            table: 'stream_table_a_game_vod',
            screen: key,
            CheckContentLang: 1,
            ContentLang: '',
            hasBackupData: true,
            highlightSTR: 'AGameVod_highlight',
            highlight: Main_getItemBool('AGameVod_highlight', false),
            periodPos: Main_getItemInt('AGameVod_periodPos', 2),
            base_url: Main_helix_api + 'videos?first=' + Main_ItemsLimitMax + '&game_id=',
            set_url: function () {
                this.url =
                    this.base_url +
                    Main_values.Main_gameSelected_id +
                    '&type=' +
                    (this.highlight ? 'highlight' : 'archive') +
                    '&sort=views' +
                    '&period=' +
                    this.period[this.periodPos - 1] +
                    (this.cursor ? '&after=' + this.cursor : '') +
                    (Main_ContentLang !== '' ? '&language=' + Main_ContentLang : '');
            },
            key_play: function () {
                if (this.is_a_Banner()) return;

                if (this.posY === -1) {
                    if (this.posX === 0) {
                        this.highlight = !this.highlight;
                        this.SetPeriod();
                        this.isReloadScreen = true;
                        Screens_StartLoad(this.screen);
                        Main_setItem(this.highlightSTR, this.highlight ? 'true' : 'false');
                    } else Screens_PeriodStart(this.screen);
                } else {
                    this.OpenVodStart();
                }
                ScreensObj_gameCheckAndBackup(this.screen);
            },
            SwitchesIcons: ['movie-play', 'history'],
            addSwitches: function () {
                ScreensObj_addSwitches(
                    [STR_SPACE_HTML + STR_SPACE_HTML + STR_SWITCH_VOD, STR_SPACE_HTML + STR_SPACE_HTML + STR_SWITCH_CLIP],
                    this.screen
                );
            },
            OldgameSelected: '',
            label_init: function () {
                ScreensObj_CheckUser(this.screen);

                ScreensObj_TopLableAgameInit(this.screen);
                this.SetPeriod();
            },
            label_exit: function () {
                ScreensObj_TopLableAgameExit(this.screen);
            },
            SetPeriod: function () {
                Main_setItem('AGameVod_periodPos', this.periodPos);

                if (Main_values.Main_gameSelected) {
                    ScreensObj_SetTopLable(
                        Main_values.Main_gameSelected,
                        (this.highlight ? STR_HIGHLIGHTS : STR_VODS) + STR_SPACE_HTML + Main_Periods[this.periodPos - 1]
                    );
                } else {
                    ScreensObj_UpdateGameInfo(2, this.screen);
                }
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Vod_obj);
    ScreenObj[key].Set_Scroll();
}

function ScreensObj_InitUserVod() {
    var key = Main_UserVod;

    ScreenObj[key] = Screens_assign(
        {
            periodMaxPos: 2,
            UseToken: true,
            key_pgDown: Main_UserChannels,
            key_pgUp: Main_usergames,
            ids: Screens_ScreenIds('UserVod', key),
            ScreenName: 'UserVod',
            table: 'stream_table_user_vod',
            screen: key,
            IsUser: true,
            time: ['TIME', 'VIEWS'],
            highlightSTR: 'UserVod_highlight',
            highlight: Main_getItemBool('UserVod_highlight', false),
            periodPos: Main_getItemInt('UserVod_periodPos', 1),
            object: 'edges',
            isQuery: true,
            useUserToken: true,
            base_post: userVodQuery,
            set_url: function () {
                this.post = this.base_post
                    .replace('%x', this.highlight ? 'HIGHLIGHT' : 'ARCHIVE')
                    .replace('%t', this.time[this.periodPos - 1])
                    .replace('%y', this.cursor ? 'after: \\"' + this.cursor + '\\",' : '');
            },
            key_play: function () {
                if (this.is_a_Banner()) return;

                if (this.posY === -1) {
                    if (this.posX === 0) {
                        this.highlight = !this.highlight;
                        this.SetPeriod();
                        Screens_StartLoad(this.screen);
                        Main_setItem(this.highlightSTR, this.highlight ? 'true' : 'false');
                    } else {
                        this.periodPos++;
                        if (this.periodPos > this.periodMaxPos) this.periodPos = 1;
                        this.SetPeriod();
                        Screens_StartLoad(this.screen);
                    }
                } else this.OpenVodStart();
            },
            SwitchesIcons: ['movie-play', 'history'],
            addSwitches: function () {
                ScreensObj_addSwitches(
                    [STR_SPACE_HTML + STR_SPACE_HTML + STR_SWITCH_VOD, STR_SPACE_HTML + STR_SPACE_HTML + STR_SWITCH_TYPE],
                    this.screen
                );
            },
            label_init: function () {
                ScreensObj_CheckUser(this.screen);

                this.SetPeriod();
                ScreensObj_TopLableUserInit(this.screen);
            },
            SetPeriod: function () {
                Main_setItem('UserVod_periodPos', this.periodPos);

                ScreensObj_SetTopLable(STR_USER, (this.highlight ? STR_HIGHLIGHTS : STR_VODS) + (this.periodPos === 1 ? STR_RECENT : STR_VIWES));
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Vod_obj);
    ScreenObj[key].Set_Scroll();

    ScreenObj[key].concatenate = function (responseObj) {
        var hasData =
            responseObj.data &&
            responseObj.data.currentUser &&
            responseObj.data.currentUser.followedVideos &&
            responseObj.data.currentUser.followedVideos.edges;

        if (hasData) {
            this.dataEnded = !responseObj.data.currentUser.followedVideos.pageInfo.hasNextPage;

            responseObj = {
                edges: responseObj.data.currentUser.followedVideos.edges
            };

            this.cursor =
                responseObj && responseObj.edges && responseObj.edges.length ? responseObj.edges[responseObj.edges.length - 1].cursor : null;

            var i = 0,
                len = responseObj.edges.length;

            for (i; i < len; i++) {
                responseObj.edges[i] = responseObj.edges[i].node;
                responseObj.edges[i].game_name = responseObj.edges[i].game ? responseObj.edges[i].game.displayName : null;
                responseObj.edges[i].game_id = responseObj.edges[i].game ? responseObj.edges[i].game.id : null;
            }
        } else {
            this.dataEnded = true;
            this.cursor = null;
        }

        this.concatenateAfter(responseObj);
    };
}

function ScreensObj_InitLive() {
    var key = Main_Live;

    ScreenObj[key] = Screens_assign(
        {
            isQuery: true,
            HeadersArray: Main_Bearer_Headers,
            ids: Screens_ScreenIds('Live', key),
            table: 'stream_table_live',
            screen: key,
            ScreenName: 'Live',
            key_pgDown: Main_Featured,
            key_pgUp: Main_Clip,
            CheckContentLang: 1,
            ContentLang: '',
            base_post: liveQuery,
            base_url: Main_helix_api + 'streams?first=' + Main_ItemsLimitMax,
            set_url: function () {
                //Hybrid query helix
                //If use Helix without a user it can fail as the app token has limited request
                //too many user using it fail to show content
                //but the query is limited to show only 30 results with can cause issue when the user blocks too many channels

                if (!this.data) {
                    var useUserToken = AddUser_UserHasToken();
                    this.isQuery = !useUserToken;
                    this.useHelix = useUserToken;
                }

                if (this.isQuery) {
                    this.object = 'edges';
                    this.skipSetMax = true;
                    this.ItemsLimitMax = 30;
                    this.ItemsLimit = this.ItemsLimitMax / 2;

                    this.post = this.base_post
                        .replace('%l', Main_ContentLang === '' ? '' : ',languages:' + Languages_Selected)
                        .replace('%c', this.cursor ? ', after: \\"' + this.cursor + '\\"' : '');
                } else {
                    this.object = 'data';
                    this.skipSetMax = false;
                    this.ItemsLimitMax = Main_ItemsLimitMax;
                    this.ItemsLimit = Main_ItemsLimitVideo;

                    this.url =
                        this.base_url +
                        (this.cursor ? '&after=' + this.cursor : '') +
                        (Main_ContentLang !== '' ? '&language=' + Main_ContentLang : '');
                }
            },
            label_init: function () {
                Sidepannel_SetDefaultLabels();
                Main_values.Sidepannel_IsUser = false;
                Sidepannel_SetTopOpacity(this.screen);

                ScreensObj_SetTopLable(STR_LIVE);
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Live_obj);
    ScreenObj[key].Set_Scroll();

    ScreenObj[key].concatenate = function (responseObj) {
        if (!this.isQuery) {
            this.concatenateAfter(responseObj);
            return;
        }

        var hasData = responseObj.data && responseObj.data.streams && responseObj.data.streams.edges;

        if (hasData) {
            this.dataEnded = !responseObj.data.streams.pageInfo.hasNextPage;

            responseObj = {
                edges: responseObj.data.streams.edges
            };

            this.cursor =
                responseObj && responseObj.edges && responseObj.edges.length ? responseObj.edges[responseObj.edges.length - 1].cursor : null;

            var i = 0,
                len = responseObj.edges.length;

            for (i; i < len; i++) {
                responseObj.edges[i].stream = responseObj.edges[i].node;
            }
        } else {
            this.dataEnded = true;
            this.cursor = null;
        }

        this.concatenateAfter(responseObj);
    };
}

function ScreensObj_InitSearchLive() {
    var key = Main_SearchLive;

    ScreenObj[key] = Screens_assign(
        {
            HeadersArray: Main_base_array_header,
            ids: Screens_ScreenIds('SearchLive', key),
            ScreenName: 'SearchLive',
            table: 'stream_table_search_live',
            screen: key,
            object: 'items',
            isQuery: true,
            base_post: searchLiveQuery,
            set_url: function () {
                this.post = this.base_post
                    .replace('%x', Main_values.Search_data)
                    .replace('%y', this.cursor ? 'cursor: \\"' + this.cursor + '\\"' : '');
            },
            label_init: function () {
                Main_values.Search_isSearching = true;
                Main_cleanTopLabel();
                if (this.lastData !== Main_values.Search_data) this.status = false;
                this.lastData = Main_values.Search_data;
                Sidepannel_SetTopOpacity(this.screen);

                ScreensObj_SetTopLable(STR_SEARCH + STR_SPACE_HTML + STR_LIVE, "'" + Main_values.Search_data + "'");
            },
            label_exit: function () {
                Main_values.Search_isSearching = false;
                if (!Main_values.Search_isSearching) Main_RestoreTopLabel();
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Live_obj);
    ScreenObj[key].Set_Scroll();

    ScreenObj[key].concatenate = function (responseObj) {
        var hasData =
            responseObj.data &&
            responseObj.data.searchFor &&
            responseObj.data.searchFor.liveChannels &&
            responseObj.data.searchFor.liveChannels.items;

        if (hasData) {
            this.dataEnded = !responseObj.data.searchFor.liveChannels.pageInfo.hasNextPage;
            this.cursor = responseObj.data.searchFor.liveChannels.cursor;

            responseObj = {
                items: responseObj.data.searchFor.liveChannels.items
            };
        } else {
            this.dataEnded = true;
            this.cursor = null;
        }

        this.concatenateAfter(responseObj);
    };
}

function ScreensObj_InitUserLive() {
    var key = Main_UserLive;

    ScreenObj[key] = Screens_assign(
        {
            useHelix: true,
            UseToken: true,
            ids: Screens_ScreenIds('UserLive', key),
            ScreenName: 'UserLive',
            table: 'stream_table_user_live',
            screen: key,
            object: 'data',
            IsUser: true,
            key_pgDown: Main_usergames,
            key_pgUp: Main_Blocked,
            base_url: Main_helix_api + 'streams/',
            loadChannelOffsset: 0,
            followerChannels: [],
            followerChannelsDone: false,
            set_url: function () {
                this.url =
                    this.base_url +
                    'followed?user_id=' +
                    AddUser_UsernameArray[0].id +
                    '&first=' +
                    Main_ItemsLimitMax +
                    (this.cursor ? '&after=' + this.cursor : '');
            },
            label_init: function () {
                ScreensObj_TopLableUserInit(this.screen);
                ScreensObj_SetTopLable(STR_USER, STR_LIVE_CHANNELS);
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Live_obj);

    ScreenObj[key].Set_Scroll();
}

function ScreensObj_InitAGame() {
    var key = Main_aGame;

    ScreenObj[key] = Screens_assign(
        {
            hasAllLang: true,
            useHelix: true,
            isGameScreen: true,
            HeadersArray: Main_base_array_header,
            ids: Screens_ScreenIds('AGame', key),
            ScreenName: 'AGame',
            table: 'stream_table_a_game',
            screen: key,
            object: 'data',
            CheckContentLang: 1,
            ContentLang: '',
            key_pgDown: Main_Vod,
            key_pgUp: Main_Featured,
            hasBackupData: true,
            base_url: Main_helix_api + 'streams?game_id=',
            set_url: function () {
                var lang = Main_ContentLang !== '' && !this.LoadAllLangForced ? '&language=' + Main_ContentLang : '';
                this.url =
                    this.base_url + this.gameSelected_Id + '&first=' + Main_ItemsLimitMax + (this.cursor ? '&after=' + this.cursor : '') + lang;
            },
            label_init: function () {
                ScreensObj_TopLableAgameInit(this.screen);

                if (Main_values.Search_isSearching) {
                    //Reset label as the app may be restoring from background
                    Main_cleanTopLabel();
                } else {
                    Main_values.gameSelected_IdOld = null;
                }

                if (Main_values.Main_gameSelected) {
                    ScreensObj_SetTopLable(Main_values.Main_gameSelected, STR_LIVE);
                } else {
                    ScreensObj_UpdateGameInfo(1, this.screen);
                }

                ScreenObj[Main_AGameVod].IsOpen = 0;
                ScreenObj[Main_AGameClip].IsOpen = 0;
            },
            label_exit: function () {
                ScreensObj_TopLableAgameExit(this.screen);
            },
            HasSwitches: true,
            SwitchesIcons: ['movie-play', 'movie', 'heart-o'],
            addSwitches: function () {
                ScreensObj_addSwitches(
                    [
                        STR_SPACE_HTML + STR_SPACE_HTML + STR_VIDEOS,
                        STR_SPACE_HTML + STR_SPACE_HTML + STR_CLIPS,
                        STR_SPACE_HTML + STR_SPACE_HTML + STR_FOLLOW
                    ],
                    this.screen
                );
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Live_obj);
    ScreenObj[key].Set_Scroll();
    ScreenObj[key].key_play = function () {
        if (!Settings_value.enable_mature.defaultValue) {
            Main_showWarningDialog(STR_MATURE_DISABLED, 2000);
            return;
        }

        if ((this.itemsCount || this.BannerCreated) && this.posY !== -1) {
            if (this.is_a_Banner()) {
                return;
            }

            if (this.itemsCount) {
                Main_RemoveClass(this.ids[1] + this.posY + '_' + this.posX, 'opacity_zero');

                this.OpenLiveStream(false);
            }
        } else {
            var BeforeAgame = this.BeforeAgame;
            AGame_headerOptions(this.screen);
            //set BeforeAgame as is used to check for blocked content
            ScreenObj[Main_values.Main_Go].BeforeAgame = BeforeAgame;
        }

        ScreenObj[this.screen].IsOpen = 0;
        ScreensObj_gameCheckAndBackup(this.screen);
    };
}

function ScreensObj_InitFeatured() {
    var key = Main_Featured;

    ScreenObj[key] = Screens_assign(
        {
            hasAllLang: true,
            isQuery: true,
            HeadersArray: Main_base_array_header,
            ids: Screens_ScreenIds('Featured', key),
            ScreenName: 'Featured',
            table: 'stream_table_featured',
            screen: key,
            key_pgDown: Main_games,
            key_pgUp: Main_Live,
            base_post: featuredQuery,
            CheckContentLang: 1,
            set_url: function () {
                this.dataEnded = true;
                var lang = Main_ContentLang !== '' && !this.LoadAllLangForced ? ',language:\\"' + Main_ContentLang + '\\"' : '';

                this.post = this.base_post.replace('%m', Settings_value.enable_mature.defaultValue ? 'true' : 'false').replace('%x', lang);
            },
            label_init: function () {
                Sidepannel_SetDefaultLabels();
                Main_values.Sidepannel_IsUser = false;
                Sidepannel_SetTopOpacity(this.screen);

                ScreensObj_SetTopLable(STR_FEATURED);
            },
            object: 'featured'
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Live_obj);

    ScreenObj[key].Set_Scroll();

    ScreenObj[key].concatenate = function (responseObj) {
        var hasData = responseObj.data && responseObj.data.featuredStreams;

        if (hasData) {
            this.data = responseObj.data.featuredStreams;
            this.loadDataSuccess();
        }

        this.loadingData = false;
    };
}

function ScreensObj_InitClip() {
    var key = Main_Clip;

    ScreenObj[key] = Screens_assign(
        {
            ids: Screens_ScreenIds('Clip', key),
            ScreenName: 'Clip',
            isQuery: true,
            table: 'stream_table_clip',
            screen: key,
            key_pgDown: Main_Live,
            key_pgUp: Main_Vod,
            CheckContentLang: 1,
            ContentLang: '',
            periodPos: Main_getItemInt('Clip_periodPos', 2),
            base_post: topClipQuery,
            set_url: function () {
                this.dataEnded = true;
                this.post = this.base_post
                    .replace('%l', Main_ContentLang === '' ? '' : ',languages:' + Languages_Selected)
                    .replace('%t', this.period[this.periodPos - 1]);
            },
            SetPeriod: function () {
                Main_setItem('Clip_periodPos', this.periodPos);
                ScreensObj_SetTopLable(STR_CLIPS, Main_Periods[this.periodPos - 1]);
            },
            label_init: function () {
                ScreensObj_CheckUser(this.screen);

                this.SetPeriod();
                Sidepannel_SetDefaultLabels();
                Main_values.Sidepannel_IsUser = false;
                Sidepannel_SetTopOpacity(this.screen);
            },
            label_exit: function () {
                Main_RestoreTopLabel();
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Clip_obj);
    ScreenObj[key].HeadersArray = Main_base_array_header;
    ScreenObj[key].object = 'clips';
    ScreenObj[key].Set_Scroll();

    ScreenObj[key].concatenate = function (responseObj) {
        var hasData = responseObj.data && responseObj.data.games;

        if (hasData) {
            this.data = ScreensObj_FormatTopClipVod(responseObj.data.games.edges, 'clips');
            this.loadDataSuccess();
        }

        this.loadingData = false;
    };

    ScreenObj[key].period = ['LAST_DAY', 'LAST_WEEK', 'LAST_MONTH', 'ALL_TIME'];
}

function ScreensObj_InitChannelClip() {
    var key = Main_ChannelClip;

    ScreenObj[key] = Screens_assign(
        {
            ids: Screens_ScreenIds('ChannelClip', key),
            ScreenName: 'ChannelClip',
            table: 'stream_table_channel_clip',
            screen: key,
            key_pgUp: Main_ChannelVod,
            periodPos: Main_getItemInt('ChannelClip_periodPos', 2),
            base_url: Main_helix_api + 'clips?broadcaster_id=',
            base_post: channelClipQuery,
            isQuery: true,
            set_url: function () {
                this.post = this.base_post
                    .replace('%c', this.lastselectedChannel)
                    .replace('%t', this.period[this.periodPos - 1])
                    .replace('%y', this.cursor ? 'after: \\"' + this.cursor + '\\",' : '');
            },
            SetPeriod: function () {
                Main_setItem('ChannelClip_periodPos', this.periodPos);

                ScreensObj_SetTopLable(Main_values.Main_selectedChannelDisplayname, STR_CLIPS + STR_SPACE_HTML + Main_Periods[this.periodPos - 1]);
            },
            label_init: function () {
                ScreensObj_CheckUser(this.screen);

                if (!Main_values.Search_isSearching && Main_values.Main_selectedChannel_id) ChannelContent_RestoreChannelValue();
                if (Main_values.Main_selectedChannel_id !== this.lastselectedChannel) this.status = false;

                Main_cleanTopLabel();
                this.SetPeriod();
                Main_IconLoad('label_thumb', 'icon-return', STR_GOBACK);
                this.lastselectedChannel = Main_values.Main_selectedChannel_id;
            },
            label_exit: Main_RestoreTopLabel
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Clip_obj);
    ScreenObj[key].Set_Scroll();

    ScreenObj[key].concatenate = function (responseObj) {
        var hasData = responseObj.data && responseObj.data.user && responseObj.data.user.clips && responseObj.data.user.clips.edges;

        if (hasData) {
            this.dataEnded = !responseObj.data.user.clips.pageInfo.hasNextPage;

            responseObj = {
                edges: responseObj.data.user.clips.edges
            };

            this.cursor =
                responseObj && responseObj.edges && responseObj.edges.length ? responseObj.edges[responseObj.edges.length - 1].cursor : null;

            var i = 0,
                len = responseObj.edges.length;

            for (i; i < len; i++) {
                responseObj.edges[i] = responseObj.edges[i].node;
                responseObj.edges[i].game_name = responseObj.edges[i].game ? responseObj.edges[i].game.displayName : null;
                responseObj.edges[i].game_id = responseObj.edges[i].game ? responseObj.edges[i].game.id : null;
            }
        } else {
            this.dataEnded = true;
            this.cursor = null;
        }

        this.concatenateAfter(responseObj);
    };

    ScreenObj[key].period = ['LAST_DAY', 'LAST_WEEK', 'LAST_MONTH', 'ALL_TIME'];
    ScreenObj[key].object = 'edges';
}

function ScreensObj_InitAGameClip() {
    var key = Main_AGameClip;

    ScreenObj[key] = Screens_assign(
        {
            useHelix: true,
            isGameScreen: true,
            ids: Screens_ScreenIds('AGameClip', key),
            ScreenName: 'AGameClip',
            table: 'stream_table_a_game_clip',
            screen: key,
            key_pgDown: Main_Vod,
            key_pgUp: Main_Featured,
            CheckContentLang: 1,
            ContentLang: '',
            hasBackupData: true,
            periodPos: Main_getItemInt('AGameClip_periodPos', 2),
            base_url: Main_helix_api + 'clips?game_id=',
            set_url: function () {
                this.url =
                    this.base_url +
                    this.gameSelected_Id +
                    '&first=' +
                    Main_ItemsLimitMax +
                    ScreensObj_ClipGetPeriod(this.periodPos) +
                    (this.cursor ? '&after=' + this.cursor : '');
            },
            SetPeriod: function () {
                Main_setItem('AGameClip_periodPos', this.periodPos);

                if (Main_values.Main_gameSelected) {
                    ScreensObj_SetTopLable(Main_values.Main_gameSelected, STR_CLIPS + STR_SPACE_HTML + Main_Periods[this.periodPos - 1]);
                } else {
                    ScreensObj_UpdateGameInfo(3, this.screen);
                }
            },
            label_init: function () {
                ScreensObj_CheckUser(this.screen);

                ScreensObj_TopLableAgameInit(this.screen);
                this.SetPeriod();
            },
            label_exit: function () {
                ScreensObj_TopLableAgameExit(this.screen);
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Clip_obj);
    ScreenObj[key].Set_Scroll();
}

function ScreensObj_InitGame() {
    var key = Main_games;

    ScreenObj[key] = Screens_assign(
        {
            ids: Screens_ScreenIds('Game', key),
            ScreenName: 'Game',
            table: 'stream_table_games',
            screen: key,
            key_pgDown: Main_Vod,
            key_pgUp: Main_Featured,
            object: 'edges',
            isQuery: true,
            base_post: gamesQuery,
            set_url: function () {
                this.post = this.base_post.replace('%y', this.cursor ? ', after: \\"' + this.cursor + '\\"' : '');
            },
            label_init: function () {
                Sidepannel_SetDefaultLabels();
                Main_values.Sidepannel_IsUser = false;
                Sidepannel_SetTopOpacity(this.screen);

                ScreensObj_SetTopLable(STR_GAMES);
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Game_obj);
    ScreenObj[key].Set_Scroll();

    ScreenObj[key].init_fun = function (preventRefresh) {
        ScreensObj_CheckIsOpen(this.screen, preventRefresh);
    };

    ScreenObj[key].concatenate = function (responseObj) {
        var hasData = responseObj.data && responseObj.data.games && responseObj.data.games.edges;

        if (hasData) {
            this.dataEnded = !responseObj.data.games.pageInfo.hasNextPage;

            responseObj = {
                edges: responseObj.data.games.edges
            };

            this.cursor =
                responseObj && responseObj.edges && responseObj.edges.length ? responseObj.edges[responseObj.edges.length - 1].cursor : null;

            var i = 0,
                len = responseObj.edges.length;

            for (i; i < len; i++) {
                responseObj.edges[i] = responseObj.edges[i].node;
            }
        } else {
            this.dataEnded = true;
            this.cursor = null;
        }

        this.concatenateAfter(responseObj);
    };
}

function ScreensObj_InitUserGames() {
    var key = Main_usergames;

    ScreenObj[key] = Screens_assign(
        {
            ids: Screens_ScreenIds('UserGames', key),
            ScreenName: 'UserGames',
            table: 'stream_table_user_games',
            screen: key,
            key_pgDown: Main_UserVod,
            key_pgUp: Main_UserLive,
            isLive: false,
            hasGameProp: true,
            OldUserName: '',
            IsUser: true,
            object: 'data',
            isQuery: true,
            base_post: userGameQuery,
            set_url: function () {
                this.dataEnded = true;
                this.post = this.base_post.replace('%x', AddUser_UsernameArray[0].id);
            },
            label_init: function () {
                ScreensObj_TopLableUserInit(this.screen);
                ScreensObj_SetTopLable(STR_USER, STR_FOLLOW_GAMES);
            },
            label_exit: function () {
                Main_IconLoad('label_refresh', 'icon-refresh', STR_REFRESH + ':' + STR_GUIDE);
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Game_obj);
    ScreenObj[key].Set_Scroll();

    ScreenObj[key].init_fun = function (preventRefresh) {
        ScreensObj_CheckIsOpen(this.screen, preventRefresh);
    };

    ScreenObj[key].concatenate = function (responseObj) {
        var hasData = responseObj.data && responseObj.data.user && responseObj.data.user.followedGames && responseObj.data.user.followedGames.nodes;

        if (hasData) {
            this.data = responseObj.data.user.followedGames.nodes;

            this.data.sort(function (a, b) {
                if (!a || !b) {
                    return 0;
                }
                return a.displayName < b.displayName ? -1 : a.displayName > b.displayName ? 1 : 0;
            });

            this.loadDataSuccess();
        }

        this.loadingData = false;

        if (this.hasBackupData) {
            this.setBackupData(responseObj, this.data, this.lastRefresh, this.gameSelected_Id);
        }
    };
}

function ScreensObj_InitSearchGames() {
    var key = Main_SearchGames;

    ScreenObj[key] = Screens_assign(
        {
            ids: Screens_ScreenIds('SearchGames', key),
            ScreenName: 'SearchGames',
            table: 'stream_table_search_game',
            screen: key,
            isSearch: true,
            isLive: false,
            OldUserName: '',
            lastData: '',
            object: 'items',
            isQuery: true,
            base_post: searchGamesQuery,
            set_url: function () {
                this.post = this.base_post
                    .replace('%x', Main_values.Search_data)
                    .replace('%y', this.cursor ? 'cursor: \\"' + this.cursor + '\\"' : '');
            },
            label_init: function () {
                if (!Main_values.gameSelected_IdOld) Main_values.gameSelected_IdOld = Main_values.Main_gameSelected_id;
                Main_values.Search_isSearching = true;
                Main_cleanTopLabel();
                if (this.lastData !== Main_values.Search_data) this.status = false;
                this.lastData = Main_values.Search_data;
                Sidepannel_SetTopOpacity(this.screen);

                ScreensObj_SetTopLable(STR_SEARCH + STR_SPACE_HTML + STR_GAMES, "'" + Main_values.Search_data + "'");
            },
            label_exit: function () {
                Main_values.Main_gameSelected = Main_values.gameSelected_IdOld;
                if (!Main_values.Search_isSearching) Main_RestoreTopLabel();
                Main_values.Games_return = false;
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Game_obj);
    ScreenObj[key].Set_Scroll();

    ScreenObj[key].concatenate = function (responseObj) {
        var hasData = responseObj.data && responseObj.data.searchFor && responseObj.data.searchFor.games && responseObj.data.searchFor.games.items;

        if (hasData) {
            this.dataEnded = !responseObj.data.searchFor.games.pageInfo.hasNextPage;
            this.cursor = responseObj.data.searchFor.games.cursor;

            responseObj = {
                items: responseObj.data.searchFor.games.items
            };
        } else {
            this.dataEnded = true;
            this.cursor = null;
        }

        this.concatenateAfter(responseObj);
    };
}

function ScreensObj_InitUserChannels() {
    var key = Main_UserChannels;

    ScreenObj[key] = Screens_assign(
        {
            ids: Screens_ScreenIds('UserChannels', key),
            ScreenName: 'UserChannels',
            table: 'stream_table_user_channels',
            screen: key,
            IsUser: true,
            key_pgDown: Main_History[Main_values.HistoryPos],
            key_pgUp: Main_UserVod,
            getFollowed: true,
            object: 'edges',
            isQuery: true,
            useUserToken: true,
            base_post: userChannelQuery,
            set_url: function () {
                this.post = this.base_post.replace('%y', this.cursor ? ', after: \\"' + this.cursor + '\\"' : '');
            },
            label_init: function () {
                ScreensObj_TopLableUserInit(this.screen);

                ScreensObj_SetTopLable(STR_USER, STR_USER_CHANNEL);
            },
            key_play: function () {
                if (this.is_a_Banner()) return;

                this.base_key_play(key, true);
            },
            addCell: function (cell) {
                this.addCellTemp(cell);
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Channel_obj);
    ScreenObj[key].addrow = Screens_addrowChannel;
    ScreenObj[key].visiblerows = 5;
    ScreenObj[key].Set_Scroll();

    ScreenObj[key].concatenate = function (responseObj) {
        var hasData =
            responseObj.data && responseObj.data.currentUser && responseObj.data.currentUser.follows && responseObj.data.currentUser.follows.edges;

        if (hasData) {
            var data = responseObj.data.currentUser.follows.edges;
            this.dataEnded = !responseObj.data.currentUser.follows.pageInfo.hasNextPage;

            this.cursor = data && data.length ? data[data.length - 1].cursor : null;

            if (data.length) {
                if (!this.data) {
                    this.data = data;
                } else {
                    this.data.push.apply(this.data, data);
                }
            } else if (!this.data) {
                this.dataEnded = true;
                this.data = [];
                this.loadDataSuccess();
                this.loadingData = false;
                return;
            }

            if (!this.dataEnded) {
                Screens_loadDataRequest(this.screen);
            } else {
                //sort
                this.data.sort(function (a, b) {
                    if (!a || !b) {
                        return 0;
                    }
                    return a.node.login < b.node.login ? -1 : a.node.login > b.node.login ? 1 : 0;
                });

                var i = 0,
                    len = this.data.length;

                for (i; i < len; i++) {
                    this.data[i] = this.data[i].node;
                }

                this.loadingData = false;

                this.loadDataSuccess();
            }
        } else {
            this.dataEnded = true;
            this.cursor = null;
        }
    };
}

function ScreensObj_InitSearchChannels() {
    var key = Main_SearchChannels;

    ScreenObj[key] = Screens_assign(
        {
            HeadersArray: Main_base_array_header,
            ids: Screens_ScreenIds('SearchChannels', key),
            ScreenName: 'SearchChannels',
            table: 'stream_table_search_channel',
            screen: key,
            object: 'items',
            isQuery: true,
            base_post: searchCannelQuery,
            set_url: function () {
                this.post = this.base_post
                    .replace('%x', Main_values.Search_data)
                    .replace('%y', this.cursor ? 'cursor: \\"' + this.cursor + '\\"' : '');
            },
            label_init: function () {
                Main_values.Search_isSearching = true;
                Main_cleanTopLabel();
                if (this.lastData !== Main_values.Search_data) this.status = false;
                this.lastData = Main_values.Search_data;
                Sidepannel_SetTopOpacity(this.screen);

                ScreensObj_SetTopLable(STR_SEARCH + STR_SPACE_HTML + STR_CHANNELS, "'" + Main_values.Search_data + "'");
            },
            label_exit: function () {
                if (!Main_values.Search_isSearching) Main_RestoreTopLabel();
            },
            key_play: function () {
                if (this.is_a_Banner()) return;

                this.base_key_play(key, false);
            },
            addCell: function (cell) {
                this.addCellTemp(cell);
            }
        },
        Base_obj
    );

    ScreenObj[key] = Screens_assign(ScreenObj[key], Base_Channel_obj);
    ScreenObj[key].addrow = Screens_addrowChannel;
    ScreenObj[key].visiblerows = 5;
    ScreenObj[key].Set_Scroll();

    ScreenObj[key].concatenate = function (responseObj) {
        var hasData = responseObj.data && responseObj.data.searchFor && responseObj.data.searchFor.users && responseObj.data.searchFor.users.items;

        if (hasData) {
            this.dataEnded = !responseObj.data.searchFor.users.pageInfo.hasNextPage;
            this.cursor = responseObj.data.searchFor.users.cursor;

            responseObj = {
                items: responseObj.data.searchFor.users.items
            };

            //sort by most followers
            responseObj[this.object].sort(function (a, b) {
                if (!a || !b) {
                    return 0;
                }
                return b.followers.totalCount - a.followers.totalCount;
            });
        } else {
            this.dataEnded = true;
            this.cursor = null;
        }

        this.concatenateAfter(responseObj);
    };
}

function ScreensObj_addSwitches(StringsArray, key, padding) {
    ScreenObj[key].TopRowCreated = true;
    ScreenObj[key].row = document.createElement('div');
    ScreenObj[key].row.className = 'switch_buttons_row';
    ScreenObj[key].row.setAttribute('data-screen', key);

    if (padding) {
        ScreenObj[key].row.style.paddingBottom = padding;
    }

    var thumbfollow,
        div,
        i = 0,
        len = StringsArray.length;

    for (i; i < len; i++) {
        thumbfollow = '<i class="icon-' + ScreenObj[key].SwitchesIcons[i] + ' stream_channel_follow_icon"></i>' + StringsArray[i];
        div = document.createElement('div');
        div.setAttribute('id', ScreenObj[key].ids[3] + 'y_' + i);
        div.className = 'stream_cell_period';
        div.innerHTML =
            '<div id="' +
            ScreenObj[key].ids[0] +
            '-1_' +
            i +
            '" class="stream_thumbnail_channel_vod" ><div id="' +
            ScreenObj[key].ids[2] +
            '-1_' +
            i +
            '" class="stream_channel_follow_game">' +
            thumbfollow +
            '</div></div>';
        ScreenObj[key].row.appendChild(div);
    }
    // Switch buttons live in the top bar, not in the grid
    ScreenObj[key].switchRow = ScreenObj[key].row;
    Main_HideElementWithEle(ScreenObj[key].switchRow);
    Main_getElementById('topbar').appendChild(ScreenObj[key].row);
    if (Main_values.Main_Go === key) Main_ShowElementWithEle(ScreenObj[key].switchRow);
}

function ScreensObj_addBanner(obj, key, forceAdd) {
    ScreenObj[key].BannerCreated = true;

    var id = ScreenObj[key].row_id + '_0',
        idArray = ScreenObj[key].ids;

    ScreenObj[key].row = Screens_createRow(key);
    ScreenObj[key].Cells[ScreenObj[key].row_id] = ScreenObj[key].row;
    ScreenObj[key].row_id++;

    ScreenObj[key].DataObj[id] = obj;

    var div = document.createElement('div');
    div.setAttribute('id', ScreenObj[key].ids[3] + id);
    div.className = 'banner_holder';

    div.innerHTML =
        '<div class="inner_banner_holder" id="' +
        idArray[0] +
        id +
        '"' +
        (ScreenObj[key].screenType === 3 || ScreenObj[key].screenType === 4 ? ' style="width: 95.75%;"' : '') +
        '><div class="banner_img_holder" id="' +
        idArray[0] +
        id +
        '" ><img id="' +
        idArray[1] +
        id +
        '" class="banner_img" alt="" src="' +
        obj.image +
        '" onerror="this.onerror=null;this.src=\'' +
        ScreenObj[key].img_404 +
        '\';" ></div><div class="banner_text_holder"><div style="text-align: center;" class="stream_text_holder">' +
        obj.text +
        '</div></div></div>';

    ScreenObj[key].row.appendChild(div);

    if (!ScreensObj_banner_added_section || forceAdd) {
        ScreenObj[key].tableDoc.appendChild(ScreenObj[key].row);
    }

    this.itemsCount += 3;
    this.column_id += 3;

    ScreenObj[key].BannerTime = new Date().getTime() + AffiliatedTIme;

    ScreensObj_banner_added_section = true;
    ScreenObj[key].itemsCount += ScreenObj[key].ColumnsCount;
}

function ScreensObj_CheckIsOpen(key, preventRefresh) {
    if (ScreenObj[Main_aGame].IsOpen === key) {
        ScreenObj[Main_aGame].IsOpen = 0;
        key = Main_aGame;
    } else if (ScreenObj[Main_AGameVod].IsOpen === key) {
        ScreenObj[Main_AGameVod].IsOpen = 0;
        key = Main_AGameVod;
    } else if (ScreenObj[Main_AGameClip].IsOpen === key) {
        ScreenObj[Main_AGameClip].IsOpen = 0;
        key = Main_AGameClip;
    }

    Screens_init(key, preventRefresh);
}

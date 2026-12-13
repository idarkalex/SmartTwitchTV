/*
 * SmartTwitchTV - Base load pipeline: channel live load, live/games success ends, backup data
 * Split from UserLiveFeedobj.js (behaviour unchanged, functions stay global).
 */

function UserLiveFeedobj_loadChannelUserLive() {
    FullxmlHttpGet(
        PlayClip_BaseUrl,
        Main_OAuth_User_Headers,
        UserLiveFeedobj_loadChannelUserLiveGetEnd,
        noop_fun,
        UserLiveFeedobj_UserLivePos,
        UserLiveFeedobj_UserLivePos, //checkResult
        'POST', //Method, null for get
        userLiveQuery.replace(
            '%y',
            UserLiveFeed_obj[UserLiveFeedobj_UserLivePos].cursor ? ', after: \\"' + UserLiveFeed_obj[UserLiveFeedobj_UserLivePos].cursor + '\\"' : ''
        )
    );
}

function UserLiveFeedobj_loadChannelUserLiveGetEnd(resultObj) {
    if (resultObj.status === 200) {
        UserLiveFeedobj_loadDataSuccess(resultObj.responseText);
    } else {
        UserLiveFeedobj_loadDataError(UserLiveFeedobj_UserLivePos);
    }
}

function UserLiveFeedobj_loadDataSuccess(responseText) {
    var pos = UserLiveFeedobj_UserLivePos,
        responseObj = JSON.parse(responseText),
        response = [],
        hasData =
            responseObj.data &&
            responseObj.data.currentUser &&
            responseObj.data.currentUser.followedLiveUsers &&
            responseObj.data.currentUser.followedLiveUsers.edges;

    if (hasData) {
        UserLiveFeed_obj[pos].dataEnded = !responseObj.data.currentUser.followedLiveUsers.pageInfo.hasNextPage;

        response = responseObj.data.currentUser.followedLiveUsers.edges;

        UserLiveFeed_obj[pos].cursor = response && response && response.length ? response[response.length - 1].cursor : null;

        var i = 0,
            len = response.length;

        for (i; i < len; i++) {
            response[i] = response[i].node;
        }
    } else {
        UserLiveFeed_obj[pos].dataEnded = true;
        UserLiveFeed_obj[pos].cursor = null;
    }

    UserLiveFeed_loadDataSuccessEnd(response);
}

function UserLiveFeed_loadDataSuccessEnd(response) {
    //Main_Log('UserLiveFeedobj_loadDataSuccess');

    var response_items,
        sorting = Settings_Obj_default('live_feed_sort'),
        stream,
        id,
        mArray,
        i = 0,
        itemsCount = UserLiveFeed_itemsCount[UserLiveFeedobj_UserLivePos];

    response_items = response.length;

    if (response_items) {
        var sorting_type1 = UserLiveFeedobj_FeedSort[sorting][0],
            sorting_type2 = UserLiveFeedobj_FeedSort[sorting][1],
            sorting_direction = UserLiveFeedobj_FeedSort[sorting][2];

        if (sorting_direction) {
            //A-Z
            if (sorting_type1) {
                response.sort(function (a, b) {
                    return a.stream[sorting_type1][sorting_type2] < b.stream[sorting_type1][sorting_type2]
                        ? -1
                        : a.stream[sorting_type1][sorting_type2] > b.stream[sorting_type1][sorting_type2]
                          ? 1
                          : 0;
                });
            } else {
                //views
                response.sort(function (a, b) {
                    return a.stream[sorting_type2] < b.stream[sorting_type2] ? -1 : a.stream[sorting_type2] > b.stream[sorting_type2] ? 1 : 0;
                });
            }
        } else {
            //Z-A
            if (sorting_type1) {
                response.sort(function (a, b) {
                    return a.stream[sorting_type1][sorting_type2] > b.stream[sorting_type1][sorting_type2]
                        ? -1
                        : a.stream[sorting_type1][sorting_type2] < b.stream[sorting_type1][sorting_type2]
                          ? 1
                          : 0;
                });
            } else {
                response.sort(function (a, b) {
                    return a.stream[sorting_type2] > b.stream[sorting_type2] ? -1 : a.stream[sorting_type2] < b.stream[sorting_type2] ? 1 : 0;
                });
            }
        }

        for (i; i < response_items; i++) {
            stream = response[i];
            if (!stream || !stream.stream) {
                continue;
            }
            id = stream.stream.broadcaster ? stream.stream.broadcaster.id : null;

            if (id && !UserLiveFeed_idObject[UserLiveFeedobj_UserLivePos].hasOwnProperty(id) && ScreensObj_CheckIsMature(stream.stream)) {
                UserLiveFeed_idObject[UserLiveFeedobj_UserLivePos][id] = itemsCount;

                mArray = ScreensObj_LiveQueryCellArray(stream);

                UserLiveFeed_PreloadImgs.push(mArray[0]);

                UserLiveFeed_cell[UserLiveFeedobj_UserLivePos][itemsCount] = UserLiveFeedobj_CreatFeed(
                    UserLiveFeedobj_UserLivePos,
                    itemsCount,
                    UserLiveFeedobj_UserLivePos + '_' + itemsCount,
                    mArray
                );

                Sidepannel_Html += UserLiveFeedobj_CreateSideFeed(itemsCount, mArray);

                itemsCount++;
            }
        }
    }

    Main_innerHTMLWithEle(Sidepannel_ScroolDoc, Sidepannel_Html);

    UserLiveFeed_itemsCount[UserLiveFeedobj_UserLivePos] = itemsCount;

    Main_setTimeout(function () {
        UserLiveFeedobj_AddBanner(UserLiveFeedobj_UserLivePos);

        if (!UserLiveFeed_itemsCount[UserLiveFeedobj_UserLivePos]) {
            if (AddUser_UserHasToken()) {
                UserLiveFeedobj_Empty(UserLiveFeedobj_UserLivePos);
            } else {
                UserLiveFeedobj_HolderDiv(UserLiveFeedobj_UserLivePos, STR_NOKUSER_WARNING);
            }
        }

        UserLiveFeedobj_SetLastPosition(UserLiveFeedobj_UserLivePos);

        Sidepannel_Positions = JSON.parse(JSON.stringify(UserLiveFeed_idObject[UserLiveFeedobj_UserLivePos]));
        if (Sidepannel_Positions.hasOwnProperty(Main_values.UserSidePannel_LastPositionId)) {
            Sidepannel_PosFeed = Sidepannel_Positions[Main_values.UserSidePannel_LastPositionId];
        } else {
            Sidepannel_FindClosest();
        }

        Sidepannel_PreloadImgs();
        UserLiveFeed_loadDataSuccessFinish(UserLiveFeedobj_UserLivePos);

        if (Settings_notification_check_any_enable()) OSInterface_RunNotificationService();
    }, 25);
}

function UserLiveFeedobj_SetLastPosition(pos) {
    var total = UserLiveFeed_GetSize(pos);

    if (UserLiveFeed_idObject[pos].hasOwnProperty(Main_values.UserLiveFeed_LastPositionId[pos])) {
        UserLiveFeed_FeedPosY[pos] = UserLiveFeed_idObject[pos][Main_values.UserLiveFeed_LastPositionId[pos]];
    } else if (Main_values.UserLiveFeed_LastPosition[pos] && total) {
        var i = Main_values.UserLiveFeed_LastPosition[pos];

        for (i; i >= 0; i--) {
            if (UserLiveFeed_cell[pos][i]) {
                UserLiveFeed_FeedPosY[pos] = i;
                break;
            }
        }
    }

    //There is max total loaded positions, the scroll function only works well if there is at least 4 ahead
    //Give 5 to make things work
    if (UserLiveFeed_obj[pos].HasMore && UserLiveFeed_FeedPosY[pos] > total - 5 && total - 5 >= 0) {
        UserLiveFeed_FeedPosY[pos] = total - 5;
    }
}

function UserLiveFeedobj_loadDataBaseLiveSuccess(responseText, pos, game) {
    var responseObj = JSON.parse(responseText),
        itemsCount = UserLiveFeed_itemsCount[pos],
        response = responseObj[UserLiveFeed_obj[pos].StreamType],
        total;

    if (pos === UserLiveFeedobj_FeaturedPos) {
        var hasData = responseObj.data && responseObj.data.featuredStreams;

        response = hasData ? responseObj.data.featuredStreams : [];
    } else if (UserLiveFeed_obj[pos].useHelix) {
        UserLiveFeed_obj[pos].cursor = responseObj.pagination.cursor;

        if (!UserLiveFeed_obj[pos].cursor || UserLiveFeed_obj[pos].cursor === '') {
            UserLiveFeed_obj[pos].dataEnded = true;
        }
    } else {
        total = responseObj._total;
    }

    if (game) {
        if (UserLiveFeed_obj[pos].data[game]) {
            UserLiveFeed_obj[pos].data[game].push.apply(UserLiveFeed_obj[pos].data[game], response);
        } else {
            UserLiveFeedobj_backupStartObj(pos, game);

            UserLiveFeed_obj[pos].data[game] = response;
            UserLiveFeed_obj[pos].backup[game].lastRefresh = new Date().getTime();
            UserLiveFeed_obj[pos].backup[game].ContentLang = Main_ContentLang;
        }

        UserLiveFeed_obj[pos].backup[game].data = JSON.parse(JSON.stringify(UserLiveFeed_obj[pos].data[game]));
    }

    UserLiveFeedobj_loadDataBaseLiveSuccessEnd(response, total, pos, itemsCount, game);
}

function UserLiveFeedobj_loadDataBaseLiveSuccessEnd(response, total, pos, itemsCount, game) {
    var response_items = response.length,
        stream,
        id,
        mArray,
        i = 0,
        isHistory = pos === UserLiveFeedobj_UserHistoryPos,
        isFeatured = pos === UserLiveFeedobj_FeaturedPos;

    if (response_items) {
        if (isFeatured) {
            var sorting = Settings_Obj_default('live_feed_sort');

            var sorting_type1 = UserLiveFeedobj_FeedFeatureSort[sorting][0],
                sorting_type2 = UserLiveFeedobj_FeedFeatureSort[sorting][1],
                sorting_direction = UserLiveFeedobj_FeedFeatureSort[sorting][2];

            if (sorting_direction) {
                //A-Z
                if (sorting_type1) {
                    response.sort(function (a, b) {
                        //a or b stream may be null
                        if (!a || !b || !a.stream || !b.stream || !a.stream[sorting_type1] || b.stream[sorting_type1]) {
                            return 0;
                        }
                        if (a.stream[sorting_type1][sorting_type2] < b.stream[sorting_type1][sorting_type2]) {
                            return -1;
                        }
                        if (a.stream[sorting_type1][sorting_type2] > b.stream[sorting_type1][sorting_type2]) {
                            return 1;
                        }
                        return 0;
                    });
                } else {
                    response.sort(function (a, b) {
                        //a or b stream may be null
                        if (!a || !b || !a.stream || !b.stream) {
                            return 0;
                        }
                        if (a.stream[sorting_type2] < b.stream[sorting_type2]) {
                            return -1;
                        }
                        if (a.stream[sorting_type2] > b.stream[sorting_type2]) {
                            return 1;
                        }
                        return 0;
                    });
                }
            } else {
                //Z-A
                if (sorting_type1) {
                    response.sort(function (a, b) {
                        //a or b stream may be null
                        if (!a || !b || !a.stream || !b.stream || !a.stream[sorting_type1] || b.stream[sorting_type1]) {
                            return 0;
                        }
                        if (a.stream[sorting_type1][sorting_type2] > b.stream[sorting_type1][sorting_type2]) {
                            return -1;
                        }
                        if (a.stream[sorting_type1][sorting_type2] < b.stream[sorting_type1][sorting_type2]) {
                            return 1;
                        }

                        return 0;
                    });
                } else {
                    response.sort(function (a, b) {
                        //a or b stream may be null
                        if (!a || !b || !a.stream || !b.stream) {
                            return 0;
                        }
                        if (a.stream[sorting_type2] > b.stream[sorting_type2]) {
                            return -1;
                        }
                        if (a.stream[sorting_type2] < b.stream[sorting_type2]) {
                            return 1;
                        }
                        return 0;
                    });
                }
            }
        }
        var useHelix = UserLiveFeed_obj[pos].useHelix;

        for (i; i < response_items; i++) {
            if (isFeatured || isHistory) {
                stream = response[i];

                //stream or stream.stream may be null
                if (!stream || !stream.stream || !stream.stream.broadcaster) {
                    continue;
                }

                id = stream.stream.broadcaster.id;
            } else {
                stream = UserLiveFeed_obj[pos].cell(response[i]);
                id = useHelix ? stream.user_id : stream.channel._id;
            }

            if (!UserLiveFeed_idObject[pos][id] && (isFeatured || isHistory || ScreensObj_CheckIsMature(stream))) {
                mArray = isFeatured || isHistory ? ScreensObj_LiveQueryCellArray(stream) : ScreensObj_LiveCellArray(stream);

                if (
                    isHistory ||
                    Screens_isNotBlocked(
                        mArray[14],
                        pos === UserLiveFeedobj_CurrentGamePos ? null : mArray[18],
                        pos === UserLiveFeedobj_UserAGamesPos
                    )
                ) {
                    UserLiveFeed_idObject[pos][id] = itemsCount;
                    UserLiveFeed_cell[pos][itemsCount] = UserLiveFeedobj_CreatFeed(pos, itemsCount, pos + '_' + itemsCount, mArray);
                    itemsCount++;
                }
            }
        }
    }

    UserLiveFeed_itemsCount[pos] = itemsCount;

    UserLiveFeedobj_loadDataBaseLiveSuccessFinish(pos, total, response_items);

    if (response_items && game) {
        UserLiveFeedobj_loadDataBaseLiveBackup(pos, game);
    }
}

function UserLiveFeedobj_backupStartObj(pos, game) {
    if (!UserLiveFeed_obj[pos].backup[game]) {
        UserLiveFeed_obj[pos].backup[game] = {};
    }
}

function UserLiveFeedobj_loadDataBaseLiveBackup(pos, game) {
    UserLiveFeedobj_backupStartObj(pos, game);

    UserLiveFeed_obj[pos].backup[game].idObject = JSON.parse(JSON.stringify(UserLiveFeed_idObject[pos]));
    UserLiveFeed_obj[pos].backup[game].DataObj = JSON.parse(JSON.stringify(UserLiveFeed_DataObj[pos]));
    UserLiveFeed_obj[pos].backup[game].cell = Main_Slice(UserLiveFeed_cell[pos]);
}

function UserLiveFeedobj_loadDataBaseLiveSuccessFinish(pos, total, response_items) {
    if (UserLiveFeed_obj[pos].HasMore) {
        UserLiveFeed_obj[pos].offset = UserLiveFeed_cell[pos].length;
        UserLiveFeed_obj[pos].MaxOffset = total;

        if (!response_items) {
            UserLiveFeed_obj[pos].dataEnded = true;
        } else if (UserLiveFeed_obj[pos].MaxOffset === null || typeof UserLiveFeed_obj[pos].MaxOffset === 'undefined') {
            if (response_items < 90) {
                UserLiveFeed_obj[pos].dataEnded = true;
            }
        } else {
            if (UserLiveFeed_obj[pos].offset >= total) UserLiveFeed_obj[pos].dataEnded = true;
        }
    } else {
        UserLiveFeedobj_AddBanner(pos);
    }

    if (!UserLiveFeed_itemsCount[pos]) {
        if (
            Settings_Obj_default('loadAll_lang') &&
            UserLiveFeed_obj[pos].hasAllLang &&
            !UserLiveFeed_obj[pos].LoadAllLangForced &&
            Main_ContentLang !== ''
        ) {
            UserLiveFeed_obj[pos].cursor = null;
            UserLiveFeed_obj[pos].load(true);
            return;
        } else {
            UserLiveFeedobj_Empty(pos);
        }
    }

    if (UserLiveFeed_obj[pos].loadingMore) {
        UserLiveFeed_obj[pos].loadingMore = false;

        if (pos === UserLiveFeed_FeedPosX) {
            UserLiveFeed_CounterDialog(UserLiveFeed_FeedPosY[pos], UserLiveFeed_itemsCount[pos]);
        }
    } else {
        Main_setTimeout(function () {
            UserLiveFeedobj_SetLastPosition(pos);

            UserLiveFeed_loadDataSuccessFinish(pos);
        }, 25);
    }

    if (UserLiveFeed_obj[pos].LoadAllLangForced && UserLiveFeed_isPreviewShowing() && pos === UserLiveFeed_FeedPosX) {
        Play_showWarningMiddleDialog(STR_LOAD_ALL_LANG_WARNING, 3000);
    }
}

function UserLiveFeedobj_AddBanner() {
    return null;
}

//Base game fun
function UserLiveFeedobj_loadDataBaseGamesSuccess(responseText, pos, type) {
    var responseObj = JSON.parse(responseText),
        itemsCount = UserLiveFeed_itemsCount[pos],
        response = responseObj[type],
        total,
        hasData;

    if (pos === UserLiveFeedobj_UserGamesPos) {
        hasData = responseObj.data && responseObj.data.user && responseObj.data.user.followedGames && responseObj.data.user.followedGames.nodes;

        response = hasData ? response.user.followedGames.nodes : [];
    } else if (UserLiveFeed_obj[pos].isQuery) {
        hasData = responseObj.data && responseObj.data.games && responseObj.data.games.edges;

        if (hasData) {
            UserLiveFeed_obj[pos].dataEnded = !responseObj.data.games.pageInfo.hasNextPage;

            response = responseObj.data.games.edges;

            UserLiveFeed_obj[pos].cursor = response && response && response.length ? response[response.length - 1].cursor : null;

            var i = 0,
                len = response.length;

            for (i; i < len; i++) {
                response[i] = response[i].node;
            }
        } else {
            UserLiveFeed_obj[pos].dataEnded = true;
            UserLiveFeed_obj[pos].cursor = null;
        }
    }

    UserLiveFeedobj_loadDataGamesSuccessEnd(response, total, pos, itemsCount);
}

function UserLiveFeedobj_loadDataGamesSuccessEnd(response, total, pos, itemsCount) {
    var response_items = response.length,
        cell,
        game,
        i = 0,
        isUserGames = pos === UserLiveFeedobj_UserGamesPos;

    if (response_items) {
        if (isUserGames) {
            response.sort(function (a, b) {
                if (!a || !b) {
                    return 0;
                }
                if (a.displayName < b.displayName) {
                    return -1;
                }
                if (a.displayName > b.displayName) {
                    return 1;
                }
                return 0;
            });
        }

        for (i; i < response_items; i++) {
            cell = response[i];
            game = cell;
            if (!game) {
                continue;
            }
            var id_cell = game.id;
            var isNotBlocked = Screens_isNotBlocked(null, id_cell, isUserGames);

            if (!UserLiveFeed_idObject[pos].hasOwnProperty(id_cell) && isNotBlocked) {
                UserLiveFeed_idObject[pos][id_cell] = itemsCount;

                UserLiveFeed_cell[pos][itemsCount] = UserLiveFeedobj_CreatGameFeed(pos, itemsCount, pos + '_' + itemsCount, [
                    game.displayName, //0
                    (cell.channelsCount ? Main_formatNumber(cell.channelsCount) : 0) +
                        STR_SPACE_HTML +
                        STR_CHANNELS +
                        STR_BR +
                        STR_FOR +
                        (cell.viewersCount ? Main_formatNumber(cell.viewersCount) : 0) +
                        STR_SPACE_HTML +
                        Main_GetViewerStrings(cell.viewersCount ? cell.viewersCount : 0), //1
                    id_cell, //2
                    game.boxArtURL //3
                ]);

                itemsCount++;
            }
        }
    } else UserLiveFeedobj_Empty(pos);

    UserLiveFeed_itemsCount[pos] = itemsCount;

    if (UserLiveFeed_obj[pos].loadingMore) {
        UserLiveFeed_obj[pos].loadingMore = false;
        if (pos === UserLiveFeed_FeedPosX) UserLiveFeed_CounterDialog(UserLiveFeed_FeedPosY[pos], UserLiveFeed_itemsCount[pos]);
    } else {
        Main_setTimeout(function () {
            UserLiveFeedobj_SetLastPosition(pos);

            UserLiveFeed_loadDataSuccessFinish(pos);
        }, 25);
    }
}

function UserLiveFeedobj_CheckOffset(pos) {
    if (
        UserLiveFeed_obj[pos].offset >= 900 ||
        (UserLiveFeed_obj[pos].MaxOffset !== null &&
            typeof UserLiveFeed_obj[pos].MaxOffset !== 'undefined' &&
            UserLiveFeed_obj[pos].offset &&
            UserLiveFeed_obj[pos].offset + 100 > UserLiveFeed_obj[pos].MaxOffset)
    ) {
        UserLiveFeed_obj[pos].dataEnded = true;
    }
}

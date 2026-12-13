/*
 * SmartTwitchTV - Feed user VODs and VOD history sections
 * Split from UserLiveFeedobj.js (behaviour unchanged, functions stay global).
 */

function UserLiveFeedobj_ShowUserVod() {
    UserLiveFeedobj_SetBottomText(UserLiveFeedobj_UserVodPos - 2);

    if (AddUser_UserIsSet()) {
        UserLiveFeedobj_ShowFeedCheck(UserLiveFeedobj_UserVodPos, UserLiveFeedobj_VodFeedOldUserName !== AddUser_UsernameArray[0].name);
        UserLiveFeedobj_VodFeedOldUserName = AddUser_UsernameArray[0].name;
    }
}

function UserLiveFeedobj_HideUserVod() {
    UserLiveFeed_CheckIfIsLiveSTop();
    UserLiveFeed_obj[UserLiveFeedobj_UserVodPos].div.classList.add('hide');
}

function UserLiveFeedobj_UserVod() {
    if (!UserLiveFeed_obj[UserLiveFeedobj_UserVodPos].loadingMore) UserLiveFeedobj_StartDefault(UserLiveFeedobj_UserVodPos);
    UserLiveFeedobj_loadUserVod();
}

function UserLiveFeedobj_loadUserVod() {
    UserLiveFeedobj_loadUserVodGet();
}

function UserLiveFeedobj_loadUserVodGet() {
    FullxmlHttpGet(
        PlayClip_BaseUrl,
        Main_OAuth_User_Headers,
        UserLiveFeedobj_loadUserVodGetEnd,
        noop_fun,
        UserLiveFeedobj_UserVodPos,
        UserLiveFeedobj_UserVodPos, //checkResult
        'POST', //Method, null for get
        userVodQuery
            .replace('%x', 'ARCHIVE')
            .replace('%t', 'TIME')
            .replace(
                '%y',
                UserLiveFeed_obj[UserLiveFeedobj_UserVodPos].cursor ? 'after: \\"' + UserLiveFeed_obj[UserLiveFeedobj_UserVodPos].cursor + '\\",' : ''
            )
    );
}

function UserLiveFeedobj_loadUserVodGetEnd(xmlHttp) {
    //Main_Log('UserLiveFeedobj_loadUserVodGetEnd ' + xmlHttp.status);
    if (xmlHttp.status === 200) {
        UserLiveFeedobj_loadDataBaseVodSuccess(xmlHttp.responseText, UserLiveFeedobj_UserVodPos);
    } else if (UserLiveFeed_token && (xmlHttp.status === 401 || xmlHttp.status === 403)) {
        //token expired
        //Token has change or because is new or because it is invalid because user delete in twitch settings
        // so callbackFuncOK and callbackFuncNOK must be the same to recheck the token

        if (AddUser_UserHasToken()) {
            AddCode_validateToken(0);
        }

        UserLiveFeedobj_loadDataError(UserLiveFeedobj_UserVodPos);
    } else {
        UserLiveFeedobj_loadDataError(UserLiveFeedobj_UserVodPos);
    }
}

function UserLiveFeedobj_loadDataBaseVodSuccess(responseText, pos) {
    var response = JSON.parse(responseText),
        response_items,
        id,
        mArray,
        i = 0,
        itemsCount = UserLiveFeed_itemsCount[pos],
        hasData =
            response.data && response.data.currentUser && response.data.currentUser.followedVideos && response.data.currentUser.followedVideos.edges;

    if (hasData) {
        if (UserLiveFeed_obj[pos].HasMore) {
            UserLiveFeed_obj[pos].dataEnded = !response.data.currentUser.followedVideos.pageInfo.hasNextPage;
        }

        response = response.data.currentUser.followedVideos.edges;
        response_items = response.length;

        UserLiveFeed_obj[pos].cursor = response && response && response.length ? response[response.length - 1].cursor : null;

        for (i; i < response_items; i++) {
            mArray = ScreensObj_VodCellArray(response[i].node, true, response[i].node.game.id, response[i].node.game.displayName);
            id = mArray[7];

            if (!UserLiveFeed_idObject[pos].hasOwnProperty(id)) {
                UserLiveFeed_idObject[pos][id] = itemsCount;

                UserLiveFeed_cell[pos][itemsCount] = UserLiveFeedobj_CreateVodFeed(pos, itemsCount, pos + '_' + itemsCount, mArray);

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

//User VOD history
function UserLiveFeedobj_ShowUserVodHistory() {
    UserLiveFeedobj_SetBottomText(UserLiveFeedobj_UserVodHistoryPos - 2);

    if (AddUser_UserIsSet()) {
        UserLiveFeedobj_ShowFeedCheck(UserLiveFeedobj_UserVodHistoryPos, true);
    }
}

function UserLiveFeedobj_HideUserVodHistory() {
    UserLiveFeed_CheckIfIsLiveSTop();
    UserLiveFeed_obj[UserLiveFeedobj_UserVodHistoryPos].div.classList.add('hide');
}

function UserLiveFeedobj_UserVodHistory() {
    UserLiveFeedobj_StartDefault(UserLiveFeedobj_UserVodHistoryPos);

    var array = Main_values_History_data[AddUser_UsernameArray[0].id].vod;

    array.sort(function (a, b) {
        return a.date > b.date ? -1 : a.date < b.date ? 1 : 0;
    });

    var pos = UserLiveFeedobj_UserVodHistoryPos,
        response = JSON.parse(JSON.stringify(array.slice(0, 100))), // first 100 only
        len = response.length,
        response_items = Math.min(len, 100),
        cell,
        id,
        i = 0,
        itemsCount = UserLiveFeed_itemsCount[pos];

    if (response_items) {
        for (i; i < response_items; i++) {
            cell = response[i];
            id = cell.data[7];

            if (!UserLiveFeed_idObject[pos].hasOwnProperty(id)) {
                UserLiveFeed_idObject[pos][id] = itemsCount;

                UserLiveFeed_cell[pos][itemsCount] = UserLiveFeedobj_CreateVodFeed(
                    pos,
                    itemsCount,
                    pos + '_' + itemsCount,
                    cell.data,
                    cell.date,
                    cell.watched
                );

                itemsCount++;
            }
        }

        if (!itemsCount) UserLiveFeedobj_Empty(pos);
    } else UserLiveFeedobj_Empty(pos);

    UserLiveFeed_itemsCount[pos] = itemsCount;

    UserLiveFeedobj_SetLastPosition(pos);

    UserLiveFeed_loadDataSuccessFinish(pos);
}

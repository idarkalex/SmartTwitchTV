/*
 * SmartTwitchTV - Feed history section: lives history loading
 * Split from UserLiveFeedobj.js (behaviour unchanged, functions stay global).
 */

//Live history start
function UserLiveFeedobj_HideHistory() {
    UserLiveFeed_CheckIfIsLiveSTop();
    UserLiveFeed_obj[UserLiveFeedobj_UserHistoryPos].div.classList.add('hide');
}

function UserLiveFeedobj_ShowHistory() {
    UserLiveFeedobj_SetBottomText(UserLiveFeedobj_UserHistoryPos - 1);

    if (AddUser_UserIsSet()) {
        UserLiveFeedobj_ShowFeedCheck(UserLiveFeedobj_UserHistoryPos);
    }
}

function UserLiveFeedobj_History() {
    var array = Main_values_History_data[AddUser_UsernameArray[0].id].live,
        pos = UserLiveFeedobj_UserHistoryPos,
        i = 0,
        len = array.length,
        idsObj = {},
        objArray = [],
        idsArray = [];

    UserLiveFeedobj_StartDefault(pos);

    // Sort by date descending
    array.sort(function (a, b) {
        return a.date > b.date ? -1 : a.date < b.date ? 1 : 0;
    });

    // Get unique items by ID (up to 100)
    for (i; i < len; i++) {
        //keep original if exist as it has lower date
        idsObj[array[i].data[14]] = idsObj[array[i].data[14]] ? idsObj[array[i].data[14]] : array[i];

        if (Object.keys(idsObj).length === 100) {
            break;
        }
    }

    // Convert object to array
    for (var key in idsObj) {
        if (idsObj.hasOwnProperty(key)) {
            objArray.push(idsObj[key]);
        }
    }

    // Sort array by date descending
    objArray.sort(function (a, b) {
        return a.date > b.date ? -1 : a.date < b.date ? 1 : 0;
    });

    // Extract IDs into array (ES5 compatible)
    for (i = 0; i < objArray.length; i++) {
        idsArray.push(objArray[i].data[14]);
    }

    var ids = JSON.stringify(idsArray).replace(/"/g, '\\"');

    if (idsArray.length) {
        UserLiveFeedobj_HistoryGetLives(ids, pos);
        return;
    }

    UserLiveFeedobj_Empty(pos);

    UserLiveFeed_itemsCount[pos] = 0;

    UserLiveFeedobj_SetLastPosition(pos);

    UserLiveFeed_loadDataSuccessFinish(pos);
}

function UserLiveFeedobj_HistoryGetLives(ids, pos) {
    FullxmlHttpGet(
        PlayClip_BaseUrl,
        Main_OAuth_User_Headers,
        UserLiveFeedobj_HistoryGetLivesEnd,
        noop_fun,
        pos,
        pos, //checkResult
        'POST', //Method, null for get
        userLiveByIdsQuery.replace('%a', ids)
    );
}

function UserLiveFeedobj_HistoryGetLivesEnd(resultObj) {
    if (resultObj.status === 200) {
        UserLiveFeedobj_HistoryGetLiveSuccess(resultObj.responseText);
    } else {
        UserLiveFeedobj_loadDataError(UserLiveFeedobj_UserHistoryPos);
    }
}

function UserLiveFeedobj_HistoryGetLiveSuccess(responseText) {
    var pos = UserLiveFeedobj_UserHistoryPos,
        responseObj = JSON.parse(responseText),
        response = [],
        hasData = responseObj.data && responseObj.data.users;

    if (hasData) {
        UserLiveFeed_obj[pos].dataEnded = true;

        var i = 0,
            len = responseObj.data.users.length;

        for (i; i < len; i++) {
            if (responseObj.data.users[i] && responseObj.data.users[i].stream) {
                response.push(responseObj.data.users[i]);
            }
        }
    } else {
        UserLiveFeed_obj[pos].dataEnded = true;
        UserLiveFeed_obj[pos].cursor = null;
    }

    UserLiveFeed_itemsCount[pos] = 0;

    UserLiveFeedobj_loadDataBaseLiveSuccessEnd(response, response.length, pos, UserLiveFeed_itemsCount[pos]);
}

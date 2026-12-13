/*
 * SmartTwitchTV - Feed sections: live, featured and current game
 * Split from UserLiveFeedobj.js (behaviour unchanged, functions stay global).
 */

//Live Start
function UserLiveFeedobj_Live() {
    if (!UserLiveFeed_obj[UserLiveFeedobj_LivePos].loadingMore) UserLiveFeedobj_StartDefault(UserLiveFeedobj_LivePos);
    UserLiveFeedobj_loadLive();
}

function UserLiveFeedobj_loadLive() {
    var key = Main_Live,
        pos = UserLiveFeedobj_LivePos;

    if (
        UserLiveFeed_obj[pos].neverLoaded &&
        ScreenObj[key].data &&
        UserLiveFeed_obj[pos].CheckContentLang &&
        !Main_A_equals_B(UserLiveFeed_obj[pos].ContentLang, Main_ContentLang)
    ) {
        UserLiveFeedobj_loadDataBaseLiveSuccessEnd(ScreenObj[key].data.slice(0, 100), null, pos, UserLiveFeed_itemsCount[pos]);
    } else {
        UserLiveFeedobj_BaseLoad(
            Main_helix_api +
                'streams?first=' +
                Main_ItemsLimitMax +
                (UserLiveFeed_obj[pos].cursor ? '&after=' + UserLiveFeed_obj[pos].cursor : '') +
                (Main_ContentLang !== '' ? '&language=' + Main_ContentLang : ''),
            UserLiveFeedobj_loadDataLiveSuccess,
            true,
            pos
        );
    }
    UserLiveFeed_obj[pos].neverLoaded = false;
}

function UserLiveFeedobj_LiveCell(cell) {
    return cell;
}

function UserLiveFeedobj_loadDataLiveSuccess(responseText) {
    UserLiveFeedobj_loadDataBaseLiveSuccess(responseText, UserLiveFeedobj_LivePos);
}

function UserLiveFeedobj_ShowLive() {
    UserLiveFeedobj_SetBottomText(UserLiveFeedobj_LivePos - 1);

    UserLiveFeedobj_ShowFeedCheck(UserLiveFeedobj_LivePos);
}

function UserLiveFeedobj_HideLive() {
    UserLiveFeed_CheckIfIsLiveSTop();
    UserLiveFeed_obj[UserLiveFeedobj_LivePos].div.classList.add('hide');
}

//Featured Start
function UserLiveFeedobj_Featured(LoadAllLangForced) {
    UserLiveFeedobj_StartDefault(UserLiveFeedobj_FeaturedPos);
    UserLiveFeed_obj[UserLiveFeedobj_FeaturedPos].LoadAllLangForced = LoadAllLangForced;

    UserLiveFeedobj_loadFeatured();
}

function UserLiveFeedobj_loadFeatured() {
    var key = Main_Featured,
        pos = UserLiveFeedobj_FeaturedPos;

    if (
        UserLiveFeed_obj[pos].neverLoaded &&
        ScreenObj[key].data &&
        UserLiveFeed_obj[pos].CheckContentLang &&
        !Main_A_equals_B(UserLiveFeed_obj[pos].ContentLang, Main_ContentLang)
    ) {
        UserLiveFeedobj_loadDataBaseLiveSuccessEnd(ScreenObj[key].data.slice(0, 100), null, pos, UserLiveFeed_itemsCount[pos]);
    } else {
        var lang = Main_ContentLang !== '' && !UserLiveFeed_obj[pos].LoadAllLangForced ? ',language:\\"' + Main_ContentLang + '\\"' : '';

        FullxmlHttpGet(
            PlayClip_BaseUrl,
            Play_base_backup_headers_Array,
            UserLiveFeedobj_loadDataFeaturedSuccess,
            noop_fun,
            UserLiveFeedobj_FeaturedPos,
            UserLiveFeedobj_FeaturedPos, //checkResult
            'POST', //Method, null for get
            featuredQuery.replace('%m', Settings_value.enable_mature.defaultValue ? 'true' : 'false').replace('%x', lang)
        );
    }

    UserLiveFeed_obj[pos].neverLoaded = false;
}

function UserLiveFeedobj_FeaturedCell(cell) {
    return cell.stream;
}

function UserLiveFeedobj_loadDataFeaturedSuccess(resultObj) {
    if (resultObj.status === 200) {
        UserLiveFeedobj_loadDataBaseLiveSuccess(resultObj.responseText, UserLiveFeedobj_FeaturedPos, 'data');
    } else {
        UserLiveFeedobj_loadDataError(UserLiveFeedobj_FeaturedPos);
    }
}

function UserLiveFeedobj_ShowFeatured() {
    UserLiveFeedobj_SetBottomText(UserLiveFeedobj_FeaturedPos - 1);

    UserLiveFeedobj_ShowFeedCheck(UserLiveFeedobj_FeaturedPos);
}

function UserLiveFeedobj_HideFeatured() {
    UserLiveFeed_CheckIfIsLiveSTop();
    UserLiveFeed_obj[UserLiveFeedobj_FeaturedPos].div.classList.add('hide');
}

//Current game Start
function UserLiveFeedobj_CurrentGame(LoadAllLangForced) {
    if (!UserLiveFeed_obj[UserLiveFeedobj_CurrentGamePos].loadingMore) {
        UserLiveFeedobj_StartDefault(UserLiveFeedobj_CurrentGamePos);
    }
    UserLiveFeed_obj[UserLiveFeedobj_CurrentGamePos].LoadAllLangForced = LoadAllLangForced;

    UserLiveFeedobj_loadCurrentGame();
}

function UserLiveFeedobj_loadCurrentGame() {
    UserLiveFeedobj_CurrentGameName = Play_data.data[18];

    var game = UserLiveFeedobj_CurrentGameName,
        pos = UserLiveFeedobj_CurrentGamePos;

    if (
        game &&
        !UserLiveFeed_itemsCount[pos] &&
        !UserLiveFeed_obj[pos].isReloadScreen &&
        !UserLiveFeed_obj[pos].LoadAllLangForced &&
        UserLiveFeedobj_CheckBackupData(pos, game)
    ) {
        UserLiveFeedobj_oldGameDataLoad(pos, game);
    } else {
        if (!UserLiveFeed_itemsCount[pos] || UserLiveFeed_obj[pos].isReloadScreen) {
            UserLiveFeedobj_backupStartObj(pos, game);

            UserLiveFeed_obj[pos].data[game] = null;
            UserLiveFeed_obj[pos].backup[game].cell = null;
        }

        if (Play_data.data[18]) {
            UserLiveFeedobj_loadCurrentGameGetGames();
        } else {
            UserLiveFeedobj_loadCurrentGameGetGameId();
        }
    }

    UserLiveFeed_obj[pos].isReloadScreen = false;
}

function UserLiveFeedobj_CheckBackupData(pos, game) {
    return (
        UserLiveFeed_obj[pos] &&
        UserLiveFeed_obj[pos].backup[game] &&
        UserLiveFeed_obj[pos].backup[game].data &&
        UserLiveFeed_obj[pos].backup[game].data.length &&
        UserLiveFeed_obj[pos].backup[game].ContentLang === Main_ContentLang &&
        (!Settings_Obj_default('auto_refresh_screen') ||
            new Date().getTime() < UserLiveFeed_obj[pos].backup[game].lastRefresh + Settings_GetAutoRefreshTimeout())
    );
}

function UserLiveFeedobj_loadCurrentGameGetGames() {
    var pos = UserLiveFeedobj_CurrentGamePos;

    var lang = Main_ContentLang !== '' && !UserLiveFeed_obj[pos].LoadAllLangForced ? '&language=' + Main_ContentLang : '';

    UserLiveFeedobj_BaseLoad(
        Main_helix_api +
            'streams?game_id=' +
            Play_data.data[18] +
            '&first=' +
            Main_ItemsLimitMax +
            (UserLiveFeed_obj[pos].cursor ? '&after=' + UserLiveFeed_obj[pos].cursor : '') +
            lang,
        UserLiveFeedobj_loadDataCurrentGameSuccess,
        true,
        pos
    );
}

function UserLiveFeedobj_loadCurrentGameGetGameId() {
    var theUrl = Main_helix_api + 'games?name=' + Play_data.data[3];

    UserLiveFeedobj_BaseLoad(theUrl, UserLiveFeedobj_loadCurrentGameGetGamesSuccess, true, UserLiveFeedobj_CurrentGamePos);
}

function UserLiveFeedobj_loadCurrentGameGetGamesSuccess(responseText) {
    var response = JSON.parse(responseText);

    if (response.data && response.data.length) {
        Play_data.data[18] = response.data[0].id;
        UserLiveFeedobj_loadCurrentGameGetGames();
    } else {
        UserLiveFeedobj_loadDataError(UserLiveFeedobj_CurrentGamePos);
    }
}

function UserLiveFeedobj_oldGameDataLoad(pos, game) {
    UserLiveFeed_lastRefresh[pos] = UserLiveFeed_obj[pos].backup[game].lastRefresh;
    UserLiveFeed_obj[pos].data[game] = JSON.parse(JSON.stringify(UserLiveFeed_obj[pos].backup[game].data));

    if (UserLiveFeed_obj[pos].LastPositionGame[game]) {
        Main_values.UserLiveFeed_LastPosition[pos] = UserLiveFeed_obj[pos].LastPositionGame[game];
    }

    if (UserLiveFeed_obj[pos].backup[game].cell) {
        UserLiveFeed_idObject[pos] = JSON.parse(JSON.stringify(UserLiveFeed_obj[pos].backup[game].idObject));
        UserLiveFeed_DataObj[pos] = JSON.parse(JSON.stringify(UserLiveFeed_obj[pos].backup[game].DataObj));
        UserLiveFeed_cell[pos] = Main_Slice(UserLiveFeed_obj[pos].backup[game].cell);

        UserLiveFeed_itemsCount[pos] = UserLiveFeed_cell[pos].length;

        UserLiveFeedobj_loadDataBaseLiveSuccessFinish(pos, null, UserLiveFeed_itemsCount[pos]);
    } else {
        UserLiveFeedobj_loadDataBaseLiveSuccessEnd(UserLiveFeed_obj[pos].data[game], null, pos, UserLiveFeed_itemsCount[pos], game);
    }
}

function UserLiveFeedobj_CurrentGameCell(cell) {
    return cell;
}

function UserLiveFeedobj_loadDataCurrentGameSuccess(responseText) {
    UserLiveFeedobj_loadDataBaseLiveSuccess(responseText, UserLiveFeedobj_CurrentGamePos, UserLiveFeedobj_CurrentGameName);
}

function UserLiveFeedobj_ShowCurrentGame() {
    UserLiveFeedobj_SetBottomText(UserLiveFeedobj_CurrentGamePos - 1);

    UserLiveFeedobj_ShowFeedCheck(UserLiveFeedobj_CurrentGamePos, !Main_A_equals_B_No_Case(UserLiveFeedobj_CurrentGameName, Play_data.data[18]));
}

function UserLiveFeedobj_HideCurrentGame() {
    UserLiveFeed_CheckIfIsLiveSTop();
    UserLiveFeed_obj[UserLiveFeedobj_CurrentGamePos].div.classList.add('hide');

    UserLiveFeedobj_CurrentGameUpdateLastPositionGame();
}

function UserLiveFeedobj_CurrentGameUpdateLastPositionGame() {
    UserLiveFeed_obj[UserLiveFeedobj_CurrentGamePos].LastPositionGame[Play_data.data[18]] = UserLiveFeed_FeedPosY[UserLiveFeedobj_CurrentGamePos];
}

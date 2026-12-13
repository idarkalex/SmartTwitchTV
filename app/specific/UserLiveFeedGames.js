/*
 * SmartTwitchTV - Feed sections: user games, current user game, games and current A-game
 * Split from UserLiveFeedobj.js (behaviour unchanged, functions stay global).
 */

//User Games Start
function UserLiveFeedobj_UserGames() {
    if (!UserLiveFeed_obj[UserLiveFeedobj_UserGamesPos].loadingMore) UserLiveFeedobj_StartDefault(UserLiveFeedobj_UserGamesPos);
    UserLiveFeedobj_loadUserGames();
}

function UserLiveFeedobj_loadUserGames() {
    UserLiveFeedobj_GamesFeedOldUserName = AddUser_UsernameArray[0].name;

    FullxmlHttpGet(
        PlayClip_BaseUrl,
        Play_base_backup_headers_Array,
        UserLiveFeedobj_loadDataUserGamesSuccess,
        noop_fun,
        UserLiveFeedobj_UserGamesPos,
        UserLiveFeedobj_UserGamesPos, //checkResult
        'POST', //Method, null for get
        userGameQuery.replace('%x', AddUser_UsernameArray[0].id) //postMessage, null for get
    );
}

function UserLiveFeedobj_loadDataUserGamesSuccess(resultObj) {
    if (resultObj.status === 200) {
        UserLiveFeedobj_loadDataBaseGamesSuccess(resultObj.responseText, UserLiveFeedobj_UserGamesPos, 'data');
    } else {
        UserLiveFeedobj_loadDataError(UserLiveFeedobj_UserGamesPos);
    }
}

function UserLiveFeedobj_ShowUserGames() {
    UserLiveFeedobj_SetBottomText(UserLiveFeedobj_UserGamesPos - 1);

    if (AddUser_UserIsSet()) {
        UserLiveFeedobj_ShowFeedCheck(UserLiveFeedobj_UserGamesPos, UserLiveFeedobj_GamesFeedOldUserName !== AddUser_UsernameArray[0].name);
    }
}

function UserLiveFeedobj_HideUserGames() {
    UserLiveFeed_obj[UserLiveFeedobj_UserGamesPos].div.classList.add('hide');
}

function UserLiveFeedobj_CurrentUserAGame(LoadAllLangForced) {
    if (!UserLiveFeed_obj[UserLiveFeedobj_UserAGamesPos].loadingMore) UserLiveFeedobj_StartDefault(UserLiveFeedobj_UserAGamesPos);
    UserLiveFeed_obj[UserLiveFeedobj_UserAGamesPos].LoadAllLangForced = LoadAllLangForced;

    UserLiveFeedobj_loadCurrentUserAGame();
}

function UserLiveFeedobj_loadCurrentUserAGame() {
    UserLiveFeedobj_CurrentUserAGameName = UserLiveFeedobj_CurrentUserAGameIdEnter;

    var game = UserLiveFeedobj_CurrentUserAGameIdEnter,
        pos = UserLiveFeedobj_UserAGamesPos;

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
        var lang = Main_ContentLang !== '' && !UserLiveFeed_obj[pos].LoadAllLangForced ? '&language=' + Main_ContentLang : '';

        var URL =
            Main_helix_api +
            'streams?game_id=' +
            UserLiveFeedobj_CurrentUserAGameIdEnter +
            '&first=' +
            Main_ItemsLimitMax +
            (UserLiveFeed_obj[pos].cursor ? '&after=' + UserLiveFeed_obj[pos].cursor : '') +
            lang;

        UserLiveFeedobj_BaseLoad(URL, UserLiveFeedobj_loadDataCurrentUserGameSuccess, true, pos);
    }

    UserLiveFeed_obj[pos].isReloadScreen = false;
}

function UserLiveFeedobj_CurrentUserGameCell(cell) {
    return cell;
}

function UserLiveFeedobj_loadDataCurrentUserGameSuccess(responseText) {
    UserLiveFeedobj_loadDataBaseLiveSuccess(responseText, UserLiveFeedobj_UserAGamesPos, UserLiveFeedobj_CurrentUserAGameName);
}

function UserLiveFeedobj_ShowCurrentUserAGame() {
    UserLiveFeedobj_SetBottomText(UserLiveFeedobj_UserGamesPos - 1);

    UserLiveFeed_obj[UserLiveFeedobj_UserAGamesPos].Game_changed = !Main_A_equals_B_No_Case(
        UserLiveFeedobj_CurrentUserAGameName,
        UserLiveFeedobj_CurrentUserAGameIdEnter
    );

    if (UserLiveFeed_obj[UserLiveFeedobj_UserAGamesPos].Game_changed || !UserLiveFeedobj_CurrentUserAGameIdEnter) {
        Main_values.UserLiveFeed_LastPosition[UserLiveFeedobj_UserAGamesPos] = 0;
    }

    UserLiveFeedobj_ShowFeedCheck(UserLiveFeedobj_UserAGamesPos, UserLiveFeed_obj[UserLiveFeedobj_UserAGamesPos].Game_changed);
    Main_IconLoad('icon_feed_back', 'icon-arrow-left', STR_BACK_USER_GAMES + STR_USER + STR_SPACE_HTML + STR_GAMES);
    if (!Settings_Obj_default('hide_etc_help_text')) Main_RemoveClass('icon_feed_back', 'opacity_zero');
    Main_EventAgame(UserLiveFeedobj_CurrentUserAGameName);
}

function UserLiveFeedobj_HideCurrentUserAGame() {
    UserLiveFeed_CheckIfIsLiveSTop();
    UserLiveFeed_obj[UserLiveFeedobj_UserAGamesPos].div.classList.add('hide');

    UserLiveFeedobj_CurrentUserAGameUpdateLastPositionGame();
}

function UserLiveFeedobj_CurrentUserAGameUpdateLastPositionGame() {
    UserLiveFeed_obj[UserLiveFeedobj_UserAGamesPos].LastPositionGame[UserLiveFeedobj_CurrentUserAGameIdEnter] =
        UserLiveFeed_FeedPosY[UserLiveFeedobj_UserAGamesPos];
}

//Games Start
function UserLiveFeedobj_Games() {
    if (!UserLiveFeed_obj[UserLiveFeedobj_GamesPos].loadingMore) UserLiveFeedobj_StartDefault(UserLiveFeedobj_GamesPos);
    UserLiveFeedobj_loadGames();
}

function UserLiveFeedobj_loadGames() {
    var key = Main_games,
        pos = UserLiveFeedobj_GamesPos;

    if (UserLiveFeed_obj[pos].neverLoaded && ScreenObj[key].data) {
        UserLiveFeed_obj[UserLiveFeedobj_GamesPos].cursor = ScreenObj[key].cursor;
        UserLiveFeed_obj[UserLiveFeedobj_GamesPos].dataEnded = ScreenObj[key].dataEnded;

        UserLiveFeedobj_loadDataGamesSuccessEnd(ScreenObj[key].data.slice(0, 100), ScreenObj[key].MaxOffset, pos, UserLiveFeed_itemsCount[pos]);
    } else {
        FullxmlHttpGet(
            PlayClip_BaseUrl,
            Play_base_backup_headers_Array,
            UserLiveFeedobj_loadDataGamesSuccess,
            noop_fun,
            UserLiveFeedobj_GamesPos,
            UserLiveFeedobj_GamesPos, //checkResult
            'POST', //Method, null for get
            gamesQuery.replace(
                '%y',
                UserLiveFeed_obj[UserLiveFeedobj_GamesPos].cursor ? ', after: \\"' + UserLiveFeed_obj[UserLiveFeedobj_GamesPos].cursor + '\\"' : ''
            )
        );
    }
    UserLiveFeed_obj[pos].neverLoaded = false;
}

function UserLiveFeedobj_loadDataGamesSuccess(resultObj) {
    if (resultObj.status === 200) {
        UserLiveFeedobj_loadDataBaseGamesSuccess(resultObj.responseText, UserLiveFeedobj_GamesPos, 'data');
    } else {
        UserLiveFeedobj_loadDataError(UserLiveFeedobj_GamesPos);
    }
}

function UserLiveFeedobj_ShowGames() {
    UserLiveFeedobj_SetBottomText(UserLiveFeedobj_AGamesPos);

    UserLiveFeedobj_ShowFeedCheck(UserLiveFeedobj_GamesPos);
}

function UserLiveFeedobj_HideGames() {
    UserLiveFeed_obj[UserLiveFeedobj_GamesPos].div.classList.add('hide');
}

function UserLiveFeedobj_CurrentAGame(LoadAllLangForced) {
    if (!UserLiveFeed_obj[UserLiveFeedobj_AGamesPos].loadingMore) UserLiveFeedobj_StartDefault(UserLiveFeedobj_AGamesPos);
    UserLiveFeed_obj[UserLiveFeedobj_AGamesPos].LoadAllLangForced = LoadAllLangForced;

    UserLiveFeedobj_loadCurrentAGame();
}

function UserLiveFeedobj_loadCurrentAGame() {
    var game = UserLiveFeedobj_CurrentAGameIdEnter,
        pos = UserLiveFeedobj_AGamesPos;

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

        if (UserLiveFeedobj_CurrentAGameIdEnter) {
            UserLiveFeedobj_loadCurrentAGameGetGames();
        } else {
            UserLiveFeedobj_loadCurrentAGameGetGameId();
        }
    }

    UserLiveFeed_obj[pos].isReloadScreen = false;
}

function UserLiveFeedobj_loadCurrentAGameGetGames() {
    var pos = UserLiveFeedobj_AGamesPos;

    var lang = Main_ContentLang !== '' && !UserLiveFeed_obj[pos].LoadAllLangForced ? '&language=' + Main_ContentLang : '';

    var URL =
        Main_helix_api +
        'streams?game_id=' +
        UserLiveFeedobj_CurrentAGameIdEnter +
        '&first=' +
        Main_ItemsLimitMax +
        (UserLiveFeed_obj[pos].cursor ? '&after=' + UserLiveFeed_obj[pos].cursor : '') +
        lang;

    UserLiveFeedobj_BaseLoad(URL, UserLiveFeedobj_loadDataCurrentAGameSuccess, true, pos);
}

function UserLiveFeedobj_loadCurrentAGameGetGameId() {
    var theUrl = Main_helix_api + 'games?name=' + UserLiveFeedobj_CurrentAGameNameEnter;

    UserLiveFeedobj_BaseLoad(theUrl, UserLiveFeedobj_loadCurrentAGameGetGameIdSuccess, true, UserLiveFeedobj_AGamesPos);
}

function UserLiveFeedobj_loadCurrentAGameGetGameIdSuccess(responseText) {
    var response = JSON.parse(responseText);

    if (response.data && response.data.length) {
        UserLiveFeedobj_CurrentAGameIdEnter = response.data[0].id;
        UserLiveFeedobj_loadCurrentAGameGetGames();
    } else {
        UserLiveFeedobj_loadDataError(UserLiveFeedobj_AGamesPos);
    }
}

function UserLiveFeedobj_CurrentAGameCell(cell) {
    return cell;
}

function UserLiveFeedobj_loadDataCurrentAGameSuccess(responseText) {
    UserLiveFeedobj_loadDataBaseLiveSuccess(responseText, UserLiveFeedobj_AGamesPos, UserLiveFeedobj_CurrentAGameIdEnter);
}

function UserLiveFeedobj_ShowCurrentAGame() {
    UserLiveFeedobj_SetBottomText(UserLiveFeedobj_AGamesPos);

    UserLiveFeed_obj[UserLiveFeedobj_AGamesPos].Game_changed = !Main_A_equals_B_No_Case(
        UserLiveFeedobj_CurrentAGameName,
        UserLiveFeedobj_CurrentAGameNameEnter
    );

    if (UserLiveFeed_obj[UserLiveFeedobj_AGamesPos].Game_changed || !UserLiveFeedobj_CurrentAGameNameEnter) {
        Main_values.UserLiveFeed_LastPosition[UserLiveFeedobj_AGamesPos] = 0;
    }

    UserLiveFeedobj_ShowFeedCheck(UserLiveFeedobj_AGamesPos, UserLiveFeed_obj[UserLiveFeedobj_AGamesPos].Game_changed);

    UserLiveFeedobj_CurrentAGameName = UserLiveFeedobj_CurrentAGameNameEnter;
    Main_IconLoad('icon_feed_back', 'icon-arrow-left', STR_BACK_USER_GAMES + STR_GAMES);
    if (!Settings_Obj_default('hide_etc_help_text')) Main_RemoveClass('icon_feed_back', 'opacity_zero');
    Main_EventAgame(UserLiveFeedobj_CurrentAGameName);
}

function UserLiveFeedobj_HideCurrentAGame() {
    UserLiveFeed_CheckIfIsLiveSTop();
    UserLiveFeed_obj[UserLiveFeedobj_AGamesPos].div.classList.add('hide');

    UserLiveFeedobj_CurrentAGameUpdateLastPositionGame();
}

function UserLiveFeedobj_CurrentAGameUpdateLastPositionGame() {
    UserLiveFeed_obj[UserLiveFeedobj_AGamesPos].LastPositionGame[UserLiveFeedobj_CurrentAGameIdEnter] =
        UserLiveFeed_FeedPosY[UserLiveFeedobj_AGamesPos];
}

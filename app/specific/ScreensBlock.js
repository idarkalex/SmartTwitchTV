/*
 * SmartTwitchTV - Blocked channels/games management
 * Split from Screens.js (behaviour unchanged, functions stay global).
 */

function Screens_BlockChannel(key) {
    if (!AddUser_IsUserSet()) {
        Main_showWarningDialog(STR_BLOCK_NO_USER, 2000);
        return;
    }

    var channelId = Screens_BlockChannelGetId(key),
        channelName = Screens_BlockChannelGetName(key);

    if (!channelId) {
        Main_showWarningDialog(STR_BLOCK_NO_CHANNEL, 2000);
        return;
    }

    Screens_BlockSetDefaultObj();

    if (Screens_getChannelIsBlocked(channelId)) {
        Main_values_History_data[AddUser_UsernameArray[0].id].blocked.deleted.channel[channelId] = JSON.parse(
            JSON.stringify(Main_values_History_data[AddUser_UsernameArray[0].id].blocked.channel[channelId])
        );

        Main_values_History_data[AddUser_UsernameArray[0].id].blocked.deleted.channel[channelId].date = new Date().getTime();

        delete Main_values_History_data[AddUser_UsernameArray[0].id].blocked.channel[channelId];

        if (ScreenObj[key].screen === Main_Blocked) {
            Screens_deleteUpdateRows(key);
        }

        if (channelName) {
            Main_EventBlocked('unblocked_channel', channelName);
        }
    } else {
        if (!Main_values_History_data[AddUser_UsernameArray[0].id].blocked.channel[channelId]) {
            Main_values_History_data[AddUser_UsernameArray[0].id].blocked.channel[channelId] = {};
        }

        Main_values_History_data[AddUser_UsernameArray[0].id].blocked.channel[channelId].date = new Date().getTime();

        Main_values_History_data[AddUser_UsernameArray[0].id].blocked.channel[channelId].data = [];
        Main_values_History_data[AddUser_UsernameArray[0].id].blocked.channel[channelId].data[1] = channelId;

        if (channelName) {
            Main_values_History_data[AddUser_UsernameArray[0].id].blocked.channel[channelId].data[3] = channelName;
            Main_EventBlocked('blocked_channel', channelName);
        }

        Screens_BlockChannelUpdateInfo(channelId);

        Screens_BlockCheckDeleteChannel(key);

        delete Main_values_History_data[AddUser_UsernameArray[0].id].blocked.deleted.channel[channelId];
    }

    Main_setHistoryItem();
}

function Screens_BlockCheckDeleteChannel(key) {
    if (
        ScreenObj[key].BeforeAgame !== Main_Blocked &&
        ScreenObj[key].screen !== Main_Blocked &&
        ScreenObj[key].screen !== Main_ChannelClip &&
        ScreenObj[key].screen !== Main_ChannelVod &&
        !ScreenObj[key].IsUser
    ) {
        Screens_deleteUpdateRows(key);
    }
}

function Screens_BlockChannelGetId(key) {
    var channelId;

    if (ScreenObj[key].screenType === 2) {
        channelId = Screens_values_Play_data[2];
    } else if (ScreenObj[key].screenType === 4) {
        channelId = Screens_values_Play_data[1];
    } else {
        channelId = Screens_values_Play_data[14];
    }

    return channelId;
}

function Screens_BlockChannelGetName(key) {
    var channelName;

    if (ScreenObj[key].screenType === 4) {
        channelName = Screens_values_Play_data[3];
    } else {
        channelName = Screens_values_Play_data[6];
    }

    return channelName;
}

function Screens_BlockChannelUpdateInfo(id) {
    BaseXmlHttpGet(Main_helix_api + 'users?id=' + id, Screens_BlockChannelUpdateInfoEnd, noop_fun, 0, null, true);
}

function Screens_BlockUpdateAllIds() {
    Screens_BlockUpdateAllIdsObj(true);
    Screens_BlockUpdateAllIdsObj();
}

function Screens_BlockUpdateAllIdsObj(isChannel) {
    if (!AddUser_IsUserSet() || !Main_values_History_data[AddUser_UsernameArray[0].id].blocked) {
        return;
    }

    var ids = Object.keys(Main_values_History_data[AddUser_UsernameArray[0].id].blocked[isChannel ? 'channel' : 'game']),
        i = 0,
        len = ids.length,
        chunkSize = 100,
        chunks = [];

    for (i; i < len; i += chunkSize) {
        chunks.push(ids.slice(i, i + chunkSize));
    }

    var len_j = chunks.length,
        j = 0,
        api = isChannel ? 'users' : 'games',
        baseUrl = Main_helix_api + api + '?id=';

    for (j; j < len_j; j++) {
        Screens_BlockUpdateAllIdsObjFor(j + 1, baseUrl + chunks[j].pop() + '&id=' + chunks[j].join('&id='), isChannel);
    }
}

function Screens_BlockUpdateAllIdsObjFor(i, url, isChannel) {
    Main_setTimeout(function () {
        BaseXmlHttpGet(url, isChannel ? Screens_BlockChannelUpdateInfoEnd : Screens_BlockGameUpdateInfoEnd, noop_fun, 0, null, true);
    }, 3000 * i);
}

function Screens_BlockChannelUpdateInfoEnd(response) {
    response = JSON.parse(response);
    var blockedObj = Main_values_History_data[AddUser_UsernameArray[0].id];

    if (response.data && response.data.length && blockedObj.blocked && blockedObj.blocked.channel) {
        var array = response.data;

        var i = 0,
            len = array.length;

        for (i; i < len; i++) {
            var data = array[i];

            if (blockedObj.blocked.channel[data.id]) {
                blockedObj.blocked.channel[data.id].data = [
                    data.login,
                    data.id,
                    data.profile_image_url,
                    data.display_name,
                    data.broadcaster_type === 'partner'
                ];

                Main_setHistoryItem();
            }
        }
    }
}

function Screens_BlockGame(key) {
    if (!AddUser_IsUserSet()) {
        Main_showWarningDialog(STR_BLOCK_NO_USER, 2000);
        return;
    }

    if (ScreenObj[key].screen === Main_ChannelVod) {
        Main_HideLoadDialog();
        Main_showWarningDialog(STR_NO_GAME, 2000);
        return;
    }

    var gameId = Screens_BlockGameGetId(key),
        gameName = Screens_BlockGameGetName(key);

    if (!gameId) {
        Main_HideLoadDialog();
        Main_showWarningDialog(STR_NO_GAME, 2000);
        return;
    }

    Screens_BlockSetDefaultObj();

    if (Screens_getGameIsBlocked(gameId)) {
        Main_values_History_data[AddUser_UsernameArray[0].id].blocked.deleted.game[gameId] = JSON.parse(
            JSON.stringify(Main_values_History_data[AddUser_UsernameArray[0].id].blocked.game[gameId])
        );

        Main_values_History_data[AddUser_UsernameArray[0].id].blocked.deleted.game[gameId].date = new Date().getTime();

        delete Main_values_History_data[AddUser_UsernameArray[0].id].blocked.game[gameId];

        if (ScreenObj[key].screen === Main_Blocked) {
            Screens_deleteUpdateRows(key);
        }

        if (gameName) {
            Main_EventBlocked('unblocked_game', gameName);
        }
    } else {
        if (!Main_values_History_data[AddUser_UsernameArray[0].id].blocked.game[gameId]) {
            Main_values_History_data[AddUser_UsernameArray[0].id].blocked.game[gameId] = {};
        }

        Main_values_History_data[AddUser_UsernameArray[0].id].blocked.game[gameId].date = new Date().getTime();

        Main_values_History_data[AddUser_UsernameArray[0].id].blocked.game[gameId].data = [];
        Main_values_History_data[AddUser_UsernameArray[0].id].blocked.game[gameId].data[3] = gameId;
        Main_values_History_data[AddUser_UsernameArray[0].id].blocked.game[gameId].data[2] = '';

        if (gameName) {
            Main_values_History_data[AddUser_UsernameArray[0].id].blocked.game[gameId].data[1] = gameName;
            Main_EventBlocked('blocked_game', gameName);
        }

        Screens_BlockGameUpdateInfo(gameId);

        Screens_BlockCheckDeleteGame(key);

        delete Main_values_History_data[AddUser_UsernameArray[0].id].blocked.deleted.game[gameId];
    }

    Main_setHistoryItem();
}

function Screens_BlockCheckDeleteGame(key) {
    if (
        ScreenObj[key].screen !== Main_Blocked &&
        ScreenObj[key].screen !== Main_aGame &&
        ScreenObj[key].screen !== Main_AGameVod &&
        ScreenObj[key].screen !== Main_AGameClip &&
        !ScreenObj[key].IsUser
    ) {
        Screens_deleteUpdateRows(key);
    }
}

function Screens_BlockGameGetId(key) {
    var gameId;

    if (ScreenObj[key].screen === Main_AGameClip || ScreenObj[key].screen === Main_AGameVod) {
        gameId = ScreenObj[key].gameSelected_Id;
    } else if (ScreenObj[key].screenType === 0 || ScreenObj[key].screenType === 2) {
        gameId = Screens_values_Play_data[18];
    } else if (ScreenObj[key].screenType === 1) {
        gameId = Screens_values_Play_data[16];
    } else if (ScreenObj[key].screenType === 3) {
        gameId = Screens_values_Play_data[3];
    }

    return gameId;
}

function Screens_BlockGameGetName(key) {
    var gameName;

    if (ScreenObj[key].screen === Main_AGameClip || ScreenObj[key].screen === Main_AGameVod) {
        gameName = Main_values.Main_gameSelected;
    } else if (ScreenObj[key].screenType < 3) {
        gameName = Screens_values_Play_data[3];
    } else if (ScreenObj[key].screenType === 3) {
        gameName = Screens_values_Play_data[1];
    }

    if (!gameName && Screens_ThumbUpdateGameInfoName) {
        gameName = Screens_ThumbUpdateGameInfoName;
    }

    return gameName;
}

function Screens_BlockGameUpdateInfo(id) {
    BaseXmlHttpGet(Main_helix_api + 'games?id=' + id, Screens_BlockGameUpdateInfoEnd, noop_fun, 0, null, true);
}

function Screens_BlockGameUpdateInfoEnd(response) {
    response = JSON.parse(response);
    var blockedObj = Main_values_History_data[AddUser_UsernameArray[0].id];

    if (response.data && response.data.length && blockedObj.blocked && blockedObj.blocked.game) {
        var array = response.data;

        var i = 0,
            len = array.length;

        for (i; i < len; i++) {
            var data = array[i];

            if (blockedObj.blocked.game[data.id]) {
                blockedObj.blocked.game[data.id].data = [
                    data.box_art_url ? data.box_art_url.replace('{width}x{height}', Main_GameSize) : '', //0
                    data.name, //1
                    '', //2
                    data.id //3
                ];

                Main_setHistoryItem();
            }
        }
    }
}

function Screens_isNotBlocked(channelId, gameId, skip) {
    if (skip || Main_values.OverwriteBlock || !AddUser_IsUserSet()) {
        return 1;
    }

    var blockedObj = Main_values_History_data[AddUser_UsernameArray[0].id];

    if (!blockedObj.blocked) {
        return 1;
    }

    var isBLocked = Screens_getGameIsBlocked(gameId) || Screens_getChannelIsBlocked(channelId);

    return isBLocked ? 0 : 1;
}

function Screens_getGameIsBlocked(gameId) {
    var blockedObj = Main_values_History_data[AddUser_UsernameArray[0].id].blocked;

    return Boolean(gameId && blockedObj && blockedObj.game && blockedObj.game[gameId]);
}

function Screens_getChannelIsBlocked(channelId) {
    var blockedObj = Main_values_History_data[AddUser_UsernameArray[0].id].blocked;

    return Boolean(channelId && blockedObj && blockedObj.channel && blockedObj.channel[channelId]);
}

function Screens_BlockSetDefaultObj() {
    if (!Main_values_History_data[AddUser_UsernameArray[0].id].blocked) {
        Main_values_History_data[AddUser_UsernameArray[0].id].blocked = {
            game: {},
            channel: {}
        };
    }

    if (!Main_values_History_data[AddUser_UsernameArray[0].id].blocked.game) {
        Main_values_History_data[AddUser_UsernameArray[0].id].blocked.game = {};
    }

    if (!Main_values_History_data[AddUser_UsernameArray[0].id].blocked.channel) {
        Main_values_History_data[AddUser_UsernameArray[0].id].blocked.channel = {};
    }

    if (!Main_values_History_data[AddUser_UsernameArray[0].id].blocked.deleted) {
        Main_values_History_data[AddUser_UsernameArray[0].id].blocked.deleted = {
            game: {},
            channel: {}
        };
    }
}

function Screens_SetBlockOverwrite(key) {
    Main_values.OverwriteBlock = Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY];
    Main_SaveValuesWithTimeout();

    if (ScreenObj[key].OverwriteBlock !== Main_values.OverwriteBlock) Main_ReloadScreen();
}

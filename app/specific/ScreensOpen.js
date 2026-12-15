/*
 * SmartTwitchTV - Open screen/game/channel navigation
 * Split from Screens.js (behaviour unchanged, functions stay global).
 */

function Screens_OpenScreen() {
    if (Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY] === 8 && AddUser_UserIsSet() && !AddUser_UsernameArray[0].access_token) {
        Main_showWarningDialog(STR_NOKEY_VIDEO_WARN, 2000);
        return;
    }

    Main_ExitCurrent(Main_values.Main_Go);
    var Main_Go = Screens_ThumbOptionGOTO[Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY]];

    //reset before game to avoid issues with blocked content
    ScreenObj[Main_Go].BeforeAgame = null;

    Main_values.Main_Go = Main_Go;

    Main_ReStartScreens();
}

function Screens_OpenGame() {
    Play_data.data[3] = Screens_values_Play_data[3] !== '' ? Screens_values_Play_data[3] : '';

    if (!Screens_values_Play_data[18] || !Play_data.data[3] || Play_data.data[3] === '') {
        Screens_UpdateGameInfoSuccessError();
        return;
    }

    Main_values.Main_gameSelected_id = Screens_values_Play_data[18];
    Main_values.Main_gameSelected = Play_data.data[3];

    if (!Main_values.Main_gameSelected_id) {
        Screens_UpdateGameInfo();
    } else {
        Screens_OpenGameEnd();
    }
}

function Screens_OpenGameEnd() {
    if (!Main_values.Main_BeforeAgameisSet && Main_values.Main_Go !== Main_AGameVod && Main_values.Main_Go !== Main_AGameClip) {
        Main_values.Main_BeforeAgame =
            Main_values.Main_BeforeChannelisSet &&
            Main_values.Main_Go !== Main_ChannelContent &&
            Main_values.Main_Go !== Main_ChannelVod &&
            Main_values.Main_Go !== Main_ChannelClip
                ? Main_values.Main_BeforeChannel
                : Main_values.Main_Go;

        Main_values.Main_BeforeAgameisSet = true;
    }

    Main_ExitCurrent(Main_values.Main_Go);

    ScreenObj[Main_aGame].BeforeAgame = Main_values.Main_Go;

    Main_values.Main_Go = Main_aGame;

    Main_ReStartScreens();
}

function Screens_OpenChannel(key) {
    if (!ScreenObj[key]) return false;
    return Screens_OpenChannelData(Screens_values_Play_data, ScreenObj[key].screenType);
}

function Screens_OpenChannelData(data, screenType) {
    if (!data || !data.length) return false;
    if (screenType !== 0 && screenType !== 1 && screenType !== 2) return false;

    var channelId, channelDisplayName;

    if (screenType < 2) {
        channelId = data[14];
        channelDisplayName = data[1];

        if (!channelId || !channelDisplayName) return false;
    } else {
        channelId = data[2];
        channelDisplayName = data[4];

        if (!channelId || !channelDisplayName) return false;
    }

    if (!Main_values.Main_BeforeChannelisSet && Main_values.Main_Go !== Main_ChannelVod && Main_values.Main_Go !== Main_ChannelClip) {
        Main_values.Main_BeforeChannel =
            Main_values.Main_BeforeAgameisSet && Main_values.Main_Go !== Main_aGame ? Main_values.Main_BeforeAgame : Main_values.Main_Go;
        Main_values.Main_BeforeChannelisSet = true;
    }

    if (screenType < 2) {
        Main_values.Main_selectedChannel_id = channelId;

        Main_values.Play_isHost = Main_A_includes_B(channelDisplayName, STR_USER_HOSTED_BY);

        if (Main_values.Play_isHost) {
            Main_values.Main_selectedChannelDisplayname = channelDisplayName.split(STR_USER_HOSTED_BY)[0];
        } else Main_values.Main_selectedChannelDisplayname = channelDisplayName;
    } else {
        Main_values.Main_selectedChannel_id = channelId;
        Main_values.Main_selectedChannelDisplayname = channelDisplayName;
    }
    Main_values.Main_selectedChannel = data[6];

    Main_ExitCurrent(Main_values.Main_Go);
    Main_values.Main_Go = Main_ChannelContent;
    Main_ReStartScreens();
    return true;
}

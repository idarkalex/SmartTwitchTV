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
    if (!Main_values.Main_BeforeChannelisSet && Main_values.Main_Go !== Main_ChannelVod && Main_values.Main_Go !== Main_ChannelClip) {
        Main_values.Main_BeforeChannel =
            Main_values.Main_BeforeAgameisSet && Main_values.Main_Go !== Main_aGame ? Main_values.Main_BeforeAgame : Main_values.Main_Go;
        Main_values.Main_BeforeChannelisSet = true;
    }

    if (ScreenObj[key].screenType < 2) {
        Main_values.Main_selectedChannel_id = Screens_values_Play_data[14];

        Main_values.Play_isHost = Main_A_includes_B(Screens_values_Play_data[1], STR_USER_HOSTED_BY);

        if (Main_values.Play_isHost) {
            Main_values.Main_selectedChannelDisplayname = Screens_values_Play_data[1].split(STR_USER_HOSTED_BY)[0];
        } else Main_values.Main_selectedChannelDisplayname = Screens_values_Play_data[1];
    } else {
        Main_values.Main_selectedChannel_id = Screens_values_Play_data[2];
        Main_values.Main_selectedChannelDisplayname = Screens_values_Play_data[4];
    }
    Main_values.Main_selectedChannel = Screens_values_Play_data[6];

    Main_ExitCurrent(Main_values.Main_Go);
    Main_values.Main_Go = Main_ChannelContent;
    Main_ReStartScreens();
}

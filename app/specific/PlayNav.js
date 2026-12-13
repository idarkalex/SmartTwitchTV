/*
 * SmartTwitchTV - Player navigation: open channel/game/search, follow, live thumb check
 * Split from PlayEtc.js (behaviour unchanged, functions stay global).
 */

function Play_OpenChannel(PlayVodClip) {
    if (!Main_values.Main_BeforeChannelisSet && Main_values.Main_Go !== Main_ChannelVod && Main_values.Main_Go !== Main_ChannelClip) {
        Main_values.Main_BeforeChannel =
            Main_values.Main_BeforeAgameisSet && Main_values.Main_Go !== Main_aGame ? Main_values.Main_BeforeAgame : Main_values.Main_Go;
        Main_values.Main_BeforeChannelisSet = true;
    }

    if (Sidepannel_isShowingUserLiveSide()) {
        Sidepannel_Hide(false);
    }

    Play_PreviewVideoEnded = false;
    Main_ExitCurrent(Main_values.Main_Go);
    Main_values.Main_Go = Main_ChannelContent;

    if (PlayVodClip === 1) {
        if (Play_MultiEnable) {
            Play_data = JSON.parse(JSON.stringify(Play_MultiArray[Play_MultiFirstAvailable()]));
        }
        Play_ClearPP();
        Main_values.Main_selectedChannel_id = Play_data.data[14];
        Main_values.Main_selectedChannel = Play_data.data[6];
        Main_values.Main_selectedChannelDisplayname = Play_data.data[1];
        ChannelContent_UserChannels = AddCode_IsFollowing;
        Play_shutdownStream();
    } else if (PlayVodClip === 2) {
        PlayVod_UpdateHistory(Main_values.Main_BeforeChannel);
        PlayVod_shutdownStream(true);
    } else if (PlayVodClip === 3) {
        PlayClip_UpdateHistory(Main_values.Main_BeforeChannel);
        PlayClip_shutdownStream();
    }
}

function Play_OpenSearch(PlayVodClip) {
    if (Sidepannel_isShowingUserLiveSide()) {
        Sidepannel_Hide(false);
    }

    if (PlayVodClip === 1) {
        Play_ClearPP();
        Play_PreshutdownStream(true);
    } else if (PlayVodClip === 2) PlayVod_PreshutdownStream(true);
    else if (PlayVodClip === 3) PlayClip_PreshutdownStream(true);

    Play_PreviewVideoEnded = false;
    Main_values.Play_WasPlaying = 0;
    Main_showScene1Doc();
    Main_hideScene2Doc();
    Main_OpenSearch();
}

function Play_OpenGame(PlayVodClip) {
    if (Sidepannel_isShowingUserLiveSide()) {
        Sidepannel_Hide(false);
    }

    if (Play_data.data[3] === '') {
        Play_clearHidePanel();
        Play_IsWarning = true;
        Play_showWarningDialog(STR_NO_GAME, 2000);
        return;
    }

    Play_PreviewVideoEnded = false;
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

    //set BeforeAgame as is used to check for blocked content
    ScreenObj[Main_values.Main_Go].BeforeAgame = Main_values.Main_BeforeAgame === Main_Blocked ? null : Main_values.Main_BeforeAgame;

    Main_ExitCurrent(Main_values.Main_Go);
    Main_values.Main_Go = Main_aGame;

    if (Play_MultiEnable) {
        Play_data = JSON.parse(JSON.stringify(Play_MultiArray[Play_MultiFirstAvailable()]));
    }
    Main_values.Main_gameSelected = Play_data.data[3];

    if (PlayVodClip === 1) {
        Main_values.Main_gameSelected_id = Play_data.data[18];
    } else if (PlayVodClip === 2) {
        Main_values.Main_gameSelected_id = PlayVod_VodGameID;
    } else if (PlayVodClip === 3) {
        Main_values.Main_gameSelected_id = ChannelClip_game_Id;
        //if playing a clip in a browser the clip player will not close in PlayClip_PreshutdownStream
        if (!Main_IsOn_OSInterface) {
            BrowserTestStopClip();
        }
    }

    Play_hideChat();

    if (Main_values.Main_gameSelected_id) {
        Play_OpenGameEnd(PlayVodClip);
    } else {
        Play_UpdateGameInfo(PlayVodClip);
    }
}

function Play_timeHMS(time) {
    var hourIndex = time.indexOf('h');
    var minuteIndex = time.indexOf('m');
    var secondIndex = time.indexOf('s');

    var hour = time.substring(0, hourIndex);
    var minute = time.substring(hourIndex + 1, minuteIndex);
    var second = time.substring(minuteIndex + 1, secondIndex);

    var hourInt = hour ? parseInt(hour) * 3600 : 0;
    var minuteInt = minute ? parseInt(minute) * 60 : 0;
    var secondInt = second ? parseInt(second) : 0;

    return hourInt + minuteInt + secondInt;
}

function Play_UpdateGameInfo(PlayVodClip) {
    var theUrl = Main_helix_api + 'games?name=' + Main_values.Main_gameSelected;

    BaseXmlHttpGet(theUrl, Play_UpdateGameInfoSuccess, Play_UpdateGameInfoSuccessError, PlayVodClip, null, true);
}

function Play_UpdateGameInfoSuccess(responseText, PlayVodClip) {
    var response = JSON.parse(responseText);

    if (response.data && response.data.length) {
        Main_values.Main_gameSelected_id = response.data[0].id;
    }

    Play_OpenGameEnd(PlayVodClip);
}

function Play_UpdateGameInfoSuccessError(PlayVodClip) {
    Play_OpenGameEnd(PlayVodClip);
}

function Play_OpenGameEnd(PlayVodClip) {
    if (PlayVodClip === 1) {
        Play_ClearPP();
        Play_shutdownStream();
    } else if (PlayVodClip === 2) {
        PlayVod_UpdateHistory(Main_values.Main_BeforeAgame);
        PlayVod_shutdownStream(true);
    } else if (PlayVodClip === 3) {
        PlayClip_UpdateHistory(Main_values.Main_BeforeAgame);
        PlayClip_shutdownStream();
    }
}

function Play_ClearPP() {
    if (PlayExtra_PicturePicture) Play_CloseSmall();

    Play_hideChat();
}

function Play_FollowUnfollow() {
    if (AddUser_UserHasToken()) {
        if (AddCode_IsFollowing) AddCode_UnFollow();
        else AddCode_Follow();
    } else {
        Play_showWarningMiddleDialog(STR_NOKEY_WARN, 2000);
        Play_IsWarning = true;
    }
}

function Play_CheckLiveThumb(PreventResetFeed, PreventWarn) {
    if (UserLiveFeed_DataObj[UserLiveFeed_FeedPosX][UserLiveFeed_FeedPosY[UserLiveFeed_FeedPosX]].image) {
        return null;
    }

    var error = STR_STREAM_ERROR;

    if (UserLiveFeed_ObjNotNull(UserLiveFeed_FeedPosX)) {
        var obj = UserLiveFeed_GetObj(UserLiveFeed_FeedPosX);

        //prevent bad saved obj
        if (!obj[14]) {
            return null;
        }

        var isVodScreen = UserLiveFeed_FeedPosX >= UserLiveFeedobj_UserVodPos;

        if ((!Play_isOn && !isVodScreen) || (!PlayVod_isOn && isVodScreen)) {
            return obj;
        }

        if (isVodScreen) {
            if (!PlayVod_isOn || Main_values.ChannelVod_vodId !== obj[7]) return obj;

            error = STR_ALREDY_PLAYING;
        } else if (UserLiveFeed_obj[UserLiveFeed_FeedPosX].checkHistory) {
            error = STR_ALREDY_PLAYING;

            if (
                Main_A_includes_B(
                    Main_getElementById(UserLiveFeed_ids[1] + UserLiveFeed_FeedPosX + '_' + UserLiveFeed_FeedPosY[UserLiveFeed_FeedPosX]).src,
                    's3_vods'
                )
            ) {
                if (Play_MultiEnable || PlayExtra_PicturePicture) error = STR_PP_VOD_ERROR;
                else return obj;
            } else if (Play_MultiEnable) {
                if (!Play_MultiIsAlredyOPen(obj[14])) return obj;
            } else if (Play_data.data[14] !== obj[14] && PlayExtra_data.data[14] !== obj[14]) return obj;
        } else {
            if (Play_MultiEnable) {
                if (!Play_MultiIsAlredyOPen(obj[14])) return obj;
            } else if (Play_data.data[14] !== obj[14] && PlayExtra_data.data[14] !== obj[14]) return obj;

            error = STR_ALREDY_PLAYING;
        }
    }

    if (!PreventWarn) {
        Play_showWarningMiddleDialog(error, 1500);
    }

    if (!PreventResetFeed) {
        UserLiveFeed_ResetFeedId();
    }

    return null;
}

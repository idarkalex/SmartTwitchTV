/*
 * SmartTwitchTV - Open live feed/stream, duration and play data restore/save
 * Split from Play.js (behaviour unchanged, functions stay global).
 */

function Play_UpdateDuration(duration) {
    // Called only by JAVA

    if (Main_isScene1DocVisible()) {
        if (!Sidepannel_isShowingUserLive()) {
            Screens_LoadPreviewRestore(Main_values.Main_Go); //fix position after animation has endede after Player.STATE_READY
        }
    } else if (duration > 0) {
        Play_UpdateDurationDiv(duration);

        if (PlayVod_isOn) {
            //duration may have changed update the positions
            PlayVod_muted_segments(PlayVod_muted_segments_value, true);
        }
    }
}

function Play_UpdateDurationDiv(duration) {
    Play_DurationSeconds = duration / 1000;

    Main_textContentWithEle(Play_BottonIcons_Progress_Duration, Play_timeS(Play_DurationSeconds));
}

function Play_CloseBigAndSwich(error_410) {
    Play_HideBufferDialog();

    Play_showWarningMiddleDialog(error_410 ? STR_410_ERROR : Play_data.data[1] + ' ' + STR_LIVE + STR_IS_OFFLINE, 2500);

    if (PlayExtra_data.data.length > 0) {
        if (Main_IsOn_OSInterface) OSInterface_mSwitchPlayer();
        PlayExtra_SwitchPlayer();
        Play_CloseSmall();
    } else {
        if (Main_IsOn_OSInterface) OSInterface_mClearSmallPlayer();
        Play_EndErrorStart(error_410);
    }
    PlayExtra_UnSetPanel();
}

function Play_CloseSmall() {
    PlayExtra_updateStreamInfo();
    PlayExtra_PicturePicture = false;

    if (Main_IsOn_OSInterface) {
        OSInterface_mClearSmallPlayer();
        Play_SetFullScreen(Play_isFullScreen);
    }

    PlayExtra_UnSetPanel();
    Play_CleanHideExit();
    Play_getQualities(1, false);
}

function Play_EndDialogUpDown(adder) {
    Play_EndTextClear();
    if (UserLiveFeed_loadingData[UserLiveFeed_FeedPosX]) return;

    if (Play_EndFocus) {
        Play_EndFocus = false;
        Play_EndIconsRemoveFocus();
        UserLiveFeed_FeedAddFocus(false, UserLiveFeed_FeedPosX);
        Play_CleanHideExit();
    } else UserLiveFeed_KeyUpDown(adder);
}

function Play_OpenLiveFeedCheck() {
    if (Play_PreviewId || Play_CheckLiveThumb()) Play_OpenLiveFeed();
}

function Play_OpenLiveFeed() {
    Play_SavePlayData();
    Main_values.Play_isHost = false;

    Play_OpenFeed(Play_handleKeyDown);
}

function Play_OpenFeed(keyfun) {
    if (!Main_IsOn_OSInterface) {
        if (PlayClip_isOn || PlayVod_isOn) {
            PlayClip_isOn = false;
            PlayVod_isOn = false;
            BrowserTestStopClip();
            Chat_Clear();
        }
    }

    if (UserLiveFeed_FeedPosX >= UserLiveFeedobj_UserVodPos) {
        if (Play_MultiEnable || PlayExtra_PicturePicture) {
            Play_showWarningMiddleDialog(STR_PP_VOD_ERROR, 2500);
            return;
        }

        Play_PreviewOffset = OSInterface_gettimepreview();

        if (Play_PreviewId && Main_IsOn_OSInterface) {
            OSInterface_ReuseFeedPlayer(Play_PreviewURL, Play_PreviewResponseText, 2, Play_PreviewOffset, 0);
        }

        UserLiveFeed_Hide(Play_PreviewId);

        Play_data = JSON.parse(JSON.stringify(Play_data_base));
        Play_PreviewOffset = Play_PreviewOffset / 1000;
        Main_clearInterval(Play_ShowPanelStatusId);
        Main_values.Play_WasPlaying = 0;
        Play_ClearPlay(true);
        Play_isOn = false;

        if (!Play_PreviewOffset) Play_PreviewOffset = UserLiveFeed_PreviewOffset;

        Main_OpenVodStart(
            UserLiveFeed_GetObj(UserLiveFeed_FeedPosX),
            UserLiveFeed_FeedPosX + '_' + UserLiveFeed_FeedPosY[UserLiveFeed_FeedPosX],
            UserLiveFeed_ids,
            keyfun,
            UserLiveFeed_obj[UserLiveFeed_FeedPosX].Screen
        );
    } else {
        if (Play_PreviewId && Main_IsOn_OSInterface) {
            OSInterface_ReuseFeedPlayer(Play_PreviewURL, Play_PreviewResponseText, 1, 0, 0);
        }

        UserLiveFeed_Hide(Play_PreviewId);
        Play_OpenLiveStream(keyfun);
    }

    Play_StopStay();
}

function Play_OpenLiveStream(keyfun) {
    Main_OpenLiveStream(
        UserLiveFeed_GetObj(UserLiveFeed_FeedPosX),
        UserLiveFeed_FeedPosX + '_' + UserLiveFeed_FeedPosY[UserLiveFeed_FeedPosX],
        UserLiveFeed_ids,
        keyfun,
        !UserLiveFeed_CheckVod(),
        UserLiveFeed_obj[UserLiveFeed_FeedPosX].Screen
    );
}

function Play_RestorePlayData(error_410, Isforbiden) {
    Play_HideBufferDialog();

    Play_showWarningMiddleDialog(
        error_410 ? STR_410_ERROR : Play_data.data[1] + ' ' + STR_LIVE + STR_BR + (Isforbiden ? STR_FORBIDDEN : STR_IS_OFFLINE),
        2000
    );

    Play_RestorePlayDataValues();

    Main_SaveValues(true);
}

function Play_SavePlayData() {
    if (Play_data.data && Play_data.data.length > 0) {
        Play_data_old = JSON.parse(JSON.stringify(Play_data));

        if (Play_isPlaying()) {
            Main_Set_history('live', Play_data.data);
        }
    }
}

function Play_RestorePlayDataValues() {
    Play_data = JSON.parse(JSON.stringify(Play_data_old));
    Play_data_old = JSON.parse(JSON.stringify(Play_data_base));
    if (Play_data.data[9]) {
        Play_LoadLogo(Main_getElementById('stream_info_icon'), Play_data.data[9]);
    } else {
        Play_updateStreamLogo();
    }
    Play_SetControlsVisibilityPlayer(1);
}

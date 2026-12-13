/*
 * SmartTwitchTV - Player end-of-stream dialog and stay/host flow
 * Split from PlayEtc.js (behaviour unchanged, functions stay global).
 */

function Play_PrepareshowEndDialog(PlayVodClip) {
    Play_hideChat();

    if (Play_isControlsDialogVisible) {
        Play_HideControlsDialog();
    }

    Play_hidePanelFull(PlayVodClip);

    if (!Play_IsWarning) Play_HideWarningDialog();

    Play_HideBufferDialog();
    Play_CleanHideExit();

    if (PlayVodClip === 3 && PlayClip_HasNext && (PlayClip_All || Settings_Obj_default('clip_autoPlayNext'))) {
        Play_EndIconsRemoveFocus();
        Play_EndCounter = -1;
    }

    Play_EndIconsAddFocus();
}

function Play_EndCheckPreview(PlayVodClip) {
    //Check if the video that ends is the same focused
    if (PlayVodClip === 1) {
        //live

        Play_PreviewVideoEnded = Play_CheckPreviewLive(true);
    } else if (PlayVodClip === 2) {
        //vod

        Play_PreviewVideoEnded = PlayVod_CheckPreviewVod();
    } else if (PlayVodClip === 3) {
        Play_PreviewVideoEnded = PlayClip_CheckPreviewClip();
    }
}

function Play_showEndDialog(PlayVodClip) {
    UserLiveFeed_SetHoldUp();
    Play_EndFocus = true;
    UserLiveFeed_PreventHide = true;
    UserLiveFeed_clearHideFeed();
    //Skip transitions when showing end dialog
    UserLiveFeed_FeedHolderDocId.style.transition = 'none';
    UserLiveFeed_FeedRemoveFocus(UserLiveFeed_FeedPosX);
    UserLiveFeed_ShowFeed();

    if (Settings_Obj_default('app_animations')) {
        Main_setTimeout(function () {
            UserLiveFeed_FeedHolderDocId.style.transition = '';
        }, 10);
    }

    if (Play_HasLive && PlayClip_SetOpenLiveData.length) {
        PlayClip_NextImg(Play_BottonIcons_End_Live_Img, PlayClip_SetOpenLiveData[0].replace('{width}x{height}', Main_VideoSize) + Main_randomImg);
    }

    Play_EndCheckPreview(PlayVodClip);

    Main_ShowElementWithEle(Play_EndDialogElem);

    Main_values.Play_WasPlaying = 0;
    Main_SaveValues();
}

function Play_HideEndDialog() {
    Play_EndFocus = false;
    Main_HideElementWithEle(Play_EndDialogElem);
    Play_EndTextClear();
    Play_EndIconsResetFocus();
}

function Play_isEndDialogVisible() {
    return Main_isElementShowingWithEle(Play_EndDialogElem);
}

function Play_EndIconsResetFocus() {
    Play_EndIconsRemoveFocus();
    Play_EndCounter = 0;
    Play_EndIconsAddFocus();
}

function Play_EndIconsAddFocus() {
    Main_AddClass('dialog_end_' + Play_EndCounter, 'dialog_end_icons_focus');

    if (Play_EndCounter === -1 && PlayClip_HasNext && PlayClip_isOn) {
        Main_ShowElement('end_next_img_holder_-1');
        Main_HideElement('end_live_img_holder_1');
        Main_HideElement('end_vod_img_holder_2');
    } else if (Play_EndCounter === 1 && Play_HasLive && (PlayClip_isOn || PlayVod_isOn)) {
        Main_ShowElement('end_live_img_holder_1');
        Main_HideElement('end_next_img_holder_-1');
        Main_HideElement('end_vod_img_holder_2');
    } else if (Play_EndCounter === 2 && PlayClip_HasVOD && PlayClip_isOn) {
        Main_ShowElement('end_vod_img_holder_2');
        Main_HideElement('end_live_img_holder_1');
        Main_HideElement('end_next_img_holder_-1');
    } else {
        Main_HideElement('end_vod_img_holder_2');
        Main_HideElement('end_live_img_holder_1');
        Main_HideElement('end_next_img_holder_-1');
    }
}

function Play_EndIconsRemoveFocus() {
    Main_RemoveClass('dialog_end_' + Play_EndCounter, 'dialog_end_icons_focus');
}

function Play_EndText(PlayVodClip) {
    if (PlayVodClip === 1) Play_DialogEndText = Play_data.data[1] + ' ' + STR_LIVE;
    else if (PlayVodClip === 2) Play_DialogEndText = Main_values.Main_selectedChannelDisplayname + ' VOD';
    else if (PlayVodClip === 3) Play_DialogEndText = Main_values.Main_selectedChannelDisplayname + STR_CLIP;

    Play_DialogEndText = Main_ReplaceLargeFont(Play_DialogEndText);

    if (Play_EndTextCounter === -2) {
        //disable
        Play_EndTextClear();
        return;
    }

    Main_innerHTML(
        'dialog_end_stream_text',
        Play_DialogEndText +
            STR_IS_OFFLINE +
            STR_BR +
            (PlayVodClip === 3 && PlayClip_HasNext && (PlayClip_All || Settings_Obj_default('clip_autoPlayNext'))
                ? STR_PLAY_NEXT_IN
                : STR_STREAM_END) +
            Play_EndTextCounter +
            '...'
    );

    if (Play_isEndDialogVisible()) {
        Play_EndTextCounter--;

        if (Play_EndTextCounter === -1) {
            Main_innerHTML('dialog_end_stream_text', Play_DialogEndText + STR_IS_OFFLINE + STR_BR + STR_STREAM_END + '0...');
            Play_CleanHideExit();
            Play_hideChat();
            //The content may have refreshed so re-check
            if (Play_PreviewVideoEnded) Play_EndCheckPreview(PlayVodClip);

            if (PlayVodClip === 1) {
                PlayExtra_PicturePicture = false;
                PlayExtra_data = JSON.parse(JSON.stringify(Play_data_base));
                Play_shutdownStream();
            } else if (PlayVodClip === 2) PlayVod_shutdownStream();
            else if (PlayVodClip === 3) {
                if (PlayClip_HasNext && (PlayClip_All || Settings_Obj_default('clip_autoPlayNext'))) PlayClip_PlayNext();
                else PlayClip_shutdownStream();
            }
        } else {
            Play_EndTextID = Main_setTimeout(
                function () {
                    Play_EndText(PlayVodClip);
                },
                1000,
                Play_EndTextID
            );
        }
    } else {
        //wait to show to start the counter
        Play_EndTextID = Main_setTimeout(
            function () {
                Play_EndText(PlayVodClip);
            },
            50,
            Play_EndTextID
        );
    }
}

function Play_EndTextClear() {
    Main_clearTimeout(Play_EndTextID);
    Main_innerHTML('dialog_end_stream_text', Play_DialogEndText + STR_IS_OFFLINE + STR_BR + STR_STREAM_END_EXIT);
}

function Play_EndDialogPressed(PlayVodClip) {
    var canHide = true;

    if (Play_EndCounter === -1 && PlayClip_HasNext) {
        PlayClip_PlayNext();
    } else if (!Play_EndCounter) {
        if (PlayVodClip === 2) {
            if (!PlayVod_qualities.length) {
                canHide = false;
                Play_showWarningDialog(STR_CLIP_FAIL, 2000);
            } else {
                PlayVod_replay = true;
                PlayVod_Start();
                PlayVod_currentTime = 0;
                Chat_offset = 0;
                Chat_Init();
            }
        } else if (PlayVodClip === 3) {
            if (!PlayClip_qualities.length) {
                canHide = false;
                Play_showWarningDialog(STR_CLIP_FAIL, 2000);
            } else {
                PlayClip_replayOrNext = true;
                PlayClip_replay = true;
                PlayClip_Start();
            }
        }
    } else if (Play_EndCounter === 1) {
        if (Main_values.Play_isHost) {
            Play_OpenHost();
        } else if (PlayVodClip === 1) {
            Play_StartStay();
        } else if (PlayVodClip === 2 || PlayVodClip === 3) {
            canHide = false;
            Play_ClipCheckIfIsLive(Main_values.Main_selectedChannel);
        }
    } else if (Play_EndCounter === 2) {
        if (PlayVodClip === 1) {
            Main_values_Play_data = Play_VodObj.data;
            Play_ClearPP();
            PlayVod_PreshutdownStream();
            Main_OPenAsVod(Play_VodObj);
        } else if (PlayVodClip === 3) {
            PlayClip_OpenVod();
            if (!PlayClip_HasVOD) canHide = false;
        }
    } else if (Play_EndCounter === 3) {
        Play_OpenChannel(PlayVodClip);
    } else if (Play_EndCounter === 4) {
        Play_OpenGame(PlayVodClip);
        if (Play_data.data[3] === '') canHide = false;
    }

    if (canHide) {
        Play_HideEndDialog();
        UserLiveFeed_Hide();
        UserLiveFeed_PreventHide = false;
    }
    Play_EndDialogEnter = 0;
}

function Play_EndSet(PlayVodClip) {
    if (!PlayVodClip) {
        // Play is hosting
        Play_EndIconsRemoveFocus();
        Play_EndCounter = 1;
        Play_EndIconsAddFocus();
        Main_SetStyleById('dialog_end_-1', 'display', 'none');
        Main_SetStyleById('dialog_end_0', 'display', 'none');
        Main_SetStyleById('dialog_end_2', 'display', 'none');
        Main_SetStyleById('dialog_end_1', 'display', 'inline-block');
        Main_textContent('dialog_end_live_text_1', STR_OPEN_HOST);

        Play_EndTextsReset();
        Main_innerHTML('end_channel_name_text_3', Play_data.data[1]);
        Main_innerHTML(
            'end_live_title_text_1',
            Main_ReplaceLargeFont(Play_data.data[1] + STR_IS_NOW + STR_USER_HOSTING + Play_TargetHost.displayName)
        );
    } else if (PlayVodClip === 1) {
        // Live
        Play_EndIconsRemoveFocus();
        Play_EndCounter = 1;
        Play_EndIconsAddFocus();
        Main_SetStyleById('dialog_end_-1', 'display', 'none');
        Main_SetStyleById('dialog_end_0', 'display', 'none');
        Main_SetStyleById('dialog_end_2', 'display', 'none');
        Main_SetStyleById('dialog_end_1', 'display', 'inline-block');
        Play_EndTextsReset();
        Play_HasVod = false;

        if (AddUser_IsUserSet()) {
            var historyPos = Main_history_GetById('live', Play_data.data[7]);
            if (historyPos) {
                Play_VodObj = historyPos;

                if (Play_VodObj.vodid) {
                    Main_textContent('dialog_end_vod_text_2', STR_OPEN_LAST_BROADCAST);
                    Main_SetStyleById('dialog_end_2', 'display', 'inline-block');
                    Main_innerHTML('end_vod_name_text_2', Play_VodObj.data[1]);
                    Main_textContent('end_vod_title_text_2', Play_VodObj.data[2]);
                    Play_HasVod = true;
                }
            }
        }

        Main_innerHTML('end_channel_name_text_3', Play_data.data[1]);
        Main_textContent('dialog_end_live_text_1', STR_STAY_OPEN);
        Main_innerHTML('end_live_title_text_1', STR_STAY_OPEN_SUMMARY);
    } else if (PlayVodClip === 2) {
        // vod
        Play_EndIconsResetFocus();
        Main_SetStyleById('dialog_end_-1', 'display', 'none');
        Main_SetStyleById('dialog_end_0', 'display', 'inline-block');
        Main_SetStyleById('dialog_end_2', 'display', 'none');
        Play_EndTextsSetHasLive();

        Main_innerHTML('end_replay_name_text_0', Main_values.Main_selectedChannelDisplayname);
        Main_innerHTML('end_replay_title_text_0', ChannelVod_title);

        Main_textContent('end_vod_name_text_2', '');
        Main_textContent('end_vod_title_text_2', '');

        Main_innerHTML('end_channel_name_text_3', Main_values.Main_selectedChannelDisplayname);
    } else if (PlayVodClip === 3) {
        // clip

        Play_EndIconsResetFocus();
        Main_SetStyleById('dialog_end_-1', 'display', PlayClip_HasNext ? 'inline-block' : 'none');
        Main_SetStyleById('dialog_end_0', 'display', 'inline-block');
        Main_textContent('dialog_end_vod_text_2', PlayClip_HasVOD ? STR_OPEN_BROADCAST : STR_NO_BROADCAST);
        Play_EndTextsSetHasLive();
        Main_SetStyleById('dialog_end_2', 'display', 'inline-block');

        Main_innerHTML('end_replay_name_text_0', Main_values.Main_selectedChannelDisplayname);
        Main_innerHTML('end_replay_title_text_0', ChannelClip_title);

        Main_innerHTML('end_vod_name_text_2', Main_values.Main_selectedChannelDisplayname);

        Main_innerHTML('end_channel_name_text_3', Main_values.Main_selectedChannelDisplayname);
    }
    Main_textContent('end_game_name_text_4', Play_data.data[3]);
}

function Play_EndTextsReset() {
    Main_textContent('end_replay_name_text_0', '');
    Main_textContent('end_replay_title_text_0', '');
    Main_textContent('end_vod_name_text_2', '');
    Main_textContent('end_vod_title_text_2', '');
    Main_textContent('end_live_title_text_1', '');
    Main_textContent('end_live_name_text_1', '');
}

function Play_EndTextsSetHasLive() {
    if (Play_HasLive && PlayClip_SetOpenLiveData.length) {
        Main_innerHTML('dialog_end_live_text_1', PlayClip_SetOpenLiveData[1]);

        Main_innerHTML(
            'end_live_title_text_1',
            (PlayClip_SetOpenLiveData[3] !== STR_IS_LIVE ? STR_PLAYING + PlayClip_SetOpenLiveData[3] + ', ' : '') +
                STR_SINCE +
                PlayClip_SetOpenLiveData[11] +
                STR_SPACE_HTML +
                STR_FOR +
                PlayClip_SetOpenLiveData[4] +
                STR_SPACE_HTML +
                Main_GetViewerStrings(PlayClip_SetOpenLiveData[13])
        );

        Main_innerHTML('end_live_name_text_1', Play_controls[Play_controlsOpenLive].string);

        Main_SetStyleById('dialog_end_1', 'display', 'inline-block');
        Main_SetStyleById('end_next_img_holder_-1', 'transform', 'translate(-5%, -104%)');
    } else {
        Main_SetStyleById('dialog_end_1', 'display', 'none');
        Main_SetStyleById('end_next_img_holder_-1', 'transform', 'translate(-24.5%, -104%)');
    }
}

function Play_OpenHost() {
    Play_data.DisplayNameHost = Play_TargetHost.displayName + STR_USER_HOSTED_BY + Play_data.data[1];
    Play_data.data[6] = Play_TargetHost.login;
    Play_data.data[1] = Play_TargetHost.displayName;
    Play_PreshutdownStream(false);

    Main_PlayHandleKeyDown();

    Play_data.data[14] = Play_TargetHost.id;

    Play_Start();
}

function Play_StayDialogVisible() {
    return Main_isElementShowing('play_dialog_retry');
}

function Play_StopStay() {
    Main_clearTimeout(Play_StartStayTryId);
    Main_HideElement('play_dialog_retry');
    if (Main_IsOn_OSInterface) {
        Play_SetSceneBackground(null, true);
    }
}

function Play_StartStayHidebottom() {
    Play_SetControlsVisibility('ShowInStay');
    Main_HideElementWithEle(Play_BottonIcons_Progress_PauseHolder);
}

function Play_StartStayShowBottom() {
    Main_ShowElementWithEle(Play_BottonIcons_Progress_PauseHolder);
}

function Play_StayGetStreamerInfo() {
    var theUrl = Main_helix_api + 'users?id=' + Play_data.data[14];

    BaseXmlHttpGet(theUrl, Play_StayGetStreamerInfoSucess, noop_fun, null, 0, true);
}

function Play_StayGetStreamerInfoSucess(responseText) {
    var channel = JSON.parse(responseText).data[0];
    var img = channel.offline_image_url;
    Play_SetSceneBackground(img ? img : IMG_404_BANNER);
}

function Play_StartStay() {
    if (!ChatLive_loaded[0]) ChatLive_Init(0);
    Play_CheckFollow(Play_data.data[14]);
    Play_ChatEnable = true;
    Play_HideBufferDialog();
    if (Main_IsOn_OSInterface) OSInterface_stopVideo();
    OSInterface_mKeepScreenOn(true);
    Play_StartStayHidebottom();
    ChatLive_Latency[0] = 0;
    ChatLive_Latency[1] = 0;
    Play_showChat();
    Play_data.watching_time = new Date().getTime();

    Main_innerHTML('play_dialog_retry_text', STR_STAY_CHECK + STR_BR + 1);
    Main_ShowElement('play_dialog_retry');

    Play_StartStayTryId = Main_setTimeout(
        function () {
            Play_StartStayCheck(1);
        },
        1000,
        Play_StartStayTryId
    );

    //Reset play data and info panel
    Play_data.data[2] = STR_SPACE_HTML;
    Play_data.data[3] = '';
    Play_data.data[4] = '';
    Play_data.data[5] = '';
    Play_data.data[11] = '';
    Play_data.data[12] = 0;
    Play_data.data[13] = 0;
    Play_UpdateMainStreamDiv();
    Play_StayGetStreamerInfo();
}

function Play_StartStayCheck(time) {
    time--;
    Main_innerHTML(
        'play_dialog_retry_text',
        (Play_StartStayTryedResult !== '' ? STR_STAY_CHECK_LAST + STR_BR + Play_StartStayTryedResult + STR_BR + STR_BR : '') +
            STR_STAY_CHECK +
            STR_BR +
            time
    );

    Play_StartStayTryId = Main_setTimeout(
        function () {
            if (time < 1) Play_StartStayStartCheck();
            else Play_StartStayCheck(time);
        },
        1000,
        Play_StartStayTryId
    );
}

function Play_StartStayStartCheck() {
    Main_innerHTML('play_dialog_retry_text', STR_STAY_CHECKING);
    if (Main_IsOn_OSInterface) Play_StayCheckLive();
    else Play_StayCheckLiveErrorFinish();
}

function Play_StayCheckLive() {
    Play_loadDataId = new Date().getTime();

    PlayHLS_GetPlayListAsync(true, Play_data.data[6], Play_loadDataId, null, Play_StayCheckLiveResult);
}

function Play_StayCheckLiveResult(response) {
    if (Play_isOn && response) {
        var responseObj = JSON.parse(response);

        if (responseObj.checkResult > 0 && responseObj.checkResult === Play_loadDataId) {
            Play_StayCheckLiveResultEnd(JSON.parse(response));
        }
    }
}

function Play_StayCheckLiveResultEnd(responseObj) {
    if (responseObj.status === 200) {
        Main_HideElement('play_dialog_retry');

        Play_StartStayShowBottom();
        Play_StopStay();
        Play_SetControlsVisibility('ShowInLive');
        Play_data.AutoUrl = responseObj.url;
        Play_loadDataSuccessEnd(responseObj.responseText, false, true);
        Play_ShowPanelStatus(1);
        Main_values.Play_WasPlaying = 1;
        Main_SaveValues();

        //Update stream info after 10s as the information may not be correct right after stream comes back online
        Main_setTimeout(function () {
            if (Play_isOn && !Play_StayDialogVisible()) Play_updateStreamInfo();
        }, 10000);

        return;
    } else if (responseObj.status === 1 || responseObj.status === 403 || responseObj.status === 404 || responseObj.status === 410) {
        //404 = off line
        //403 = forbidden access
        //410 = api v3 is gone use v5 bug
        Play_StayCheckLiveErrorFinish(responseObj.status === 403 || responseObj.status === 1);
        return;
    }

    Play_StayCheckLiveErrorFinish();
}

function Play_StayCheckLiveErrorFinish(Isforbiden) {
    Play_StartStayTryedResult = Isforbiden ? STR_FORBIDDEN : STR_STAY_IS_OFFLINE;

    Main_innerHTML(
        'play_dialog_retry_text',
        STR_STAY_CHECK_LAST + STR_BR + Play_StartStayTryedResult + STR_BR + STR_BR + STR_STAY_CHECK + STR_BR + 10
    );

    Play_StartStayTryId = Main_setTimeout(
        function () {
            Play_StartStayCheck(10);
        },
        1000,
        Play_StartStayTryId
    );
}

function Play_showVodDialog(isFromVod) {
    Main_clearTimeout(Play_HideVodDialogId);
    Main_textContent('dialog_vod_text', isFromVod ? STR_VOD_HISTORY : STR_VOD_HISTORY_FORM_LIVE);
    Main_HideElementWithEle(Play_Controls_Holder);
    PlayVod_showPanel(false);
    Main_textContentWithEle(Play_info_quality, '');
    Main_innerHTML('dialog_vod_saved_text', STR_FROM + Play_timeMs(PlayVod_VodOffset * 1000));
    Main_ShowElement('dialog_vod_start');
}

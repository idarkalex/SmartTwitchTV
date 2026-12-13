/*
 * SmartTwitchTV - Player key handling (down/up/return/multi) and controls dialog
 * Split from PlayEtc.js (behaviour unchanged, functions stay global).
 */

function Play_KeyReturn(is_vod) {
    if (Play_isEndDialogVisible() && !Play_ExitDialogVisible()) {
        if (Settings_Obj_default('single_clickExit') && Play_EndFocus) {
            Play_KeyReturnExit(is_vod);
            return;
        }

        Play_EndTextClear();

        if (!Play_EndFocus) {
            if (UserLiveFeed_FeedPosX === UserLiveFeedobj_UserAGamesPos || UserLiveFeed_FeedPosX === UserLiveFeedobj_AGamesPos) {
                UserLiveFeed_KeyEnter(UserLiveFeed_FeedPosX);
            } else {
                Play_EndFocus = true;
                UserLiveFeed_FeedRemoveFocus(UserLiveFeed_FeedPosX);
                Play_EndIconsAddFocus();
            }
        } else {
            UserLiveFeed_FeedRemoveFocus(UserLiveFeed_FeedPosX);
            Play_EndIconsAddFocus();
            Play_showExitDialog();
        }
    } else if (Play_MultiDialogVisible()) {
        Play_HideMultiDialog();
    } else if (UserLiveFeed_isPreviewShowing() && !Play_isEndDialogVisible()) {
        if (UserLiveFeed_FeedPosX === UserLiveFeedobj_UserAGamesPos || UserLiveFeed_FeedPosX === UserLiveFeedobj_AGamesPos) {
            UserLiveFeed_KeyEnter(UserLiveFeed_FeedPosX);
        } else UserLiveFeed_Hide();
    } else if (Play_isPanelShowing() && !Play_isVodDialogVisible()) {
        if (is_vod) {
            PlayVod_hidePanel();
        } else {
            Play_hidePanel();
        }
    } else {
        Play_KeyReturnExit(is_vod);
    }
}

function Play_KeyReturnExit(is_vod) {
    if (Play_isVodDialogVisible() && (Play_ExitDialogVisible() || Settings_Obj_default('single_clickExit'))) {
        Play_HideVodDialog();
        PlayVod_PreshutdownStream(false);
        Play_exitMain();
    } else if (Play_ExitDialogVisible() || Settings_Obj_default('single_clickExit')) {
        if (Play_MultiEnable) {
            Play_controls[Play_MultiStream].enterKey();
        } else if (PlayExtra_PicturePicture) {
            Play_CloseSmall();
        } else {
            Play_CleanHideExit();
            Play_hideChat();

            if (is_vod) {
                PlayVod_CheckPreview();
                PlayVod_shutdownStream();
            } else {
                Play_CheckPreview();
                Play_shutdownStream();
            }
        }
    } else if (Play_WarningDialogVisible() || Play_WarningMidleDialogVisible()) {
        Main_clearTimeout(Play_showWarningMiddleDialogId);
        Main_clearTimeout(Play_showWarningDialogId);
        Play_HideWarningDialog();
        Play_HideWarningMidleDialog();
        Play_KeyReturnSetExit();
    } else {
        Play_KeyReturnSetExit();
    }
}

function Play_KeyReturnSetExit() {
    var text = PlayExtra_PicturePicture ? STR_EXIT_AGAIN_PICTURE : STR_EXIT_AGAIN;
    text = Play_MultiEnable ? STR_EXIT_AGAIN_MULTI : text;
    Main_textContent('play_dialog_exit_text', text);
    Play_showExitDialog();
}

function Play_PP_Multi_KeyDownHold() {
    Play_EndUpclear = true;

    if (!Play_IsAllAudioEnabled(PlayExtra_PicturePicture ? 2 : 4)) {
        Play_audio_enable_Before = Main_Slice(Play_audio_enable);
        Play_audio_enable = [1, 1, 1, 1];

        Play_showWarningMiddleDialog(STR_AUDIO_SOURCE + STR_SPACE_HTML + STR_PLAYER_MULTI_ALL, 2000);
    } else {
        if (Play_audio_enable_Before.length) {
            Play_audio_enable = Main_Slice(Play_audio_enable_Before);
            Play_audio_enable_Before = [];
        } else Play_audio_enable = [1, 0, 0, 0];

        var text = '';

        if (PlayExtra_PicturePicture) {
            if (Play_audio_enable[0] && Play_audio_enable[1]) Play_audio_enable[1] = 0;
            else if (!Play_audio_enable[0] && !Play_audio_enable[1]) Play_audio_enable[0] = 1;

            text = Play_audio_enable[0] ? Play_data.data[1] : PlayExtra_data.data[1];
        } else {
            var i = 0,
                len = 4;

            for (i; i < len; i++) {
                if (Play_audio_enable[i] && Play_MultiArray[i].data.length > 0) text += Play_MultiArray[i].data[1] + ', ';
            }

            if (text === '') {
                var First = Play_MultiFirstAvailable();

                text = Play_MultiArray[First].data[1];
                Play_audio_enable[First] = 1;
            } else {
                text = text.substring(0, text.length - 2);
            }
        }

        Play_showWarningMiddleDialog(STR_AUDIO_SOURCE + STR_SPACE_HTML + text, 2000);
    }

    OSInterface_SetAudioEnabled();
    OSInterface_ApplyAudio();

    Play_SetAudioIcon();
}

function Play_MultiKeyDown() {
    Play_Multi_MainBig = !Play_Multi_MainBig;

    if (Play_Multi_MainBig) {
        if (!Play_IsAllAudioEnabled(4)) {
            Play_audio_enable = [1, 0, 0, 0];
            OSInterface_SetAudioEnabled();
            OSInterface_ApplyAudio();
            Play_SetAudioIcon();
        }

        OSInterface_EnableMultiStream(Play_Multi_MainBig, 0);

        Play_showWarningMiddleDialog(STR_MAIN_WINDOW + STR_SPACE_HTML + Play_MultiArray[0].data[1], 2000);

        Play_MultiUpdateInfoMainBig('_big');
        Main_HideElement('stream_info_multi');
        Main_HideElement('dialog_multi_help');
        Main_ShowElement('stream_info_multi_big');
        Play_StoreChatPos();
        Play_showChat();
        Play_chat_container.style.width = '32.8%';
        Play_chat_container.style.height = '65.8%';
        Play_chat_dialog.style.marginTop = Play_ChatSizeVal[3].dialogTop + '%';
        Play_chat_container.style.top = '0.2%';
        Play_chat_container.style.left = '67%';

        if (!Play_MultiArray[0].data.length) Play_MultiEnableKeyRightLeft(1);

        Play_controls[Play_controlsQualityMulti].values = STR_QUALITY_MULTI_BIG;
        Play_ResetQualityControls();
    } else {
        Play_MultiUpdateInfoMainBig('');
        Main_ShowElement('stream_info_multi');
        Main_HideElement('stream_info_multi_big');
        Play_ResStoreChatPos();
        OSInterface_EnableMultiStream(Play_Multi_MainBig, 0);

        Play_controls[Play_controlsQualityMulti].values = STR_QUALITY_MULTI;
        Play_ResetQualityControls();
    }

    Chat_SetHighlights();
    Play_SetAudioIcon();
}

function Play_handleKeyUp(e) {
    //To test multi dialog
    // var mdoc = Play_CheckLiveThumb();
    // if (mdoc) Play_MultiSetUpdateDialog(mdoc);
    // return;
    if (e.keyCode === KEY_ENTER) {
        Play_handleKeyUpClear();
        if (!PlayExtra_clear) Play_OpenLiveFeedCheck();
    } else if (e.keyCode === KEY_UP) {
        Play_handleKeyUpEndClear();
        if (!Play_EndUpclear) {
            if (Play_isEndDialogVisible()) Play_EndDialogUpDown(-1);
            else UserLiveFeed_KeyUpDown(-1);
        }
    } else if (e.keyCode === KEY_DOWN) {
        Play_handleKeyUpEndClear();
        if (!Play_EndUpclear) {
            if (Play_MultiEnable) Play_MultiKeyDown();
            else {
                if (Main_IsOn_OSInterface) {
                    OSInterface_mSwitchPlayer();
                }
                PlayExtra_SwitchPlayer();
            }
        }
    }
}

function Play_keyUpEnd() {
    Play_EndUpclear = true;
    UserLiveFeed_FeedRefresh();
}

function Play_handleKeyUpEndClear() {
    Main_clearTimeout(Play_EndUpclearID);
    Main_removeEventListener('keyup', Play_handleKeyUp);
    Main_addEventListener('keydown', Play_EndUpclearCalback);
}

function Play_handleKeyDown(e) {
    //console.log('Play_handleKeyDown', e.keyCode);

    if (!Play_isOn || !Main_isScene2DocVisible()) {
        return;
    }

    Play_screeOn();

    switch (e.keyCode) {
        case KEY_LEFT:
            if (Play_isPanelShowing()) {
                if (PlayVod_PanelY === 2) Play_BottomLeftRigt(1, -1);
                else if (!PlayVod_PanelY) {
                    PlayVod_jumpStart(-1, Play_DurationSeconds);
                    PlayVod_ProgressBaroffset = 2500;
                }

                Play_clearHidePanel();
                Play_setHidePanel();
            } else if (UserLiveFeed_isPreviewShowing() && (!Play_EndFocus || !Play_isEndDialogVisible())) UserLiveFeed_KeyRightLeft(-1);
            else if (Play_MultiDialogVisible()) {
                Play_MultiRemoveFocus();
                Play_MultiDialogPos--;
                if (Play_MultiDialogPos < 0) Play_MultiDialogPos = 3;
                Play_MultiAddFocus();
            } else if (Play_MultiEnable) Play_MultiEnableKeyRightLeft(-1);
            else if (Play_isFullScreen && Play_isChatShown() && !PlayExtra_PicturePicture) {
                Play_KeyChatPosChage();
            } else if (Play_isEndDialogVisible()) {
                Play_EndTextClear();
                Play_EndIconsRemoveFocus();
                Play_EndCounter--;
                if (Play_EndCounter === 2 && !Play_HasVod) Play_EndCounter = 1;

                if (Play_EndCounter < 1) Play_EndCounter = 4;
                Play_EndIconsAddFocus();
            } else if (PlayExtra_PicturePicture && Play_isFullScreen) {
                Play_PicturePicturePos++;
                if (Play_PicturePicturePos > 7) Play_PicturePicturePos = 0;

                OSInterface_mSwitchPlayerPosition(Play_PicturePicturePos);
                Main_setItem('Play_PicturePicturePos', Play_PicturePicturePos);
            } else if (PlayExtra_PicturePicture && !Play_isFullScreen) Play_AudioChangeLeftRight();
            else if (!PlayExtra_PicturePicture && !Play_isFullScreen) Play_ChatFullScreenKeyLeft();
            else Play_FastBackForward(-1);
            break;
        case KEY_RIGHT:
            if (Play_isPanelShowing()) {
                if (PlayVod_PanelY === 2) Play_BottomLeftRigt(1, 1);
                else if (!PlayVod_PanelY) {
                    PlayVod_jumpStart(1, Play_DurationSeconds);
                    PlayVod_ProgressBaroffset = 2500;
                }

                Play_clearHidePanel();
                Play_setHidePanel();
            } else if (UserLiveFeed_isPreviewShowing() && (!Play_EndFocus || !Play_isEndDialogVisible())) {
                UserLiveFeed_KeyRightLeft(1);
            } else if (Play_MultiDialogVisible()) {
                Play_MultiRemoveFocus();
                Play_MultiDialogPos++;
                if (Play_MultiDialogPos > 3) Play_MultiDialogPos = 0;
                Play_MultiAddFocus();
            } else if (Play_MultiEnable) {
                Play_MultiEnableKeyRightLeft(1);
            } else if (Play_isFullScreen && Play_isChatShown() && !Play_isEndDialogVisible() && (!PlayExtra_PicturePicture || Play_MultiEnable)) {
                Play_KeyChatSizeChage();
            } else if (Play_isEndDialogVisible()) {
                Play_EndTextClear();
                Play_EndIconsRemoveFocus();
                Play_EndCounter++;
                if (Play_EndCounter === 2 && !Play_HasVod) Play_EndCounter = 3;
                if (Play_EndCounter > 4) Play_EndCounter = 1;
                Play_EndIconsAddFocus();
            } else if (PlayExtra_PicturePicture && Play_isFullScreen) {
                Play_PicturePictureSize++;
                if (Play_PicturePictureSize > 4) Play_PicturePictureSize = 0;
                OSInterface_mSwitchPlayerSize(Play_PicturePictureSize);
                Main_setItem('Play_PicturePictureSize', Play_PicturePictureSize);
            } else if (PlayExtra_PicturePicture && !Play_isFullScreen) {
                Play_AudioChangeLeftRight();
            } else if (!PlayExtra_PicturePicture && !Play_isFullScreen) {
                Play_ChatFullScreenKeyRight();
            } else {
                Play_FastBackForward(1);
            }
            break;
        case KEY_UP:
            if (Play_isPanelShowing()) {
                Play_clearHidePanel();

                if (PlayVod_PanelY < 2) {
                    PlayVod_PanelY--;
                    Play_BottomIconsFocus();
                } else Play_BottomUpDown(1, 1);

                Play_setHidePanel();
            } else if (Play_MultiDialogVisible()) {
                Play_MultiRemoveFocus();
                if (Play_Multi_MainBig) {
                    Play_MultiDialogPos = Play_MultiDialogPos ? 0 : 2;
                } else {
                    Play_MultiDialogPos -= 2;
                    if (Play_MultiDialogPos < 0) Play_MultiDialogPos += 4;
                }
                Play_MultiAddFocus();
            } else if (!UserLiveFeed_isPreviewShowing()) UserLiveFeed_ShowFeed();
            else if (Play_isEndDialogVisible() || UserLiveFeed_isPreviewShowing()) {
                Play_EndTextClear();
                Main_clearAllPlayerEvents();
                Main_addEventListener('keyup', Play_handleKeyUp);
                Play_EndUpclear = false;
                Play_EndUpclearCalback = Play_handleKeyDown;
                Play_EndUpclearID = Main_setTimeout(Play_keyUpEnd, Screens_KeyUptimeout, Play_EndUpclearID);
            }
            break;
        case KEY_DOWN:
            if (Play_isPanelShowing()) {
                Play_clearHidePanel();

                if (PlayVod_PanelY < 2) {
                    PlayVod_PanelY++;
                    Play_BottomIconsFocus(false, true);
                } else Play_BottomUpDown(1, -1);

                Play_setHidePanel();
            } else if (Play_MultiDialogVisible()) {
                Play_MultiRemoveFocus();
                if (Play_Multi_MainBig) {
                    Play_MultiDialogPos = !Play_MultiDialogPos ? 2 : 0;
                } else {
                    Play_MultiDialogPos += 2;
                    if (Play_MultiDialogPos > 3) Play_MultiDialogPos -= 4;
                }
                Play_MultiAddFocus();
            } else if (Play_isEndDialogVisible()) Play_EndDialogUpDown(1);
            else if (UserLiveFeed_isPreviewShowing()) UserLiveFeed_KeyUpDown(1);
            else if (PlayExtra_PicturePicture || Play_MultiEnable) {
                Main_clearAllPlayerEvents();
                Main_addEventListener('keyup', Play_handleKeyUp);
                Play_EndUpclear = false;
                Play_EndUpclearCalback = Play_handleKeyDown;
                Play_EndUpclearID = Main_setTimeout(Play_PP_Multi_KeyDownHold, Screens_KeyUptimeout, Play_EndUpclearID);
            } else if (Play_isFullScreen) {
                Play_controls[Play_controlsChat].enterKey(1);
            } else {
                Play_showPanel();
            }
            break;
        case KEY_ENTER:
            //ChatLive_Playing = false;
            if (Play_isEndDialogVisible()) {
                if (Play_EndFocus) Play_EndDialogPressed(1);
                else {
                    if (UserLiveFeed_DataObj[UserLiveFeed_FeedPosX][UserLiveFeed_FeedPosY[UserLiveFeed_FeedPosX]].image) {
                        UserLiveFeed_OpenBanner();
                    } else if (UserLiveFeed_obj[UserLiveFeed_FeedPosX].IsGame) UserLiveFeed_KeyEnter(UserLiveFeed_FeedPosX);
                    else if (Play_PreviewId || Play_CheckLiveThumb(true)) {
                        Play_EndDialogEnter = 1;
                        Play_EndUpclearCalback = Play_handleKeyDown;
                        Play_OpenLiveFeed();
                    }
                }
            } else if (Play_isPanelShowing()) {
                Play_clearHidePanel();

                if (!PlayVod_PanelY) {
                    if (PlayVod_IsJumping) PlayVod_jump();
                } else if (PlayVod_PanelY === 1) {
                    if (!Play_isEndDialogVisible()) OSInterface_PlayPauseChange(1);
                } else Play_BottomOptionsPressed(1);

                Play_setHidePanel();
            } else if (Play_MultiDialogVisible()) {
                Play_HideMultiDialog(Play_PreviewId);
                Main_Set_history('live', Play_MultiArray[Play_MultiDialogPos].data); //save before we change
                Play_MultiStartPrestart(Play_MultiDialogPos);
            } else if (UserLiveFeed_isPreviewShowing()) {
                if (UserLiveFeed_DataObj[UserLiveFeed_FeedPosX][UserLiveFeed_FeedPosY[UserLiveFeed_FeedPosX]].image) {
                    UserLiveFeed_OpenBanner();
                } else if (UserLiveFeed_obj[UserLiveFeed_FeedPosX].IsGame) {
                    UserLiveFeed_KeyEnter(UserLiveFeed_FeedPosX);
                } else if (Play_MultiEnable) {
                    if (Play_MultiIsFull()) {
                        var obj1 = Play_preventVodOnPP() && Play_CheckLiveThumb();
                        if (obj1) Play_MultiSetUpdateDialog(obj1);
                    } else Play_MultiStartPrestart();
                } else if (Play_StayDialogVisible()) {
                    Play_OpenLiveFeedCheck();
                } else {
                    Main_clearAllPlayerEvents();
                    Main_addEventListener('keyup', Play_handleKeyUp);
                    PlayExtra_clear = false;
                    UserLiveFeed_ResetFeedId();
                    PlayExtra_KeyEnterID = Main_setTimeout(PlayExtra_KeyEnter, Screens_KeyUptimeout, PlayExtra_KeyEnterID);
                }
            } else {
                Play_showPanel();
            }
            break;
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            Play_KeyReturn(false);
            break;
        case KEY_STOP:
            Play_CheckPreview();
            Play_Exit();
            break;
        case KEY_PLAY:
        case KEY_KEYBOARD_SPACE:
        case KEY_PLAYPAUSE:
            if (!Play_isEndDialogVisible()) OSInterface_PlayPauseChange(1);
            break;
        case KEY_1:
            if (UserLiveFeed_isPreviewShowing()) {
                if (UserLiveFeed_DataObj[UserLiveFeed_FeedPosX][UserLiveFeed_FeedPosY[UserLiveFeed_FeedPosX]].image) {
                    UserLiveFeed_OpenBanner();
                } else if (UserLiveFeed_obj[UserLiveFeed_FeedPosX].IsGame) {
                    UserLiveFeed_KeyEnter(UserLiveFeed_FeedPosX);
                } else if (Play_MultiEnable) {
                    if (Play_MultiIsFull()) {
                        var obj2 = Play_CheckLiveThumb();
                        if (obj2) Play_MultiSetUpdateDialog(obj2);
                    } else Play_MultiStartPrestart();
                } else {
                    PlayExtra_KeyEnter();
                }
            }
            break;
        case KEY_3:
            Play_controls[Play_controlsChat].enterKey(1);
            break;
        case KEY_PG_UP:
            if (UserLiveFeed_isPreviewShowing()) UserLiveFeed_KeyUpDown(-1);
            else if (Play_isFullScreen && Play_isChatShown()) Play_KeyChatPosChage();
            else UserLiveFeed_ShowFeed();
            break;
        case KEY_PG_DOWN:
            if (UserLiveFeed_isPreviewShowing()) UserLiveFeed_KeyUpDown(1);
            else if (Play_isFullScreen && Play_isChatShown()) Play_KeyChatSizeChage();
            else UserLiveFeed_ShowFeed();
            break;
        case KEY_2:
        case KEY_MEDIA_FAST_FORWARD:
            if (Play_isEndDialogVisible() || Play_MultiDialogVisible() || Play_MultiEnable) break;

            if (UserLiveFeed_isPreviewShowing()) UserLiveFeed_FeedRefresh();
            else Play_controls[Play_controlsChatSide].enterKey(1);

            break;
        case KEY_MEDIA_REWIND:
            if (Play_isEndDialogVisible() || Play_MultiDialogVisible()) break;

            Play_controls[Play_MultiStream].enterKey();

            break;
        case KEY_MEDIA_NEXT:
            if (Play_isEndDialogVisible() || Play_MultiDialogVisible()) break;

            if (Play_MultiEnable) Play_MultiEnableKeyRightLeft(1);
            else if (PlayExtra_PicturePicture) Play_AudioChangeLeftRight();
            else PlayVod_QuickJump(5);

            break;
        case KEY_MEDIA_PREVIOUS:
            if (Play_isEndDialogVisible() || Play_MultiDialogVisible()) break;

            if (Play_MultiEnable) Play_MultiEnableKeyRightLeft(-1);
            else if (PlayExtra_PicturePicture) Play_AudioChangeLeftRight();
            else PlayVod_QuickJump(-5);

            break;
        case KEY_4:
            Play_controls[Play_controlsChatSend].enterKey();
            break;
        case KEY_NUMPAD_0:
        case KEY_0:
        case KEY_U:
            Main_UpdateDialogShowCheck();
            break;
        case KEY_C:
        case KEY_NUMPAD_5:
        case KEY_5:
            Play_showControlsDialog(Play_handleKeyDown);
            break;
        default:
            break;
    }
}

function Play_showControlsDialog(removeEventListener) {
    Main_clearAllPlayerEvents();

    Play_controlsEventListener = removeEventListener;
    Main_removeEventListener('keydown', removeEventListener);
    Main_addEventListener('keydown', Play_handleKeyControls);
    Main_ShowElement('dialog_controls_player');
    Main_EventScreen('Controls_Player');
}

function Play_HideControlsDialog() {
    Main_HideElement('dialog_controls_player');
    Main_removeEventListener('keydown', Play_handleKeyControls);
    Main_addEventListener('keydown', Play_controlsEventListener);
}

function Play_isControlsDialogVisible() {
    return Main_isElementShowing('dialog_controls_player');
}

function Play_handleKeyControls(event) {
    //Main_Log('Screens_handleKeyControls ' + event.keyCode);

    switch (event.keyCode) {
        case KEY_ENTER:
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            Play_HideControlsDialog();
            break;
        default:
            break;
    }
}

/*
 * SmartTwitchTV - Player panel, buffer/warning/exit dialogs and video status
 * Split from Play.js (behaviour unchanged, functions stay global).
 */

function Play_EndStart(hosting, PlayVodClip) {
    Main_values.Play_isHost = hosting;
    Play_EndSet(PlayVodClip);
    Play_PlayEndStart(PlayVodClip);
}

function Play_showBufferDialog() {
    if (Main_IsOn_OSInterface) OSInterface_mshowLoading(true);
    else Main_ShowElement('dialog_loading_play');
}

function Play_HideBufferDialog() {
    if (Main_IsOn_OSInterface) OSInterface_mshowLoading(false);
    else Main_HideElement('dialog_loading_play');
}

function Play_showWarningDialog(text, timeout) {
    Main_innerHTMLWithEle(Play_dialog_warning_play_text, text);
    Main_ShowElementWithEle(Play_dialog_warning_play);

    if (timeout) {
        Play_showWarningDialogId = Main_setTimeout(
            function () {
                Play_IsWarning = false;
                Play_HideWarningDialog();
            },
            timeout,
            Play_showWarningDialogId
        );
    } else Main_clearTimeout(Play_showWarningDialogId);
}

function Play_HideWarningDialog() {
    Main_HideElementWithEle(Play_dialog_warning_play);
}

function Play_WarningDialogVisible() {
    return Main_isElementShowingWithEle(Play_dialog_warning_play);
}

function Play_showWarningMiddleDialog(text, timeout, IsLiveWarning) {
    Main_innerHTMLWithEle(Play_dialog_warning_play_middle_text, text);
    Play_dialog_warning_play_middle.style.width = '';

    if (UserLiveFeed_isPreviewShowing()) {
        Play_dialog_warning_play_middle.style.top = '90vh';
    } else if (IsLiveWarning) {
        Play_dialog_warning_play_middle.style.top = '81.5vh';
        if (PlayClip_isOn) {
            Play_dialog_warning_play_middle.style.width = PlayClip_HasVOD ? '44%' : '50%';
        } else {
            Play_dialog_warning_play_middle.style.width = '49%';
        }
    } else Play_dialog_warning_play_middle.style.top = '50vh';

    Main_ShowElementWithEle(Play_dialog_warning_play_middle);

    if (timeout) {
        Play_showWarningMiddleDialogId = Main_setTimeout(
            function () {
                Play_HideWarningMidleDialog();
            },
            timeout,
            Play_showWarningMiddleDialogId
        );
    } else {
        Main_clearTimeout(Play_showWarningMiddleDialogId);
    }
}

function Play_HideWarningMidleDialog() {
    Main_HideElementWithEle(Play_dialog_warning_play_middle);
    Main_clearTimeout(Play_showWarningMiddleDialogId);
}

function Play_WarningMidleDialogVisible() {
    return Main_isElementShowingWithEle(Play_dialog_warning_play_middle);
}

function Play_showExitDialog() {
    if (!Play_ExitDialogVisible()) {
        Main_ShowElement('play_dialog_exit');
        Play_exitID = Main_setTimeout(Play_showExitDialog, 3000, Play_exitID);
    } else {
        Play_CleanHideExit();
    }
}

function Play_CleanHideExit() {
    Main_clearTimeout(Play_exitID);
    Main_HideElement('play_dialog_exit');
}

function Play_ExitDialogVisible() {
    return Main_isElementShowing('play_dialog_exit');
}

function Play_ShowPanelStatus(mwhocall) {
    if (Play_Status_Visible === 1 && !Play_StayDialogVisible()) {
        if (Main_IsOn_OSInterface) {
            Play_ShowPanelStatusId = Main_setInterval(
                function () {
                    Play_UpdateStatus(mwhocall);
                },
                1000,
                Play_ShowPanelStatusId
            );
        } else {
            Play_VideoStatusTest();
        }

        Main_ShowElementWithEle(Play_side_info_div);
        Main_AddClassWithEle(Play_side_info_div, 'playsideinfofocus');
    } else {
        Main_clearTimeout(Play_ShowPanelStatusId);
        Main_HideElementWithEle(Play_side_info_div);
        Main_RemoveClassWithEle(Play_side_info_div, 'playsideinfofocus');
    }
}

function Play_UpdateStatus(who_called) {
    var isLive = who_called === 1;

    if (isLive && Main_A_includes_B(Play_data.qualityPlaying, 'Auto')) OSInterface_getVideoQuality(0);
    else if (who_called === 2 && Main_A_includes_B(PlayVod_qualityPlaying, 'Auto')) OSInterface_getVideoQuality(1);

    OSInterface_getVideoStatus(isLive, who_called);
}

function Play_isPanelShowing() {
    return Play_PanneInfoDoclId ? parseInt(Play_PanneInfoDoclId.style.opacity) : 0;
}

function Play_ForceShowPannel() {
    if (!Play_PanneInfoDoclId) return;
    Play_PanneInfoDoclId.style.opacity = 1;

    if (!Play_StayDialogVisible()) {
        if (!Play_Status_Visible) {
            Main_ShowElementWithEle(Play_side_info_div);
        } else if (Play_Status_Visible === 1) {
            Main_RemoveClassWithEle(Play_side_info_div, 'playsideinfofocus');
        }
    }

    Play_PanneInfoDoclId.style.pointerEvents = '';
}

function Play_ForceHidePannel() {
    if (!Play_PanneInfoDoclId) return;
    Play_PanneInfoDoclId.style.opacity = 0;

    if (!Play_Status_Visible) Main_HideElementWithEle(Play_side_info_div);
    else if (Play_Status_Visible === 1) Main_AddClassWithEle(Play_side_info_div, 'playsideinfofocus');

    Play_PanneInfoDoclId.style.pointerEvents = 'none';
}

function Play_hidePanelFull(PlayVodClip) {
    if (PlayVodClip === 1) Play_hidePanel();
    else if (PlayVodClip === 2) PlayVod_hidePanel();
    else if (PlayVodClip === 3) PlayClip_hidePanel();
}

function Play_hidePanel() {
    //return;//return;
    Play_ForceHidePannel();

    //Reset values
    Play_qualityReset();
    Play_ResetSpeed();
    //Play_ResetProxy();
    Play_ResetLowlatency();
    Play_controls[Play_controlsBack].enterKey(1, true);
    Play_BottonIconsResetFocus(true);

    if (Play_MultiEnable || PlayExtra_PicturePicture) Play_ResetQualityControls();

    Play_clearHidePanel();
    PlayVod_ClearProgressJumptime(0);
}

function Play_showPanel() {
    Play_CleanHideExit();
    Play_ForceShowPannel();
    Play_ResetPanel(1);

    if (!Play_StayDialogVisible()) {
        PlayVod_RefreshProgressBarrStart(true, 0);
    } else {
        PlayVod_PanelY = 2;
        Play_BottomIconsFocus();
        Play_RefreshWatchingTime();
        PlayVod_RefreshProgressBarrID = Main_setInterval(Play_RefreshWatchingTime, 1000, PlayVod_RefreshProgressBarrID);
    }

    Main_setTimeout(function () {
        Play_updateStreamInfo();
    }, 0);

    if (Play_getQualitiesFail) {
        Play_getQualities(1, true);
    }
}

function Play_VideoStatusTest() {
    Play_UpdateVideoStatus(
        STR_SPACE_HTML + Play_getMbps(101 * 1000000) + ' | 150.00',
        Play_getMbps(115 * 1000000) + ' | 150.00 ',
        STR_SPACE_HTML + STR_SPACE_HTML + '0 | 27',
        '14.27',
        Play_isOn ? (Play_LowLatency ? 2.05 : 13.13) : null,
        ' 15.05 | 16.50'
    );
}

function Play_UpdateVideoStatus(net_speed, net_act, dropped_frames, buffer_size, latency, ping) {
    Main_innerHTMLWithEle(
        Play_StreamStatus,
        STR_NET_SPEED +
            STR_SPACE_HTML +
            STR_SPACE_HTML +
            net_speed +
            STR_AVG +
            STR_BR +
            STR_NET_ACT +
            STR_SPACE_HTML +
            net_act +
            STR_AVG +
            STR_BR +
            STR_DROOPED_FRAMES +
            dropped_frames +
            STR_TODAY +
            STR_BR +
            STR_BUFFER_HEALT +
            buffer_size +
            STR_BR +
            (latency !== null ? STR_LATENCY + latency + STR_BR : '') +
            STR_PING +
            ping +
            STR_AVG +
            Play_UpdateVideoStatusGetProxy()
    );
}

function Play_UpdateVideoStatusGetProxy() {
    if (!Play_isOn) {
        return '';
    }
    var str = STR_BR + PROXY_SERVICE;

    if (!use_proxy) {
        str += PROXY_SERVICE_OFF;
    } else if (proxy_fail_counter > proxy_fail_counter_checker) {
        str += PROXY_SERVICE_FAIL.replace('%x', proxy_fail_counter);
    } else {
        str += PROXY_SERVICE_STATUS;
    }

    if (Play_Status_Visible === 1) {
        var len = Main_LogBuffer.length;
        if (len > 0) {
            var start = Math.max(0, len - 6);
            for (var i = start; i < len; i++) {
                var logLine = Main_LogBuffer[i];
                var lastSpace = logLine.lastIndexOf(' ');
                if (lastSpace > 40) logLine = logLine.substring(0, lastSpace);
                if (logLine.length > 55) logLine = logLine.substring(0, 55) + '…';
                str += STR_BR + '<span style="color:#CCC;font-size:85%">' + logLine + '</span>';
            }
        }
    }

    return str;
}

function Play_ExportProxyLogs() {
    if (!Main_LogBuffer.length) {
        OSInterface_showToast(STR_PROXY_LOGS_EMPTY);
        return;
    }
    var now = new Date();
    var fileName =
        'SmartTwitchTV_logs_' +
        now.getFullYear() +
        ('0' + (now.getMonth() + 1)).slice(-2) +
        ('0' + now.getDate()).slice(-2) +
        '_' +
        ('0' + now.getHours()).slice(-2) +
        ('0' + now.getMinutes()).slice(-2) +
        '.txt';
    var content =
        'SmartTwitchTV App Log Export\nDate: ' +
        now.toLocaleString() +
        '\nVersion: ' + version.WebVersion + ' (WebTag ' + version.WebTag + ', APK ' + version.publishVersionCode + ')' +
        '\n========================================\n\n' +
        Main_LogBuffer.join('\n') +
        '\n';
    OSInterface_SaveFile(fileName, content);
    OSInterface_showToast(STR_EXPORT_LOGS + ': ' + fileName);
}

function Play_ShowVideoStatus(showLatency, Who_Called, valueString) {
    if (!valueString) return;

    var value = JSON.parse(valueString);

    if (Play_Status_Visible !== 2) {
        Play_UpdateVideoStatus(
            value[0],
            value[1],
            value[2] + ' | ' + (value[3] < 10 ? STR_SPACE_HTML + STR_SPACE_HTML : '') + value[3],
            value[4],
            showLatency ? value[5] : null,
            value[6]
        );
    }

    //Remove the check after some app updates
    var timeMs = value[9] ? value[9] : OSInterface_gettime();

    Play_BufferSize = parseFloat(value[7]);

    if (Who_Called !== 2) {
        Play_BufferSize = Math.ceil(Play_BufferSize);
    }

    if (Who_Called === 1) {
        PlayVod_ChaptersSetGame(timeMs);
    }

    if (value[8] > 0) {
        Play_UpdateDurationDiv(value[8]);
    }

    var current_time_seconds = timeMs / 1000,
        duration = Play_DurationSeconds;

    if (current_time_seconds < 0) {
        //playback was paused, buffer is bigger then duration
        duration = Play_DurationSeconds + Math.abs(current_time_seconds);
        if (duration !== Play_DurationSeconds) {
            Play_DurationSeconds = duration;
            Main_textContentWithEle(Play_BottonIcons_Progress_Duration, Play_timeS(Play_DurationSeconds));
        }

        current_time_seconds = 1;
    }

    PlayVod_ProgressBarrUpdate(current_time_seconds, duration, !PlayVod_IsJumping || PlayVod_PanelY);
}

function Play_clearHidePanel() {
    Main_clearTimeout(Play_PanelHideID);
    PlayVod_ProgressBaroffset = 0;
}

function Play_setHidePanel() {
    if (Play_isPaused()) return; // keep the panel visible while paused
    Play_PanelHideID = Main_setTimeout(Play_hidePanel, 5000, Play_PanelHideID);
}

//called by android PlayerActivity
function Play_PannelEndStart(PlayVodClip, fail_type, errorCode) {
    // Called only by JAVA
    //Stop all players to make sure no more end call happen
    if (Main_IsOn_OSInterface && fail_type) {
        OSInterface_stopVideo();
        Play_showWarningDialog((fail_type === 1 ? STR_PLAYER_ERROR : STR_PLAYER_LAG_ERRO) + Play_GetErrorCode(errorCode), 2000);
    }

    Main_setTimeout(
        function () {
            if (PlayVodClip === 1) {
                //live
                PlayExtra_ClearExtra();
                Play_EndErrorStart();
            } else {
                Play_PlayEndStart(PlayVodClip);
            }
        },
        PlayVodClip === 1 ? 2000 : 0 //Allow a delay before check the host, to make sure the server has updated
    );
}

function Play_PlayEndStart(PlayVodClip) {
    if (PlayVodClip === 1 && Settings_value.play_stay.defaultValue) {
        Play_StartStay();
        return;
    }
    Play_PrepareshowEndDialog(PlayVodClip);
    Play_EndTextCounter = !Play_EndSettingsCounter ? -2 : Play_EndSettingsCounter;

    Play_EndText(PlayVodClip);
    Play_showEndDialog(PlayVodClip);
}

function Play_EndErrorStart(error_410) {
    if (error_410) {
        Play_IsWarning = true;
        Play_showWarningDialog(STR_410_ERROR);
    }

    Play_SetControlsVisibility('ShowInStay');

    ChatLive_Clear(0);
    ChatLive_Clear(1);

    Play_EndSet(1);
    Play_PlayEndStart(1);
}

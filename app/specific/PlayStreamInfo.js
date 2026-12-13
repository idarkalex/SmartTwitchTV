/*
 * SmartTwitchTV - Live check, resume-after-online and stream info/logo/follow refresh
 * Split from Play.js (behaviour unchanged, functions stay global).
 */

//When update this check PlayClip_CheckIfIsLiveResult
function Play_CheckIfIsLiveResult(response) {
    Play_CheckIfIsLiveResultEnd(response, Play_isOn, Play_OpenLiveFeed);
}

function Play_CheckIfIsLiveResultEnd(response, isOn, callback, callbackError) {
    if (isOn && response) {
        var responseObj = JSON.parse(response);

        if (UserLiveFeed_ObjNotNull(UserLiveFeed_FeedPosX) && responseObj.checkResult > 0 && responseObj.checkResult === Play_PreviewCheckId) {
            var StreamInfo = UserLiveFeed_GetObj(UserLiveFeed_FeedPosX),
                isVod = UserLiveFeed_FeedPosX >= UserLiveFeedobj_UserVodPos,
                error = StreamInfo[6] + STR_SPACE_HTML;

            Play_PreviewId = StreamInfo[7];

            Play_CheckIfIsLiveResultCheck(response, responseObj, error, isVod, callback, callbackError);
        }
    }
}

function Play_CheckIfIsLiveResultCheck(response, responseObj, error, isVod, callback, callbackError) {
    if (responseObj.status === 200) {
        Play_PreviewURL = responseObj.url;
        Play_PreviewResponseText = responseObj.responseText;
        callback();
        return;
    } else {
        error += Play_CheckIfIsLiveGetError(response, isVod);
    }

    Play_CheckIfIsLiveStartFail(error, 2000, callbackError);
}

function Play_CheckIfIsLiveGetError(response, isVod) {
    var error;

    if (response.status === 1) {
        error = (isVod ? 'VOD' : STR_LIVE) + STR_SPACE_HTML + STR_IS_SUB_ONLY_ERROR;
    } else if (response.status === 403) {
        error = (isVod ? 'VOD' : STR_LIVE) + STR_BR + STR_FORBIDDEN;
    } else {
        if (isVod) {
            error = STR_PREVIEW_ERROR_LOAD + STR_SPACE_HTML + 'VOD' + STR_PREVIEW_ERROR_LINK + STR_PREVIEW_VOD_DELETED;
        } else {
            error = STR_LIVE + STR_SPACE_HTML + STR_IS_OFFLINE;
        }
    }

    return error;
}

function Play_CheckIfIsLiveStart(callback) {
    if (UserLiveFeed_ObjNotNull(UserLiveFeed_FeedPosX)) {
        Play_showBufferDialog();

        var obj = UserLiveFeed_GetObj(UserLiveFeed_FeedPosX),
            id,
            isLive = false;

        if (UserLiveFeed_FeedPosX >= UserLiveFeedobj_UserVodPos) {
            //vod

            id = obj[7];
        } else {
            //live

            isLive = true;
            id = obj[6];
        }

        Play_PreviewCheckId = new Date().getTime();

        PlayHLS_GetPlayListAsync(isLive, id, Play_PreviewCheckId, null, callback);
    }
}

function Play_CheckIfIsLiveStartFail(text, time, callbackError) {
    Play_HideBufferDialog();
    Play_CheckIfIsLiveCleanEnd();

    Play_showWarningMiddleDialog(text, time);

    if (callbackError) callbackError();
}

function Play_CheckIfIsLiveClean(fail_type, errorCode) {
    //called from java

    var reason = STR_PREVIEW_END;
    if (fail_type === 1) reason = STR_PLAYER_ERROR;
    if (fail_type === 2) reason = STR_PLAYER_LAG_ERRO;

    if (Sidepannel_isShowingUserLive()) {
        Sidepannel_CheckIfIsLiveWarn(reason + Play_GetErrorCode(errorCode), 0);
    } else if (Main_isScene1DocVisible() && ScreenObj[Main_values.Main_Go]) {
        if (ScreenObj[Main_values.Main_Go].screenType === 2 && Settings_Obj_default('auto_clip_preview')) {
            var id = ScreenObj[Main_values.Main_Go].posY + '_' + ScreenObj[Main_values.Main_Go].posX;

            if (!ScreenObj[Main_HistoryClip].histPosX[1]) {
                //Save as we have watched it all
                var data = Screens_GetObj(Main_values.Main_Go);

                Main_SetStyleById(ScreenObj[Main_values.Main_Go].ids[7] + id, 'width', '100%');

                Main_Set_history('clip', data);
                Main_history_UpdateVodClip(data[7], data[1], 'clip');
            }

            if (PlayClip_getIdNext(1, 0)) {
                //Use OSInterface_keyEvent to prevent odd screen scroll visual behavior
                OSInterface_keyEvent(3, 0);
                //send a key up with a minor delay to simulate a click
                Main_setTimeout(function () {
                    OSInterface_keyEvent(3, 1);
                }, 25);
            } else {
                Play_CheckIfIsLiveCleanEnd();

                Main_RemoveClass(ScreenObj[Main_values.Main_Go].ids[1] + id, 'opacity_zero');
            }
        } else {
            OSInterface_ClearSidePanelPlayer();

            Screens_LoadPreviewWarn(reason + Play_GetErrorCode(errorCode), Main_values.Main_Go, fail_type ? 5000 : 2000);
        }
    } else {
        Play_CheckIfIsLiveStartFail(reason + Play_GetErrorCode(errorCode), fail_type ? 5000 : 2000);
    }
}

function Play_CheckIfIsLiveCleanEnd() {
    Play_PreviewURL = '';
    Play_PreviewId = null;
    Play_PreviewResponseText = '';
    Play_PreviewOffset = 0;
}

function Play_CheckResume() {
    if (Play_isOn) Play_Resume();
    else if (PlayVod_isOn) PlayVod_Resume();
    else if (PlayClip_isOn) PlayClip_Resume();
    else if (Sidepannel_isShowingUserLive()) {
        Sidepannel_UpdateThumbDiv();
        Play_CheckIfIsLiveCleanEnd();
        Sidepannel_ShowFeed();
    }
}

function Play_Resume() {
    UserLiveFeed_Hide();

    ChatLive_Playing = true;
    Main_innerHTMLWithEle(
        Play_BottonIcons_Pause,
        '<div id="pause_button_icon_holder"><i id="pause_button_icon" class="pause_button3d icon-pause"></i></div>'
    );
    Play_showBufferDialog();
    Play_ResumeAfterOnlineCounter = 0;

    if (navigator.onLine) {
        Play_ResumeAfterOnline();
    } else {
        Play_ResumeAfterOnlineId = Main_setInterval(Play_ResumeAfterOnline, 100, Play_ResumeAfterOnlineId);
    }

    Play_ShowPanelStatus(1);
}

function Play_ResumeAfterOnlineMulti(pos) {
    //delay it call as some slow end device will not be able to handle all at once
    Main_setTimeout(function () {
        if (Play_MultiArray[pos].data.length > 0 && !Main_isStopped && Play_isOn && Play_MultiEnable) Play_MultiStart(pos);
    }, 25 * pos);
}

function Play_ResumeAfterOnline() {
    if (navigator.onLine || Play_ResumeAfterOnlineCounter > 200) {
        Main_clearInterval(Play_ResumeAfterOnlineId);
        Play_CheckIfIsLiveCleanEnd();

        if (Play_MultiEnable) {
            Play_data_old = JSON.parse(JSON.stringify(Play_data_base));
            Play_data = JSON.parse(JSON.stringify(Play_MultiArray[Play_MultiFirstAvailable()]));
            Play_data.watching_time = new Date().getTime();

            var i = 0;

            for (i; i < Play_MultiArray_length; i++) {
                Play_ResumeAfterOnlineMulti(i);
            }

            Main_setTimeout(function () {
                if (!Main_isStopped && Play_isOn) ChatLive_Init(0);
            }, 200);
        } else {
            Play_data.watching_time = new Date().getTime();
            Play_SetControlsVisibility('ShowInStay');
            // TO test a if a stream has ended during a resume process force change this
            //PlayExtra_data.data[6] = 'testtt';
            //PlayExtra_data.data[14] = 1234;
            //Play_data.data[6] = 'testtt';
            //Play_data.data[14] = 1234;
            if (PlayExtra_PicturePicture) {
                PlayExtra_Resume(true);
            }
            Play_loadData();
        }
    }
    Play_ResumeAfterOnlineCounter++;
}

function Play_getStreamData(channel_name) {
    return PlayHLS_GetPlayListSync(true, channel_name);
}

function Play_UpdateMainStreamDiv() {
    if (!Play_data.data.length) {
        return;
    }

    if (streamTitle !== Play_data.data[2]) {
        var title = Play_data.data[2];
        if (!Play_twemojiCache[title]) {
            Play_twemojiCache[title] = twemoji.parse(title, false, true);
        }
        Main_innerHTML('stream_info_title', Play_twemojiCache[title]);
    }
    streamTitle = Play_data.data[2];

    if (streamGame !== Play_data.data[3]) {
        Main_textContent('stream_info_game', Play_data.data[3] !== '' ? STR_PLAYING + Play_data.data[3] : '');
    }
    streamGame = Play_data.data[3];

    if (streamViewers !== Play_data.data[13]) {
        Main_innerHTML(
            'stream_live_viewers',
            STR_SPACE_HTML + STR_FOR + Main_formatNumber(Play_data.data[13]) + STR_SPACE_HTML + Main_GetViewerStrings(Play_data.data[13])
        );
    }
    streamViewers = Play_data.data[13];

    if (Play_data.data[9]) {
        Play_LoadLogo(Main_getElementById('stream_info_icon'), Play_data.data[9]);
    }
    Play_updateStreamLogo();

    Play_controls[Play_controlsChanelCont].setLabel(Play_data.data[1]);
    Play_controls[Play_controlsGameCont].setLabel(Play_data.data[3]);
    Main_innerHTML('chat_container_name_text0', STR_SPACE_HTML + Play_data.data[1] + STR_SPACE_HTML);

    Play_SetAudioIcon();
}

function Play_UpdateMainStream(startChat, refreshInfo) {
    if (startChat) {
        ChatLive_Init(0);
    }

    Play_CheckFollow(Play_data.data[14]);
    Play_UpdateMainStreamDiv();

    if (refreshInfo) {
        Play_updateStreamInfoStart();
    }
}

function Play_updateStreamInfoStart() {
    if (!Play_data.data[14]) return;

    var theUrl = Main_helix_api + 'streams?user_id=' + Play_data.data[14];

    Play_updateStreamInfoStartId = new Date().getTime();

    BaseXmlHttpGet(theUrl, Play_updateStreamInfoStartValues, Play_updateStreamInfoStartError, 0, Play_updateStreamInfoStartId, true);
}

function Play_updateStreamInfoStartValues(response, key, ID) {
    var obj = JSON.parse(response);

    if (Play_isOn && obj.data && obj.data.length && Play_updateStreamInfoStartId === ID) {
        Play_updateStreamInfoEnd(obj.data[0]);

        Play_updateVodInfo(obj.data[0].user_id, obj.data[0].id);

        if (!Main_IsOn_OSInterface && obj.data[0]) {
            Play_SetSceneBackground(obj.data[0].thumbnail_url.replace('{width}x{height}', '1280x720') + Main_randomImg);
        }
    }
}

function Play_updateStreamInfoEnd(response) {
    var tempData = ScreensObj_LiveCellArray(response);

    //Prevent save the wrong stream data this can happen when switching right after enable PP mode
    if (Play_data.data.length > 0 && Main_A_equals_B(tempData[14], Play_data.data[14])) {
        Play_data.data = tempData;

        Play_UpdateMainStreamDiv();

        Main_Set_history('live', Play_data.data, !Play_isPlaying());
    }
}

function Play_updateStreamInfoStartError() {
    Main_Set_history('live', Play_data.data, !Play_isPlaying());
}

function Play_isPlaying() {
    return Play_isOn && Play_data.data.length > 0 && !Play_isEndDialogVisible() && !Play_StayDialogVisible() && OSInterface_getPlaybackState();
}

function Play_CheckFollow(id) {
    if (AddUser_UserIsSet() && id) {
        AddCode_PlayRequest = true;
        AddCode_Channel_id = id;
        AddCode_CheckFollow();
    } else Play_hideFollow();
}

function Play_hideFollow() {
    Play_controls[Play_controlsFollow].setLabel(STR_NOKEY);
    AddCode_IsFollowing = false;
}

function Play_setFollow() {
    Play_controls[Play_controlsFollow].setLabel(
        (AddCode_IsFollowing ? STR_FOLLOWING : STR_FOLLOW) + ' - ' + (Play_isOn ? Play_data.data[1] : Main_values.Main_selectedChannelDisplayname),
        AddCode_IsFollowing
    );
}

function Play_updateVodInfo(Channel_id, BroadcastID) {
    var theUrl = Main_helix_api + 'videos?first=1' + '&user_id=' + Channel_id + '&type=archive&sort=time';

    BaseXmlHttpGet(theUrl, Play_updateVodInfoSuccess, noop_fun, parseInt(BroadcastID), null, true);
}

function Play_updateVodInfoSuccess(response, BroadcastID) {
    response = JSON.parse(response);

    if (response.data && response.data.length) {
        var firstVod = response.data[0];

        if (firstVod.stream_id.toString() === BroadcastID.toString()) {
            Main_history_UpdateLiveVod(BroadcastID, firstVod.id, null);
            Play_RewindId[BroadcastID] = firstVod.id;
        }
    }
}

function Play_updateStreamInfo() {
    if (Play_MultiEnable) {
        var i = 0;

        for (i; i < Play_MultiArray_length; i++) {
            Play_updateStreamInfoMulti(i);
        }
    } else {
        //When update this also update PlayExtra_updateStreamInfo
        Play_updateStreamInfoGet(Main_helix_api + 'streams?user_id=' + Play_data.data[14], 1);
    }
}

function Play_updateStreamLogo() {
    if (Play_data.data && Play_data.data.length && Play_data.data[10] !== null && Play_data.data[9] !== null) {
        Play_updateStreamLogoEnd();
    }

    Play_updateStreamLogoValuesId = new Date().getTime();
    var theUrl = Main_helix_api + 'users?id=' + Play_data.data[14];

    BaseXmlHttpGet(theUrl, Play_updateStreamLogoValues, noop_fun, null, Play_updateStreamLogoValuesId, true);
}

function Play_updateStreamLogoValues(responseText, key, id) {
    if (!Play_data || !Play_data.data || !Play_data.data.length) {
        return;
    }

    var response = JSON.parse(responseText);
    if (response.data && response.data.length && Play_updateStreamLogoValuesId === id) {
        //TODO update this with a API that provides logo and is partner
        var objData = response.data[0];

        if (Main_A_equals_B(objData.id, Play_data.data[14])) {
            Play_data.data[10] = objData.broadcaster_type === 'partner';
            Play_data.data[9] = objData.profile_image_url;

            Play_updateStreamLogoEnd();
        }
    }
}

function Play_updateStreamLogoEnd() {
    var div = Play_partnerIcon(
        Play_data.isHost ? Play_data.DisplayNameHost : Play_data.data[1],
        Play_data.data[10],
        0,
        Play_data.data[5] ? '[' + Play_data.data[5].split('[')[1] : '',
        Play_data.data[8]
    );

    if (updateStreamDivValue !== div) {
        Main_innerHTML('stream_info_name', div);
    }
    updateStreamDivValue = div;

    if (updateStreamLogoValue !== Play_data.data[9]) {
        Play_LoadLogo(Main_getElementById('stream_info_icon'), Play_data.data[9]);
    }
    updateStreamLogoValue = Play_data.data[9];
}

function Play_ResetStreamInfo() {
    updateStreamDivValue = null;
    updateStreamLogoValue = null;
    streamTitle = null;
    streamGame = null;
    streamViewers = null;

    updateLogoMainDiv = null;
    updateLogoMainLogo = null;

    updateLogoPPDiv = null;
    updateLogoPPLogo = null;

    streamTitle1 = null;
    streamGame1 = null;
    streamViewers1 = null;
    streamTitle2 = null;
    streamGame2 = null;
    streamViewers2 = null;

    for (var i = 0; i < 4; i++) {
        streamTitleMulti[i] = null;
        streamGameMulti[i] = null;
        streamViewersMulti[i] = null;
        streamAudioMulti[i] = null;
        streamExtraMulti[i] = null;

        updateStreamLogoMultiValue[i] = null;
        updateStreamDivMultiValue[i] = null;
        updateStreamExtraValue[i] = null;
    }
}

function Play_updateStreamInfoGet(theUrl, Is_play) {
    Play_updateStreamInfoGetId = new Date().getTime();

    BaseXmlHttpGet(theUrl, Play_updateStreamInfoValues, Play_updateStreamInfoGetError, Is_play, Play_updateStreamInfoGetId, true);
}

function Play_updateStreamInfoValues(response, Is_play, ID) {
    var obj = JSON.parse(response);

    if (Play_isOn && obj.data && obj.data.length && Play_updateStreamInfoGetId === ID) {
        if (Is_play) {
            Play_updateStreamInfoEnd(obj.data[0]);

            if (PlayExtra_PicturePicture) {
                PlayExtra_updateStreamInfo();
            }
        } else {
            var tempData = ScreensObj_LiveCellArray(obj.data[0]);

            Main_Set_history('live', tempData, !Play_isPlaying());

            //if ... Player is playing ... else... was closed by Play_CloseSmall just Main_history_UpdateLive
            if (PlayExtra_data.data.length > 0 && Main_A_equals_B(tempData[14], PlayExtra_data.data[14])) {
                PlayExtra_data.data = tempData;

                PlayExtra_UpdatePanel();
            }
        }
    }
}

function Play_updateStreamInfoGetError(Is_play) {
    if (Play_StayDialogVisible()) return;

    //we fail but we still watching so update the time
    if (Is_play && Play_data.data.length > 0) {
        Main_Set_history('live', Play_data.data, !Play_isPlaying());
    } else if (!Is_play && PlayExtra_data.data.length > 0) {
        Main_Set_history('live', PlayExtra_data.data, !Play_isPlaying());
    }
}

function Play_LoadLogo(ImgObjet, link) {
    ImgObjet.onerror = function () {
        this.onerror = null;
        this.src = IMG_404_BANNER; //img fail to load a predefined logo
    };
    ImgObjet.src = link;
}

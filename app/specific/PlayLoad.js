/*
 * SmartTwitchTV - Stream data load pipeline (loadData results and fallbacks)
 * Split from Play.js (behaviour unchanged, functions stay global).
 */

function Play_loadData(synchronous) {
    //Main_Log('Play_loadData');

    if (Main_IsOn_OSInterface) {
        Play_loadDataId = new Date().getTime();

        //On resume to avoid out of sync resumes we run PP synchronous
        if (synchronous) {
            var StreamData = Play_getStreamData(Play_data.data[6]);

            if (StreamData) Play_loadDataResultEnd(JSON.parse(StreamData));
            else Play_loadDataErrorFinish();
        } else {
            PlayHLS_GetPlayListAsync(true, Play_data.data[6], Play_loadDataId, null, Play_loadDataResult);
        }
    } else Play_loadDataSuccessFake();
}

function Play_loadDataResult(response) {
    if (Play_isOn) {
        if (response) {
            var responseObj = JSON.parse(response);

            if (responseObj.checkResult > 0 && responseObj.checkResult === Play_loadDataId) {
                Play_loadDataResultEnd(responseObj);
            }
        } else {
            Play_loadDataErrorFinish();
        }
    }
}

function Play_loadDataResultEnd(responseObj) {
    if (responseObj.status === 200) {
        Play_data.AutoUrl = responseObj.url;
        Play_loadDataSuccessEnd(responseObj.responseText, true);
        return;
    } else if (responseObj.status === 1 || responseObj.status === 403 || responseObj.status === 404 || responseObj.status === 410) {
        //404 = off line
        //403 = forbidden access
        //410 = api v3 is gone use v5 bug
        Play_loadDataErrorFinish(responseObj.status === 410, responseObj.status === 403 || responseObj.status === 1);
        return;
    }

    Play_loadDataErrorFinish();
}

function Play_loadDataSuccessEnd(playlist, startChat, SkipSaveHistory) {
    if (Play_EndDialogEnter === 2) {
        PlayVod_PreshutdownStream(true);
    } else if (Play_EndDialogEnter === 3) {
        PlayClip_PreshutdownStream(false);
        PlayClip_isOn = false;
    }

    Play_EndDialogEnter = 0;

    Play_HideEndDialog();
    ChatLive_Playing = true;

    if (Play_OlddataSet()) {
        //reset channel logo to prevent another channel logo
        Play_LoadLogo(Main_getElementById('stream_info_icon'), IMG_404_BANNER);
        Play_UpdateMainStreamDiv();
    }
    Play_UpdateMainStream(startChat, true);

    Play_data.playlist = playlist;
    if (Play_isOn) Play_onPlayer();

    Play_data_old = JSON.parse(JSON.stringify(Play_data_base));
    UserLiveFeed_PreventHide = false;

    UserLiveFeed_SetFeedPicText();

    if (!Play_data.isHost && !SkipSaveHistory) Main_Set_history('live', Play_data.data);

    Main_Log('Play_data.playlist\n' + Play_data.playlist);
}

function Play_loadDataErrorFinish(error_410, Isforbiden) {
    if (Play_EndDialogEnter) {
        Play_EndDialogEnter = 0;
        Play_HideBufferDialog();

        Main_removeEventListener('keydown', Play_handleKeyDown);
        Main_addEventListener('keydown', Play_EndUpclearCalback);

        Play_showWarningMiddleDialog(error_410 ? STR_410_ERROR : Play_data.data[1] + ' ' + STR_LIVE + STR_IS_OFFLINE, 2000);

        Play_RestorePlayDataValues();
        Main_values.Play_WasPlaying = 0;
        Main_SaveValues();
    } else if (Play_OlddataSet()) {
        Play_RestorePlayData(error_410, Isforbiden);
    } else if (!PlayExtra_PicturePicture) {
        if (Isforbiden) {
            Play_ForbiddenLive();
        } else {
            Play_EndErrorStart(error_410);
        }
    } else {
        Play_CloseBigAndSwich(error_410);
    }
}

function Play_OlddataSet() {
    return Play_data_old.data.length > 0;
}

function Play_ForbiddenLive() {
    Play_HideBufferDialog();
    Play_showWarningMiddleDialog(STR_FORBIDDEN, 3000);

    Main_setTimeout(function () {
        if (Play_isOn) Play_EndErrorStart();
    }, 4000);
}

//Browsers crash trying to get the streams link
function Play_loadDataSuccessFake() {
    Play_data.qualities = [
        {
            id: STR_AUTO,
            band: 0,
            codec: 'avc'
        },
        {
            id: '1080p60 | source ',
            band: '| 10.00Mbps',
            codec: ' | avc'
        },
        {
            id: '720p60',
            band: ' | 5.00Mbps',
            codec: ' | avc'
        },
        {
            id: '720p',
            band: ' | 2.50Mbps',
            codec: ' | avc'
        },
        {
            id: '480p',
            band: ' | 2.50Mbps',
            codec: ' | avc'
        },
        {
            id: '320p',
            band: ' | 2.50Mbps',
            codec: ' | avc'
        }
    ];
    Play_SetExternalQualities(Play_data.qualities, 1);
    Play_qualityReset();
    if (Play_isOn) Play_qualityChanged();

    if (!Play_data.isHost) Main_Set_history('live', Play_data.data);

    Main_setTimeout(Play_HideBufferDialog, 1000);
}

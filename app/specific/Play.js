/*
 * Copyright (c) 2017–present Felipe de Leon <fglfgl27@gmail.com>
 *
 * This file is part of SmartTwitchTV <https://github.com/fgl27/SmartTwitchTV>
 *
 * SmartTwitchTV is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * SmartTwitchTV is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with SmartTwitchTV.  If not, see <https://github.com/fgl27/SmartTwitchTV/blob/master/LICENSE>.
 *
 */

//Variable initialization
var Play_ChatPositions = 0;
var Play_ChatPositionConvertBefore = Play_ChatPositions;
var Play_ChatBackground = 0.55;
var Play_ChatSizeValue = 4;
var Play_MaxChatSizeValue = 4;
var Play_PanelHideID = null;
var Play_isFullScreen = true;
var PlayVod_RefreshProgressBarrTimeout = 1000;
var Play_CurrentSpeed = 3;
var Play_PicturePicturePos = 4;
var Play_PicturePictureSize = 2;
var Play_MultiEnable = false;
var Play_LowLatency = 1;
var Play_EndUpclear = false;
var Play_EndUpclearID;
var Play_EndUpclearCalback;
var Play_EndDialogEnter = 0;
var Play_PanneInfoDoclId;
var Play_Multi_MainBig = false;
var Play_DurationSeconds = 0;
var Play_EndDialogElem;
var Play_MultiDialogElem;
var Play_SkipStartAuto = false;
var Play_MaxInstances = 0;
var Play_HasLive;
var Play_HasVod;
var Play_VodObj;
var Play_OpenRewind;
var Play_RewindId = {};

var Play_ChatEnable = false;
var Play_exitID = null;

var Play_ResumeAfterOnlineCounter = 0;
var Play_ResumeAfterOnlineId;
var Play_isOn = false;
var Play_ChatBackgroundID = null;
var Play_Playing = false;
var Play_IsWarning = false;
var Play_EndCounter = 0;
var Play_EndTextCounter = 3;
var Play_EndSettingsCounter = 3;
var Play_EndTextID = null;
var Play_EndFocus = false;
var Play_DialogEndText = '';
var Play_ChatDelayPosition = 0;
var Play_ChatDelayValue = 0;
//var Play_4K_ModeEnable = false;
var Play_TargetHost = '';
var Play_chat_container;
var Play_chat_dialog;
var Play_ProgresBarrElm;
var Play_ProgresBarrBufferElm;
var Play_DefaultjumpTimers = [];

var Play_base_backup_headers_Array = [];
var Play_base_chat_headers_Array = [];
var Play_base_kraken_headers_Array = [];

//counterclockwise movement, Vertical/horizontal Play_ChatPositions
//sizeOffset in relation to the size
var Play_ChatPositionVal = [
    {
        top: 51.8, // Bottom/right 0
        left: 75.1,
        sizeOffset: [31, 16, 0, -25.2, 0] // top - sizeOffset is the defaul top for it chat position
    },
    {
        top: 33, // Middle/right 1
        left: 75.1,
        sizeOffset: [12.5, 0, -6.25, -19.5, 0]
    },
    {
        top: 0.2, // Top/right 2
        left: 75.1,
        sizeOffset: [0, 0, 0, 0, 0]
    },
    {
        top: 0.2, // Top/center 3
        left: 38.3,
        sizeOffset: [0, 0, 0, 0, 0]
    },
    {
        top: 0.2, // Top/left 4
        left: 0.2,
        sizeOffset: [0, 0, 0, 0, 0]
    },
    {
        top: 33, // Middle/left 5
        left: 0.2,
        sizeOffset: [12.5, 0, -6.25, -19.5, 0]
    },
    {
        top: 51.8, // Bottom/left 6
        left: 0.2,
        sizeOffset: [31, 16, 0, -25.2, 0]
    },
    {
        top: 51.8, // Bottom/center 7
        left: 38.3,
        sizeOffset: [31, 16, 0, -25.2, 0]
    }
];

//Conversion between chat at 100% and bellow 50%
var Play_ChatPositionsBefore = [0, 0, 0, 1, 2, 2, 2, 1]; //Chat positions size 50 to 100%
var Play_ChatPositionsAfter = [
    //Chat positions size 100 to 75%
    [0, 1, 2, 2, 2, 1, 0, 0],
    [7, 3, 3, 3, 3, 3, 7, 7],
    [6, 5, 4, 4, 4, 5, 6, 6]
];

var Play_ChatSizeVal = [
    {
        containerHeight: 17, // 12.5%
        percentage: '12.5%',
        dialogTop: -25
    },
    {
        containerHeight: 32, // 25%
        percentage: '25%',
        dialogTop: -40
    },
    {
        containerHeight: 48, // 50%
        percentage: '50%',
        dialogTop: -60
    },
    {
        containerHeight: 73, // 75%
        percentage: '75%',
        dialogTop: -80
    },
    {
        containerHeight: 99.6, // 100%
        percentage: '100%',
        dialogTop: -120
    }
];

var Play_ChatFontObj = [];

//Variable initialization end

// function Play_ResetDefaultQuality() {
//     if (!Main_A_includes_B(Settings_Obj_values('default_quality'), STR_AUTO)) {
//         Play_SetQuality();
//     }
// }

function Play_Start(offline_chat) {
    //Main_Log('Play_Start');

    if (!Play_OlddataSet()) {
        //reset channel logo to prevent another channel logo
        Play_LoadLogo(Main_getElementById('stream_info_icon'), IMG_404_BANNER);
        Play_UpdateMainStreamDiv();
    }

    Play_AudioReset(0);

    Play_StartStayShowBottom();

    Play_SetControlsVisibility('ShowInStay');

    Play_BottonIconsResetFocus();

    PlayClip_HideShowNext(0, 0);
    PlayClip_HideShowNext(1, 0);
    Main_ShowElementWithEle(Play_Controls_Holder);
    Main_textContentWithEle(Play_BottonIcons_Progress_CurrentTime, Play_timeS(0));
    Main_textContentWithEle(Play_BottonIcons_Progress_Duration, Play_timeS(28));
    Play_DurationSeconds = 28;

    Play_data.isHost = Main_values.Play_isHost;
    Main_values.Play_isHost = false;
    Play_HasLive = false;

    Play_BufferSize = 0;

    Play_data.watching_time = new Date().getTime();
    Main_textContentWithEle(Play_infoWatchingTime, ', ' + STR_WATCHING + Play_timeS(0));
    PlayClip_SetProgressBarJumpers();
    PlayVod_previews_clear();
    Main_empty('inner_progress_bar_muted');

    Main_textContentWithEle(Play_infoLiveTime, Play_timeMs(0));

    Play_isOn = true;
    Play_Playing = false;
    var skipTest = false;

    if (offline_chat) {
        Play_StartStay();
    } else if (!Play_PreviewId) {
        Play_showBufferDialog();
        Play_loadData();
    } else {
        Play_data.AutoUrl = Play_PreviewURL;
        Play_SkipStartAuto = !PlayClip_DontSkipStartAuto;
        Play_loadDataSuccessEnd(Play_PreviewResponseText, true, false, true);

        Play_CheckIfIsLiveCleanEnd();
        Play_getQualities(1, false);
        skipTest = true;
    }

    Play_CurrentSpeed = 3;
    Play_ShowPanelStatus(1);

    Main_values.Play_WasPlaying = 1;
    Main_SaveValues(true);
    //Check the Play_UpdateMainStream fun when on a browser
    if (!Main_IsOn_OSInterface && !offline_chat && !skipTest) {
        Play_UpdateMainStream(true, true);
    }

    PlayClip_DontSkipStartAuto = false;

    if (!Main_IsOn_OSInterface) {
        if (enable_embed) {
            //stop chat embed has its own
            Play_hideChat();
            ChatLive_Clear(0);
            Chat_Disable();
            BrowserTestStartLive(Play_data.data[6]);
        }
        //Play_extractQualitiesTest();
    }

    //Play_ResetProxy();
}

// To Force a warn, not used regularly so keep commented out
//function Play_Warn(text) {
//    Play_showWarningMiddleDialog(text);
//}

var Play_PreviewURL = '';
var Play_PreviewId = null;
var Play_PreviewOffset = 0;
var Play_PreviewResponseText = '';
var Play_PreviewCheckId = 0;
var Play_PreviewVideoEnded = false;

var streamTitle;
var streamGame;
var streamViewers;
var Play_twemojiCache = {};

var Play_updateStreamInfoStartId;
var Play_updateStreamLogoValuesId;
var updateStreamLogoValue;
var updateStreamDivValue;
var Play_updateStreamInfoGetId;
var Play_loadDataId = 0;
var Play_getQualitiesFail = false;
var Play_ExternalUrls = [];

function Play_GetErrorCode(errorCode) {
    return errorCode ? STR_BR + 'Error Code:' + errorCode : '';
}

function Play_lessthanten(time) {
    return time < 10 ? '0' + time : time;
}

function Play_shutdownStream() {
    //Main_Log('Play_shutdownStream ' + Play_isOn);

    if (!Main_IsOn_OSInterface) {
        BrowserTestPlayerEnded(true);
    }

    if (Play_isOn) {
        Play_PreshutdownStream(true);
        Main_values.Play_WasPlaying = 0;
        Play_exitMain();
        Play_data = JSON.parse(JSON.stringify(Play_data_base));
    }
}

function Play_PreshutdownStream(closePlayer) {
    //Main_Log('Play_PreshutdownStream ' + closePlayer);

    if (Main_IsOn_OSInterface) {
        if (closePlayer) {
            //We are closing the player on error or on end
            if (!Play_PreviewId) OSInterface_stopVideo();
            else OSInterface_mClearSmallPlayer();
        }
    }

    if (closePlayer) {
        Play_isOn = false;
        if (Play_MultiEnable) {
            Play_controls[Play_MultiStream].enterKey(false);
        }
    }

    if (!Play_isEndDialogVisible() || closePlayer) {
        if (!Play_PreviewId) UserLiveFeed_Hide();
        else UserLiveFeed_HideAfter();
    }

    Play_ClearPlay(closePlayer);
    Play_ClearPlayer();
    Play_StopStay();
}

function Play_exitMain() {
    //Main_Log('Play_exitMain');

    UserLiveFeed_PreventHide = false;
    Play_screeOn();
    Play_AudioReset(0, true);
    Play_HideBufferDialog();
    Main_showScene1Doc();
    Main_hideScene2Doc();
    Main_ReStartScreens(true);
}

function Play_ClearPlayer() {
    //Main_Log('Play_ClearPlayer');

    Main_clearInterval(Play_ShowPanelStatusId);
    Play_hidePanel();
    Play_HideWarningDialog();

    if (!Play_EndDialogEnter) {
        Play_HideEndDialog();
    }

    if (Play_data.qualities[1] && Play_data.qualityIndex === Play_getQualitiesCount() - 1) {
        if (Play_data.qualities[1].hasOwnProperty('id')) {
            Play_SetPlayQuality(Play_data.qualities[1].id);
        }
    }

    if (PlayVod_qualities[1] && PlayVod_qualityIndex === PlayVod_getQualitiesCount() - 1) {
        if (PlayVod_qualities[1].hasOwnProperty('id')) {
            PlayVod_quality = PlayVod_qualities[1].id;
            PlayVod_qualityPlaying = PlayVod_quality;
        }
    }

    if (PlayClip_qualities[0] && PlayClip_qualityIndex === PlayClip_getQualitiesCount() - 1) {
        if (PlayClip_qualities[0].hasOwnProperty('id')) {
            PlayClip_quality = PlayClip_qualities[0].id;
            PlayClip_qualityPlaying = PlayClip_quality;
        }
    }
}

function Play_ClearPlay(clearChat) {
    //Main_Log('Play_ClearPlay');

    Play_Playing = false;
    Main_removeEventListener('keydown', Play_handleKeyDown);
    if (clearChat) ChatLive_Clear(0);

    Play_IsWarning = false;

    Play_ResetStreamInfo();
}

var Play_showWarningDialogId;
var Play_showWarningMiddleDialogId;
var Play_ShowPanelStatusId;
var Play_BufferSize = 0;
function Play_isPaused() {
    // Paused only exists in VOD/clip playback; live has no pause. ChatLive_Playing
    // is the canonical playing flag, set by Play_PlayPauseChange (PlayEtc.js).
    return !ChatLive_Playing && (PlayVod_isOn || PlayClip_isOn);
}

function Play_handleKeyUpClear() {
    Main_clearTimeout(PlayExtra_KeyEnterID);
    Main_PlayHandleKeyDown();
}

function Play_Exit() {
    Play_CleanHideExit();
    Play_hideChat();
    PlayExtra_ClearExtra();
    Play_shutdownStream();
}

var Play_StoreChatPosValue = {
    height: '',
    marginTop: '',
    top: '',
    left: ''
};

function Play_FastBackForward(position) {
    PlayUtils.fastBackForward(position, Play_showPanel, Play_setHidePanel);
}

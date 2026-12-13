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

//Etc player fun and controls
var Play_MultiChatBeffore;
var Play_isFullScreenOld = null;
var Play_FullScreenSize = 3;
var Play_FullScreenPosition = 1;
var Play_ScreeIsOff = false;

function Play_screeOn() {
    if (!Play_ScreeIsOff) {
        return;
    }

    Play_ScreeIsOff = false;
    Settings_ScreenOn();
}

function Play_SetControlsVisibilityPlayer(PlayVodClip) {
    if (PlayVodClip === 1) {
        if (Play_StayDialogVisible()) Play_SetControlsVisibility('ShowInStay');
        else if (Play_MultiEnable) Play_SetControlsVisibility('ShowInMulti');
        else if (PlayExtra_PicturePicture) Play_SetControlsVisibility('ShowInPP');
        else Play_SetControlsVisibility('ShowInLive');
    } else if (PlayVodClip === 2) {
        Play_SetControlsVisibility('ShowInVod');
        if (PlayVod_ChaptersArray.length) Play_BottomShow(Play_controlsChapters);
        if (Play_HasLive) Play_BottomShow(Play_controlsOpenLive);
    } else if (PlayVodClip === 3) {
        Play_SetControlsVisibility('ShowInClip');
        if (PlayClip_HasVOD) Play_BottomShow(Play_controlsOpenVod);
        if (Play_HasLive) Play_BottomShow(Play_controlsOpenLive);
    }
}

function Play_PreviewUpDown(key, obj, adder) {
    obj.defaultValue += adder;

    if (obj.defaultValue < 0) obj.defaultValue = 0;
    else if (obj.defaultValue > obj.values.length - 1) obj.defaultValue = obj.values.length - 1;

    obj.bottomArrows();

    Settings_value[key].defaultValue = obj.defaultValue;
    Main_setItem(key, obj.defaultValue + 1);
}

function Play_ResetLowlatency() {
    Play_A_Control(Play_LowLatency, Play_controlsLowLatency);
    Main_textContentWithEle(
        Play_controls[Play_controlsLowLatency].doc_title,
        STR_LOWLATENCY_ENABLE_ARRAY[Play_controls[Play_controlsLowLatency].defaultValue]
    );
}

function Play_ResetSpeed() {
    Play_A_Control(Play_CurrentSpeed, Play_controlsSpeed);
    Main_textContentWithEle(
        Play_controls[Play_controlsSpeed].doc_title,
        STR_SPEED + ' - ' + Play_controls[Play_controlsSpeed].values[Play_controls[Play_controlsSpeed].defaultValue] + 'x'
    );
}

function Play_ResetProxy() {
    Play_A_Control(Settings_get_enabled_Proxy(), Play_controlsProxy);
}

function Play_ResetQualityControls() {
    if (Play_MultiEnable) {
        Play_A_Control(0, Play_controlsQualityMulti);
    } else {
        Play_A_Control(2, Play_controlsQualityMini);
    }
}

function Play_A_Control(value, control) {
    //After setting we only reset this if the app is close/re opened
    Play_controls[control].defaultValue = value;
    if (Play_controls[control].bottomArrows) Play_controls[control].bottomArrows();
    Play_controls[control].setLabel();
}

function Play_SetFullScreen(isFull) {
    var changed = Play_isFullScreenOld !== Play_isFullScreen;
    Play_isFullScreenOld = Play_isFullScreen;

    if (isFull) {
        if (changed) {
            Play_ResStoreChatFullScreen();
        }
    } else {
        if (changed) {
            Play_StoreChatFullScreen();
        }

        Play_SetChatSideBySide();
    }

    if (Main_IsOn_OSInterface) {
        if (PlayExtra_PicturePicture) {
            OSInterface_mupdatesizePP(Play_isFullScreen);
        } else {
            OSInterface_mupdatesize(Play_isFullScreen);
        }
    }

    Main_setItem('Play_isFullScreen', Play_isFullScreen);
}

var Play_ChatFullScreenSizes = [
    [
        //video on the rigth
        {
            width: '9.7%',
            left: '0.2%'
        },
        {
            width: '14.7%',
            left: '0.2%'
        },
        {
            width: '19.7%',
            left: '0.2%'
        },
        {
            width: '24.7%',
            left: '0.2%'
        },
        {
            width: '29.7%',
            left: '0.2%'
        },
        {
            width: '34.7%',
            left: '0.2%'
        },
        {
            width: '39.7%',
            left: '0.2%'
        }
    ],
    [
        //video on the left
        {
            width: '9.7%',
            left: '90.1%'
        },
        {
            width: '14.7%',
            left: '85.1%'
        },
        {
            width: '19.7%',
            left: '80.1%'
        },
        {
            width: '24.7%',
            left: '75.1%'
        },
        {
            width: '29.7%',
            left: '70.1%'
        },
        {
            width: '34.7%',
            left: '65.1%'
        },
        {
            width: '39.7%',
            left: '60.1%'
        }
    ]
];

var Play_ChatFullScreenObj = {
    height: '',
    marginTop: '',
    top: '',
    left: '',
    WasEnable: false,
    controlsPos: [],
    controlsPosDefault: 0,
    controlsSizeDefault: 0
};

function Play_partnerIcon(name, partner, live_vod_clip, lang, rerun) {
    var div =
        '<div class="partnericon_div"> ' +
        name +
        STR_SPACE_HTML +
        STR_SPACE_HTML +
        '</div>' +
        '<img class="partnericon_img' +
        (partner ? '' : ' opacity_zero') +
        '" alt="" src="' +
        IMG_PARTNER +
        '">';

    if (!live_vod_clip) {
        var isStay = Play_StayDialogVisible();
        var text = STR_LIVE;

        if (rerun) text = STR_RERUN;
        else if (isStay) text = STR_CH_IS_OFFLINE;

        div +=
            STR_SPACE_HTML +
            STR_SPACE_HTML +
            '<div class="partnericon_text" style="background: #' +
            (rerun || isStay ? 'FFFFFF; color: #000000;' : 'E21212;') +
            '">' +
            STR_SPACE_HTML +
            STR_SPACE_HTML +
            text +
            STR_SPACE_HTML +
            STR_SPACE_HTML +
            '</div>';
    } else if (live_vod_clip === 1) {
        div += STR_SPACE_HTML + STR_SPACE_HTML + '<div class="partnericon_text" style="background: #00a94b">&nbsp;&nbsp;VOD&nbsp;&nbsp;</div>';
    } else {
        div += STR_SPACE_HTML + STR_SPACE_HTML + '<div class="partnericon_text" style="background: #F05700">&nbsp;&nbsp;CLIP&nbsp;&nbsp;</div>';
    }

    return div + '<div class="lang_text">' + STR_SPACE_HTML + STR_SPACE_HTML + lang + '</div>';
}

function Play_IconsResetFocus() {
    Play_IconsRemoveFocus();
    Play_PanelCounter = Play_controlsDefault;
    if (Play_isPanelShowing() && PlayVod_PanelY === 2) Play_IconsAddFocus();
}

function Play_updownquality(adder, PlayVodClip, Play_controls_Pos) {
    var total;

    if (PlayVodClip === 1) {
        //TODO fix this reversed logic
        Play_data.qualityIndex += adder * -1;
        total = Play_getQualitiesCount() - 1;
        Play_data.qualityIndex = Play_updownqualityCheckTotal(Play_data.qualityIndex, total);

        Play_qualityDisplay(Play_getQualitiesCount, Play_data.qualityIndex, Play_SetHtmlQuality, Play_controls[Play_controls_Pos]);
    } else if (PlayVodClip === 2) {
        //TODO fix this reversed logic
        PlayVod_qualityIndex += adder * -1;
        total = PlayVod_getQualitiesCount() - 1;
        PlayVod_qualityIndex = Play_updownqualityCheckTotal(PlayVod_qualityIndex, total);

        Play_qualityDisplay(PlayVod_getQualitiesCount, PlayVod_qualityIndex, PlayVod_SetHtmlQuality, Play_controls[Play_controls_Pos]);
    } else if (PlayVodClip === 3) {
        //TODO fix this reversed logic
        PlayClip_qualityIndex += adder * -1;
        total = PlayClip_getQualitiesCount() - 1;
        PlayClip_qualityIndex = Play_updownqualityCheckTotal(PlayClip_qualityIndex, total);

        Play_qualityDisplay(PlayClip_getQualitiesCount, PlayClip_qualityIndex, PlayClip_SetHtmlQuality, Play_controls[Play_controls_Pos]);
    }
}

function Play_updownqualityCheckTotal(index, total) {
    if (index > total) return total;
    else if (index < 0) return 0;

    return index;
}

var Play_StartStayTryedResult = '';
var Play_StartStayTryId;

function Play_PlayPauseChange(State, PlayVodClip) {
    //called by java
    if (Play_StayDialogVisible()) return;

    if (State) {
        ChatLive_Playing = true;

        if (PlayVodClip === 1) {
            ChatLive_MessagesRunAfterPause();

            //fake chat clock
            if (!Main_IsOn_OSInterface) {
                Chat_StartFakeClockInterval();
            }
        } else if (PlayClip_HasVOD) {
            Chat_Play(Chat_Id[0]);
        }

        if (PlayVodClip === 3 && !Main_IsOn_OSInterface) {
            clip_player.play();
        }

        if (Play_isPanelShowing()) {
            Play_hidePanelFull(PlayVodClip);
        }
    } else {
        if ((PlayVodClip > 1 && !Main_values.Play_ChatForceDisable) || !Main_IsOn_OSInterface) Chat_Pause();

        ChatLive_Playing = false;

        if (PlayVodClip === 3 && !Main_IsOn_OSInterface) {
            clip_player.pause();
        }

        // Paused (VOD/clip only): keep the control panel visible, no autohide.
        if (PlayVodClip === 2) {
            PlayVod_showPanel(false);
        } else if (PlayVodClip === 3) {
            PlayClip_showPanel();
            Play_clearHidePanel();
        }
    }

    Main_innerHTMLWithEle(Play_BottonIcons_Pause, Play_GetPlayPauseIcon(State));
    Play_showWarningMiddleDialog(Play_GetPlayPauseIcon(!State), 500);
}

function Play_GetPlayPauseIcon(not_playing) {
    return (
        '<div id="pause_button_icon_holder"><i id="pause_button_icon" class="pause_button3d ' +
        (not_playing ? 'icon-pause' : 'icon-play-1') +
        '"></i></div>'
    );
}

function Play_CheckPreview() {
    if (Play_isOn && Play_data.data.length > 0 && !Play_isEndDialogVisible() && !Play_StayDialogVisible()) {
        if (OSInterface_getPlaybackState()) {
            //skip update the date if not playing, this can an scenario the live has ended during Java onStop
            Main_Set_history('live', Play_data.data);
        }

        if (Main_IsOn_OSInterface && Play_CheckPreviewLive()) {
            Play_PreviewURL = Play_data.AutoUrl;
            Play_PreviewResponseText = Play_data.playlist;
            Play_PreviewId = Play_data.data[14];
        }
    }
}

function Play_CheckPreviewLive(SkipSidepanelFocus) {
    var restorePreview = false;

    //Side panel
    if (Settings_Obj_default('show_side_player') && Sidepannel_isShowingUserLiveSide()) {
        if (UserLiveFeed_loadingData[UserLiveFeedobj_UserLivePos] || !Sidepannel_ObjNotNull()) return false;

        //if side panel is showing, try to find if current stream is on side panel to keep player open
        if (!SkipSidepanelFocus && Sidepannel_Positions.hasOwnProperty(Play_data.data[14])) {
            Main_RemoveClass(UserLiveFeed_side_ids[0] + Sidepannel_PosFeed, 'side_panel_div_focused');
            Sidepannel_PosFeed = Sidepannel_Positions[Play_data.data[14]];
            Sidepannel_AddFocusLiveFeed(true);
        }

        restorePreview = Main_A_equals_B(
            UserLiveFeed_DataObj[UserLiveFeedobj_UserLivePos][Sidepannel_PosFeed][14].toString(),
            Play_data.data[14].toString()
        );

        //live
    } else if (Settings_Obj_default('show_live_player') && !Sidepannel_isShowingUserLive()) {
        if (Main_values.Main_Go === Main_ChannelContent) {
            restorePreview = ChannelContent_RestoreThumb(Play_data);
        } else if (
            ScreenObj[Main_values.Main_Go] && ScreenObj[Main_values.Main_Go].screenType === 0 &&
            ScreenObj[Main_values.Main_Go].posY > -1 &&
            !Main_ThumbOpenIsNull(
                ScreenObj[Main_values.Main_Go].posY + '_' + ScreenObj[Main_values.Main_Go].posX,
                ScreenObj[Main_values.Main_Go].ids[0]
            )
        ) {
            restorePreview = Main_A_equals_B(
                ScreenObj[Main_values.Main_Go].DataObj[
                    ScreenObj[Main_values.Main_Go].posY + '_' + ScreenObj[Main_values.Main_Go].posX
                ][14].toString(),
                Play_data.data[14].toString()
            );
        }
    }

    //The content may have refreshed so re-check
    if (Play_PreviewVideoEnded) Play_PreviewVideoEnded = restorePreview;

    return restorePreview;
}

var Play_audio_enable_Before = [];
var Play_controls = {};
var Play_controlsSize;

var temp_controls_pos = 0;
var Play_controlsBack = temp_controls_pos++;
var Play_controlsSearch = temp_controls_pos++;
var Play_controlsChanelCont = temp_controls_pos++;
var Play_controlsGameCont = temp_controls_pos++;
var Play_controlsOpenLive = temp_controls_pos++;
var Play_controlsOpenVod = temp_controls_pos++;
var Play_controlsFollow = temp_controls_pos++;
var Play_controlsSpeed = temp_controls_pos++;
var Play_controlsExternal = temp_controls_pos++;
var Play_controlsRewind = temp_controls_pos++;
var Play_controlsQuality = temp_controls_pos++;
var Play_controlsQualityMini = temp_controls_pos++;
var Play_controlsQualityMulti = temp_controls_pos++;
var Play_controlsScreeOff = temp_controls_pos++;
var Play_controlsLowLatency = temp_controls_pos++;
var Play_controlsChapters = temp_controls_pos++;
var Play_MultiStream = temp_controls_pos++;
var Play_controlsAudio = temp_controls_pos++;
var Play_controlsChatSide = temp_controls_pos++;
var Play_controlsChat = temp_controls_pos++;
var Play_controlsChatSettings = temp_controls_pos++;
var Play_controlsChatSend = temp_controls_pos++;

var Play_controlsPlayerStatus = temp_controls_pos++;
var Play_controlsProxy = temp_controls_pos++;
var Play_controlsExportLog = temp_controls_pos++;
var Play_controlsPreview = temp_controls_pos++;

var Play_controlsChatForceDis = temp_controls_pos++;
var Play_controlsChatDisShared = temp_controls_pos++;
var Play_controlsChatDelay = temp_controls_pos++;
var Play_controlsChatPos = temp_controls_pos++;
var Play_controlsChatSize = temp_controls_pos++;
var Play_controlsChatBright = temp_controls_pos++;
var Play_controlsChatFont = temp_controls_pos++;

var Play_controlsAudioAll = temp_controls_pos++;
var Play_controlsAudio_Volume_100 = temp_controls_pos++;
var Play_controlsAudioEna0 = temp_controls_pos++;
var Play_controlsAudioVol0 = temp_controls_pos++;
var Play_controlsAudioEna1 = temp_controls_pos++;
var Play_controlsAudioVol1 = temp_controls_pos++;
var Play_controlsAudioEna2 = temp_controls_pos++;
var Play_controlsAudioVol2 = temp_controls_pos++;
var Play_controlsAudioEna3 = temp_controls_pos++;
var Play_controlsAudioVol3 = temp_controls_pos++;

var Play_controlsPreviewEnable = temp_controls_pos++;
var Play_controlsPreviewSize = temp_controls_pos++;
var Play_controlsPreviewVolume = temp_controls_pos++;
var Play_controlsPreviewMainVolume = temp_controls_pos++;
var Play_controlsContentLang = temp_controls_pos++;
var Play_controlsControls = temp_controls_pos++;

var Play_controlsDefault = Play_controlsChat;
var Play_PanelCounter = Play_controlsDefault;
var Play_PanelCounterBefore = 0;

var Play_AppleEssentialControls = null;

var Play_BottonIcons_Pause;
var Play_BottonIcons_Next;
var Play_BottonIcons_Back;
var Play_BottonIcons_Progress;
var Play_BottonIcons_Next_Img_holder;
var Play_BottonIcons_Back_Img_holder;
var Play_BottonIcons_Next_img;
var Play_BottonIcons_Back_img;
var Play_BottonIcons_End_Next_Img;
var Play_BottonIcons_End_Live_Img;
var Play_BottonIcons_End_Vod_Img;
var Play_BottonIcons_Progress_Steps;
var Play_BottonIcons_Progress_JumpTo;
var Play_BottonIcons_Progress_CurrentTime;
var Play_BottonIcons_Progress_Duration;
var Play_BottonIcons_Progress_PauseHolder;

var Play_StreamStatus;

var Play_BottonIcons_Focus_Class = 'progress_bar_div_focus';

var Play_BottonIcons_Next_name;
var Play_BottonIcons_Next_title;

var Play_BottonIcons_Back_name;
var Play_BottonIcons_Back_title;

var Play_BottonIcons_End_name;
var Play_BottonIcons_End_title;

var Play_Controls_Holder;

var Play_infoLiveTime;
var Play_infoWatchingTime;

var Play_infoPPLiveTime = [];
var Play_infoPPWatchingTime = [];

var Play_infoMultiLiveTime = [];
var Play_infoMultiWatchingTime = [];

var Play_info_quality;
var Play_info_div;
var Play_side_info_div;
var Play_dialog_warning_play_middle;
var Play_dialog_warning_play_middle_text;
var Play_dialog_warning_play;
var Play_dialog_warning_play_text;

var Play_pause_next_div;

var Play_data_base = {
    data: [],
    isHost: false,
    DisplaynameHost: '',
    watching_time: 0,
    qualities: [],
    playlist: null,
    qualityPlaying: 'Auto',
    quality: 'Auto',
    AutoUrl: '',
    resultId: 0
};

var Play_data = JSON.parse(JSON.stringify(Play_data_base));
var PlayExtra_data = JSON.parse(JSON.stringify(Play_data_base));

var Play_data_old = JSON.parse(JSON.stringify(Play_data_base));
var PlayExtra_Save_data = JSON.parse(JSON.stringify(Play_data_base));
var PlayExtra_data_old = JSON.parse(JSON.stringify(Play_data_base));
var Play_MultiArray = [];
Play_MultiArray[0] = JSON.parse(JSON.stringify(Play_data_base));
Play_MultiArray[1] = JSON.parse(JSON.stringify(Play_data_base));
Play_MultiArray[2] = JSON.parse(JSON.stringify(Play_data_base));
Play_MultiArray[3] = JSON.parse(JSON.stringify(Play_data_base));

var Play_volumes = [100, 100, 100, 100];
var Play_audio_enable = [1, 0, 0, 0];

var Play_Status_Visible = 0;

var Play_seek_previews_holder;
var Play_seek_previews;
var Play_seek_previews_img;
var Play_seek_previews_text;

var seek_previews_carousel_0;
var seek_previews_carousel_1;
var seek_previews_carousel_2;
var seek_previews_carousel_3;
var seek_previews_carousel_4;
var seek_previews_carousel_5;
var seek_previews_carousel_images_load = [];
var seek_previews_carousel_images_pos = [];
var seek_previews_carousel_array = [];
var seek_previews_carousel_img = [new Image(), new Image(), new Image(), new Image(), new Image(), new Image(), new Image()];
var seek_previews_carousel_offset = [-3, -2, -1, 0, 1, 2, 3];

function Play_PreStart() {
    Play_SetUserHeader();

    Play_seek_previews_holder = Main_getElementById('seek_previews_holder');

    seek_previews_carousel_0 = Main_getElementById('seek_previews_carousel_0');
    seek_previews_carousel_1 = Main_getElementById('seek_previews_carousel_1');
    seek_previews_carousel_2 = Main_getElementById('seek_previews_carousel_2');
    seek_previews_carousel_3 = Main_getElementById('seek_previews_carousel_3');
    seek_previews_carousel_4 = Main_getElementById('seek_previews_carousel_4');
    seek_previews_carousel_5 = Main_getElementById('seek_previews_carousel_5');
    Play_seek_previews = Main_getElementById('seek_previews');

    seek_previews_carousel_array = [
        seek_previews_carousel_0,
        seek_previews_carousel_1,
        seek_previews_carousel_2,
        Play_seek_previews,
        seek_previews_carousel_3,
        seek_previews_carousel_4,
        seek_previews_carousel_5
    ];

    Play_seek_previews_text = Main_getElementById('seek_previews_text');
    Play_seek_previews_img = new Image();
    Play_chat_container = Main_getElementById('chat_container0');
    Play_chat_dialog = Main_getElementById('play_chat_dialog');
    Play_ProgresBarrElm = Main_getElementById('inner_progress_bar');
    Play_ProgresBarrBufferElm = Main_getElementById('inner_progress_bar_buffer');
    Play_PanneInfoDoclId = Main_getElementById('scene_channel_panel');
    Play_EndDialogElem = Main_getElementById('dialog_end_stream');
    Play_MultiDialogElem = Main_getElementById('dialog_multi');

    Play_ChatPositions = Main_getItemInt('ChatPositionsValue', 0);
    Play_ChatSizeValue = Main_getItemInt('ChatSizeValue', 4);
    Play_ChatEnable = Main_getItemBool('ChatEnable', false);
    Play_isFullScreen = Main_getItemBool('Play_isFullScreen', true);
    Play_ChatBackground = (Main_values.ChatBackground * 0.05).toFixed(2);
    Play_ChatDelayValue = Main_getItemInt('Play_ChatDelayValue', 0);

    Play_PicturePicturePos = Main_getItemInt('Play_PicturePicturePos', 4);
    Play_PicturePictureSize = Main_getItemInt('Play_PicturePictureSize', 2);

    Play_FullScreenSize = Main_getItemInt('Play_FullScreenSize', 3);
    Play_FullScreenPosition = Main_getItemInt('Play_FullScreenPosition', 1);
    Play_Status_Visible = Main_getItemInt('Play_Status_Visible', 0);

    Play_LowLatency = Main_getItemInt('Play_LowLatency', 1);

    if (Main_IsOn_OSInterface) {
        //TODO remove this after some app updates
        if (Play_PicturePictureSize > 4) {
            Play_PicturePictureSize = 0;
            Main_setItem('Play_PicturePictureSize', Play_PicturePictureSize);
        }
        OSInterface_mSetPlayerPosition(Play_PicturePicturePos);
        OSInterface_mSetPlayerSize(Play_PicturePictureSize);
        OSInterface_mSetlatency(Play_LowLatency);
        Settings_PP_Workaround();
        OSInterface_SetFullScreenPosition(Play_FullScreenPosition);
        OSInterface_SetFullScreenSize(Play_FullScreenSize);
        //OSInterface_SetCurrentPositionTimeout(PlayVod_RefreshProgressBarrTimeout / 2);
    }

    Play_SetQuality();

    var i = 25,
        max = 301;
    for (i; i < max; i++) {
        Play_ChatFontObj.push(i);
    }
    if (Main_values.Chat_font_size_new > Play_ChatFontObj.length - 1) Main_values.Chat_font_size_new = Play_ChatFontObj.length - 1;

    Play_MultiSetPanelInfo();

    Play_MakeControls();
    Play_ChatSize(false);

    Play_ChatBackgroundChange(false);
    Play_SetChatFont();
    //set base strings that don't change
}

function Play_SetUserHeader() {
    //Check expires_in
    //curl -H 'Authorization: Bearer 7mbu7j6salqzlwgtp69r48numrc8ey' -X GET https://id.twitch.tv/oauth2/validate

    var clientIdHeader = 'Client-ID';
    var AcceptHeader = 'Accept';
    var TwitchV5Json = 'application/vnd.twitchtv.v5+json';

    Main_Headers = [
        [clientIdHeader, AddCode_clientId],
        [AcceptHeader, TwitchV5Json],
        [Main_Authorization, null]
    ];

    Main_Headers_Backup = [
        [clientIdHeader, AddCode_backup_client_id],
        [AcceptHeader, TwitchV5Json],
        [Main_Authorization, null]
    ];

    HttpGetSetMainHeader();
    if (AddUser_UserHasToken()) {
        HttpGetSetUserHeader();
    }

    Play_base_backup_headers_Array = [[clientIdHeader, Main_Headers_Backup[0][1]]];
    Play_base_kraken_headers_Array = [
        [clientIdHeader, Main_Headers_Backup[0][1]],
        ['Accept', 'application/vnd.twitchtv.v5+json']
    ];

    Play_base_chat_headers_Array = [[clientIdHeader, Chat_token]];

    Main_base_array_header = [
        [clientIdHeader, AddCode_clientId],
        [AcceptHeader, TwitchV5Json]
    ];

    Main_base_string_header = JSON.stringify(Main_base_array_header);
}

function Play_preventVodOnPP() {
    if (UserLiveFeed_FeedPosX >= UserLiveFeedobj_UserVodPos) {
        Play_showWarningMiddleDialog(STR_PP_VOD_ERROR, 1500);

        return false;
    }

    return true;
}

var Play_SetSceneBackgroundUrl = 0;
function Play_SetSceneBackground(url, reset) {
    if (reset) {
        Main_Scene2Doc.style.background = 'none';
        Play_SetSceneBackgroundUrl = null;
        return;
    }

    if (!Play_isFullScreen) {
        url = null;
    }

    if (!Main_A_equals_B(Play_SetSceneBackgroundUrl, url)) {
        Main_Scene2Doc.style.cssText = 'background: ' + (url ? "url('" + url + "') " : 'none ') + 'no-repeat 0 0 / 100% #000000';
    }

    Play_SetSceneBackgroundUrl = url;
}

var Play_controlsEventListener;

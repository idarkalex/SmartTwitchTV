/*
 * SmartTwitchTV - Boot sequence, device/codec detection, strings and clock
 * Split from Main.js (behaviour unchanged, functions stay global).
 */

function Main_Start() {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            Main_StartApp();
        });
    } else {
        // `DOMContentLoaded` already fired
        Main_StartApp();
    }
}

function Main_StartApp() {
    // Use requestAnimationFrame to ensure CSS is applied before reading layout
    requestAnimationFrame(function () {
        Main_CheckdStyleSheet();

        Main_ready(function () {
        try {
            if (Main_A_includes_B(window.location.href, 'asset')) {
                //Same as in smartTwitchTV/release/api.js
                //The app is running from assets need to expose smartTwitchTV
                smartTwitchTV = {
                    mainstart: Main_Start,
                    Play_PannelEndStart: Play_PannelEndStart,
                    Play_PlayerCheck: Play_PlayerCheck,
                    Play_UpdateDuration: Play_UpdateDuration,
                    PlayExtra_End: PlayExtra_End,
                    Play_MultiEnd: Play_MultiEnd,
                    Play_CheckIfIsLiveClean: Play_CheckIfIsLiveClean,
                    UserLiveFeed_CheckIfIsLiveResult: UserLiveFeed_CheckIfIsLiveResult,
                    Sidepannel_CheckIfIsLiveResult: Sidepannel_CheckIfIsLiveResult,
                    Main_CheckStop: Main_CheckStop,
                    Main_CheckResume: Main_CheckResume,
                    Play_getQualities: Play_getQualities,
                    Play_ShowVideoStatus: Play_ShowVideoStatus,
                    Play_ShowVideoQuality: Play_ShowVideoQuality,
                    Play_PlayPauseChange: Play_PlayPauseChange,
                    PlayVod_loadDataResult: PlayVod_loadDataResult,
                    PlayExtra_ResumeResult: PlayExtra_ResumeResult,
                    Play_loadDataResult: Play_loadDataResult,
                    PlayClip_CheckIfIsLiveResult: PlayClip_CheckIfIsLiveResult,
                    PlayVod_CheckIfIsLiveResult: PlayVod_CheckIfIsLiveResult,
                    Play_MultiResult: Play_MultiResult,
                    Screens_LoadPreviewResult: Screens_LoadPreviewResult,
                    ChannelContent_LoadPreviewResult: ChannelContent_LoadPreviewResult,
                    Play_StayCheckLiveResult: Play_StayCheckLiveResult,
                    Play_CheckIfIsLiveResult: Play_CheckIfIsLiveResult,
                    Play_ClipCheckIfIsLiveEnd: Play_ClipCheckIfIsLiveEnd,
                    Main_onNewIntent: Main_onNewIntent,
                    Main_EventChannelRefresh: Main_EventChannelRefresh,
                    ChatLive_SetLatency: ChatLive_SetLatency,
                    Main_CheckBasexmlHttpGet: Main_CheckBasexmlHttpGet,
                    BaseXmlHttpGetFull_Process: BaseXmlHttpGetFull_Process,
                    Main_CheckFullxmlHttpGet: Main_CheckFullxmlHttpGet,
                    PlayHLS_GetTokenResult: PlayHLS_GetTokenResult,
                    PlayHLS_PlayListUrlResult: PlayHLS_PlayListUrlResult,
                    AddCode_AppTokenResult: AddCode_AppTokenResult,
                    Play_UpdateDurationDiv: Play_UpdateDurationDiv,
                    Screens_PlaybackTimeSetVodDuration: Screens_PlaybackTimeSetVodDuration
                };
            }
            Main_Set();

            Main_IsOn_OSInterfaceVersion = OSInterface_getversion();
            Main_isDebug = OSInterface_getdebug();
            Main_IsOn_OSInterface = Main_IsOn_OSInterfaceVersion !== '';

            OSInterface_setAppIds(AddCode_backup_client_id, null, null);
        } catch (e) {
            Main_IsOn_OSInterfaceVersion = version.VersionBase + '.' + version.publishVersionCode;
            Main_IsOn_OSInterface = 0;
            Main_body.style.backgroundColor = '#131318'; //dark theme background
            Main_isDebug = true;
            //Main_Log('Main_isDebug: ' + Main_isDebug);
            //Main_Log('Main_isBrowser: ' + !Main_IsOn_OSInterface);
            //If we add the class on the android app for some reason it prevents input from release the focus

            //When esc is clicked from android app a duple KEYCODE_BACK is send... prevent it
            KEY_RETURN = 27;

            Main_AddClass('scenefeed', 'feed_screen_input');
            Main_HideElement('scene_keys');
        }

        Main_showLoadDialog();

        Main_loadingSafetyTimeoutId = Main_setTimeout(function () {
            if (!Main_started) {
                Main_HideLoadDialog();
                Main_initWindows();
            }
        }, 15000, Main_loadingSafetyTimeoutId);

        Main_initClick();
        calculateFontSize();
        Main_RestoreValues();
        Settings_RestoreAppLang();
        DefaultLang();

        Settings_SetDefaults();

        Main_SetWorker();

        //AddCode_redirect_uri is different from default update
        if (!Main_A_includes_B(window.location.href.split('?code')[0], AddCode_redirect_uri)) {
            AddCode_redirect_uri = window.location.href.split('?code')[0];
        }

        if (Main_A_includes_B(window.location.href, 'code')) processCode(window.location.href);

        Main_Scene1Doc = Main_getElementById('scene1');
        Main_Scene2Doc = Main_getElementById('scene2');
        Main_about_dialog_div = Main_getElementById('dialog_changelog');
        BrowserTestFun();
        Sidepannel_FixDiv = Main_getElementById('side_panel_fix');
        Sidepannel_MovelDiv = Main_getElementById('side_panel_movel');

        AddUser_RestoreUsers();
    });
    });
}

function Main_initClick() {
    if (Main_IsOn_OSInterface) {
        Main_isTV = OSInterface_deviceIsTV();
        //Only show virtual d-pad on none TV devices
        if (Main_isTV) return;
    } else return;

    Main_body.onpointerup = function () {
        OSInterface_initbodyClickSet();
    };
    OSInterface_initbodyClickSet();
}

function Main_initWindows() {
    Main_started = true;
    if (AddUser_UserHasToken()) {
        Main_initWindowsEnd();
    } else {
        AddCode_AppTokenCheck();
    }
}

function Main_initWindowsEnd() {
    //Main_Log('Main_initWindows');

    Users_RemoveCursor = 0;
    Users_RemoveCursorSet();
    Main_CheckDevice();

    Main_SetStringsMain();

    Main_GoBefore = Main_values.Main_Go;

    Chat_Preinit();
    Play_PreStart();
    UserLiveFeed_Prepare();

    Screens_InitScreens();

    if (AddUser_UserHasToken()) {
        Main_CheckResumeFeedId = Main_setTimeout(Main_updateUserFeed, 10000, Main_CheckResumeFeedId);
    }

    Main_SetUpdateclock();
    Main_StartHistoryworkerId = Main_setInterval(Main_StartHistoryworker, 1000 * 60 * 3, Main_StartHistoryworkerId); //Check it 3 min
    Main_SetHistoryworker();
    Main_CheckResumeVodsId = Main_setTimeout(Main_StartHistoryworker, 20000, Main_CheckResumeVodsId);
    Main_checkWebVersionId = Main_setInterval(Main_CheckUpdate, 1000 * 60 * 30, Main_checkWebVersionId); //Check it 60 min

    Main_setTimeout(Main_RunVODWorker, 50000);
    Main_setInterval(Main_RunVODWorker, 1000 * 60 * 360); //Check it 6 hours

    Main_setTimeout(Main_RunClipWorker, 80000);
    Main_setInterval(Main_RunClipWorker, 1000 * 60 * 370); //Check it 6 hours

    Main_setTimeout(AddUser_UpdateUserAllUsers, 30000);

    Main_setTimeout(Screens_BlockUpdateAllIds, 60000);

    Main_SetStringsSecondary();
    Main_checkVersion();
}

function Main_CheckDevice() {
    if (Main_IsOn_OSInterface) {
        var device;

        if (!Main_values.DeviceCheck2) {
            Main_values.DeviceCheck2 = true;
            Main_values.MiboxRevertCheck = true;

            device = OSInterface_getDevice();
            var Manufacturer = OSInterface_getManufacturer();

            device = device ? device.toLowerCase() : '';
            Manufacturer = Manufacturer ? Manufacturer.toLowerCase() : '';

            if (Main_A_includes_B(device, 'shield android tv') || Main_A_includes_B(Manufacturer, 'nvidia')) {
                //Some devices are very slow and are affected by some app default setting Nvidia shield is not

                //bitrate to max possible
                Settings_value.bitrate_min.defaultValue = 0;
                Main_setItem('bitrate_min', 1);

                Settings_value.res_min.defaultValue = 0;
                Main_setItem('res_min', 1);
                OSInterface_SetSmallPlayerBitrate(0, 0);

                //enable small player over feed on multi
                Settings_value.disable_feed_player_multi.defaultValue = 0;
                Main_setItem('disable_feed_player_multi', 1);

                //Enable app animations
                Settings_ForceEnableAnimations();
            }
        } else if (!Main_values.MiboxRevertCheck) {
            Main_values.MiboxRevertCheck = true;
            device = OSInterface_getDevice();
            device = device ? device.toLowerCase() : '';

            if (Main_A_includes_B(device, 'mibox4')) {
                //revert enable workaround by default

                Settings_value.block_qualities_9.defaultValue = 0;
                Main_setItem('block_qualities_9', 1);

                Settings_QualitiesCheck();
            }
        }

        if (!Main_values.Codec_is_Check_1) {
            try {
                //keep inside a try to avoid any device issues crashing the app
                Main_SetBlockedFirstRun();
            } catch (e) {}
        }
    } else {
        if (Main_values.Never_run_new) Settings_ForceEnableAnimations();

        //Main_TestSetBlockedFirstRun();
    }
}

function Main_SetBlockedFirstRun() {
    //Disable googles OMX.google.h264.decoder and c2.android.avc.decoder if another codec is available

    var codecs = Main_SetBlockedGetCodecs();

    if (codecs && codecs.length > 1) {
        var codecsToBlock = Main_SetBlockedGetToBlock(codecs);
        //only save if we received codecs
        Main_values.Codec_is_Check_1 = codecsToBlock.length && codecsToBlock[0];

        if (codecsToBlock.length) {
            var i = 0,
                len = codecsToBlock.length;

            for (i; i < len; i++) {
                if (codecsToBlock[i]) {
                    Main_setItem(codecsToBlock[i], 1);
                }
            }

            Main_setItem('Settings_DisableCodecs', JSON.stringify(codecsToBlock));

            OSInterface_setBlackListMediaCodec(codecsToBlock.join());
        }
    }
}

function Main_SetBlockedGetCodecs() {
    var codecs = null;
    try {
        if (Main_IsOn_OSInterface) {
            codecs = JSON.parse(OSInterface_getcodecCapabilities('avc'));
            codecs.push.apply(codecs, JSON.parse(OSInterface_getcodecCapabilities('hevc')));
            codecs.push.apply(codecs, JSON.parse(OSInterface_getcodecCapabilities('av01')));
        } else {
            codecs = JSON.parse(
                '[{"instances":32,"maxbitrate":"120 Mbps","maxlevel":"5.2","maxresolution":"3840x2176","name":"OMX.Nvidia.h264.decode","resolutions":"160p : 960 fps | 360p : 960 fps | 480p : 960 fps | 720p : 555 fps | 1080p : 245 fps | 1440p : 138 fps | 2160p : 61 fps","type":"video/avc"},{"instances":32,"maxbitrate":"48 Mbps","maxlevel":"5.2","maxresolution":"4080x4080","name":"OMX.google.h264.decoder","resolutions":"160p : 960 fps | 360p : 960 fps | 480p : 960 fps | 720p : 546 fps | 1080p : 240 fps | 1440p : 136 fps | 2160p : 60 fps","type":"video/avc"},{"instances":-1,"maxbitrate":"48 Mbps","maxlevel":"5.2","maxresolution":"4080x4080","name":"OMX.chico.h264.decoder","resolutions":"160p : 960 fps | 360p : 960 fps | 480p : 960 fps | 720p : 546 fps | 1080p : 240 fps | 1440p : 136 fps | 2160p : 60 fps","type":"video/avc"},{"instances":32,"maxbitrate":"120 Mbps","maxlevel":"High 5.2","maxresolution":"4096x4096","name":"c2.goldfish.hevc.decoder","resolutions":"160p : 480 fps | 360p : 480 fps | 480p : 480 fps | 720p : 480 fps | 900p : 364 fps | 1080p : 254 fps | 1440p : 144 fps | 2160p : 64 fps","type":"video/hevc"},{"instances":32,"maxbitrate":"10 Mbps","maxlevel":"High 5.2","maxresolution":"4096x4096","name":"c2.android.hevc.decoder","resolutions":"160p : 960 fps | 360p : 741 fps | 480p : 417 fps | 720p : 139 fps | 900p : 88 fps | 1080p : 62 fps | 1440p : 35 fps | 2160p : 15 fps","type":"video/hevc"},{"instances":32,"maxbitrate":"10 Mbps","maxlevel":"High 5.2","maxresolution":"4096x4096","name":"OMX.google.hevc.decoder","resolutions":"160p : 960 fps | 360p : 741 fps | 480p : 417 fps | 720p : 139 fps | 900p : 88 fps | 1080p : 62 fps | 1440p : 35 fps | 2160p : 15 fps","type":"video/hevc"},{"instances":32,"maxbitrate":"40 Mbps","maxlevel":"32768","maxresolution":"2048x2048","name":"c2.android.av1.decoder","resolutions":"160p : 960 fps | 360p : 356 fps | 480p : 205 fps | 720p : 68 fps | 900p : 43 fps | 1080p : 30 fps","type":"video/av01"},{"instances":32,"maxbitrate":"40 Mbps","maxlevel":"32768","maxresolution":"2048x2048","name":"c2.google.av1.decoder","resolutions":"160p : 960 fps | 360p : 356 fps | 480p : 205 fps | 720p : 68 fps | 900p : 43 fps | 1080p : 30 fps","type":"video/av01"},{"instances":32,"maxbitrate":"40 Mbps","maxlevel":"32768","maxresolution":"2048x2048","name":"c2.test.av1.decoder","resolutions":"160p : 960 fps | 360p : 356 fps | 480p : 205 fps | 720p : 68 fps | 900p : 43 fps | 1080p : 30 fps","type":"video/av01"},{"instances":32,"maxbitrate":"40 Mbps","maxlevel":"32768","maxresolution":"2048x2048","name":"c.test2.av1.decoder","resolutions":"160p : 960 fps | 360p : 356 fps | 480p : 205 fps | 720p : 68 fps | 900p : 43 fps | 1080p : 30 fps","type":"video/av01"}]'
            );
        }
    } catch (e) {}

    return codecs;
}

function Main_SetBlockedGetToBlock(codecs) {
    //creates a map of to block codecs and normal
    var codecsMap = {
            ToBlock: {},
            Normal: {
                av1: [],
                avc: [],
                hevc: []
            }
        },
        codecsToBlock = [],
        codec;

    var i = 0,
        len = codecs.length,
        type;

    for (i; i < len; i++) {
        codec = codecs[i].nameType ? codecs[i].nameType.toLowerCase() : '';

        type = codecs[i].type;
        codecs[i].type = Main_CodecGetType(type);

        if (
            (codecs[i].supportsIsHw && (codecs[i].isSoftwareOnly || !codecs[i].isHardwareAccelerated)) ||
            (!codecs[i].supportsIsHw && (Main_A_includes_B(codec, 'google') || Main_A_includes_B(codec, 'c2.android')))
        ) {
            codecsMap.ToBlock[codecs[i].nameType] = codecs[i];
        } else if (codecsMap.Normal[codecs[i].type]) {
            codecsMap.Normal[codecs[i].type].push(codecs[i]);
        }
    }

    var ToBlockKeys = Object.keys(codecsMap.ToBlock);

    i = 0;
    len = ToBlockKeys.length;

    //only block if normals codecs are available for the type
    for (i; i < len; i++) {
        codec = codecsMap.ToBlock[ToBlockKeys[i]];

        if (codecsMap.Normal[codec.type].length && codec.nameType) {
            codecsToBlock.push(codec.nameType);
        }
    }

    return codecsToBlock;
}

function Main_CodecGetType(type) {
    if (Main_A_includes_B(type, 'avc')) return 'avc';
    else if (Main_A_includes_B(type, 'hevc')) return 'hevc';
    else if (Main_A_includes_B(type, 'av01')) return 'av1';

    return null;
}

function Main_SetStringsMain() {
    //set top bar labels
    Main_IconLoad('label_refresh', 'icon-refresh', STR_REFRESH + ':' + STR_GUIDE);

    Main_IconLoad('label_thumb', 'icon-options', STR_THUMB_OPTIONS_TOP);

    if (Main_IsOn_OSInterface) UserLiveFeed_SetFeedPicText();
    else UserLiveFeed_Unset();

    Sidepannel_SetDefaultLabels();

    Main_textContent('dialog_end_next_text_-1', STR_PLAY_NEXT);
    Main_textContent('dialog_end_replay_text_0', STR_REPLAY);
    Main_textContent('dialog_end_vod_text_2', STR_OPEN_BROADCAST);
    Main_textContent('dialog_end_channel_text_3', STR_CHANNEL_CONT);
    Main_textContent('dialog_end_game_text_4', STR_GAME_CONT);

    Main_Periods = [STR_CLIP_DAY, STR_CLIP_WEEK, STR_CLIP_MONTH, STR_CLIP_ALL];

    Settings_SetSettings();
    Main_Changelog();
}

function Main_SetStringsSecondary() {
    Main_textContent('play_dialog_exit_text', STR_EXIT_AGAIN);

    Main_textContent('side_panel_back_main_menu', STR_SIDE_PANEL_BACK_MAIN_MENU);

    Main_textContent('password_view', STR_VIEW);
    Main_textContent('password_save', STR_CONFIRM);
    Main_textContent('password_help', STR_MATURE_HELP_SET_PASS);

    Main_textContent('chanel_button', STR_CHANNELS);
    Main_textContent('game_button', STR_GAMES);
    Main_textContent('live_button', STR_LIVE);
    Main_textContent('vod_button', STR_VIDEOS);
    Main_textContent('exit_app_cancel', STR_CANCEL);
    Main_textContent('exit_app_close', STR_CLOSE);
    Main_textContent('yes_no_dialog_button_no', STR_CANCEL);
    Main_textContent('yes_no_dialog_button_yes', STR_YES);
    Main_textContent('exit_app_minimize', STR_MINIMIZE);
    Main_textContent('main_dialog_exit_text', STR_EXIT_MESSAGE);

    Main_innerHTML('dialog_controls_text', STR_CONTROLS_MAIN_0);
    Main_innerHTML('dialog_controls_player_text', STR_CONTROLS_PLAYER_0);
    Main_textContent('side_panel_warn_text', STR_NO + STR_LIVE_CHANNELS);
    Main_textContent('side_panel_movel_top_text', STR_LIVE_FEED);

    Main_textContent('dialog_period_text', STR_SWITCH_CLIP);
    Main_innerHTML('dialog_period_1', Main_Periods[0]);
    Main_innerHTML('dialog_period_2', Main_Periods[1]);
    Main_innerHTML('dialog_period_3', Main_Periods[2]);
    Main_innerHTML('dialog_period_4', Main_Periods[3]);

    Main_innerHTML('main_dialog_user_first', STR_USER_MAKE_ONE);
    Main_innerHTML('main_dialog_user_remove', STR_USER_REMOVE);

    Main_innerHTML('dialog_OffSet_text', STR_SWITCH_POS + STR_BR);
    Main_textContent('dialog_OffSet_text_summary', STR_SWITCH_POS_SUMMARY);

    Main_innerHTML('dialog_vod_start_text', STR_FROM_START);

    Main_innerHTML(
        'channel_content_titley_0',
        '<i class="icon-movie-play stream_channel_follow_icon"></i>' + STR_SPACE_HTML + STR_SPACE_HTML + STR_VIDEOS
    );
    Main_innerHTML('channel_content_titley_1', '<i class="icon-movie stream_channel_follow_icon"></i>' + STR_SPACE_HTML + STR_SPACE_HTML + STR_CLIPS);
    Main_innerHTML(
        'channel_content_titley_2',
        '<i class="icon-heart-o" style="color: #FFFFFF; font-size: 100%; "></i>' + STR_SPACE_HTML + STR_SPACE_HTML + STR_FOLLOW
    );

    Main_textContent('dialog_hist_setting_name_0', STR_SORTING);
    Main_textContent('dialog_hist_setting_name_2', STR_DELETE_HISTORY);
    Main_textContent('dialog_hist_setting_name_3', STR_DELETE_UNREACHABLE);
    Main_textContent('dialog_hist_setting_summary_3', STR_DELETE_UNREACHABLE_SUMMARY);
    Main_textContent('dialog_hist_val_2', STR_PRESS_ENTER_D);

    Main_textContent('dialog_opt_text', STR_THUMB_OPTIONS);

    Main_textContent('dialog_thumb_opt_setting_name_-1', STR_DELETE_FROM_HISTORY);
    Main_textContent('dialog_thumb_opt_val_-1', STR_PRESS_ENTER_D);

    Main_textContent('dialog_thumb_opt_setting_name_0', STR_OPEN_CHANNEL);
    Main_textContent('dialog_thumb_opt_setting_name_1', STR_OPEN_GAME);
    Main_textContent('dialog_thumb_opt_setting_name_3', STR_BLOCK_CHANNEL);
    Main_textContent('dialog_thumb_opt_setting_name_4', STR_BLOCK_GAME);
    Main_textContent('dialog_thumb_opt_setting_name_5', STR_BLOCK_OVERWRITE);

    Main_textContent('dialog_thumb_opt_setting_name_6', STR_HISTORY_LIVE_DIS);
    Main_textContent('dialog_thumb_opt_setting_name_7', STR_CONTENT_LANG);
    Main_textContent('dialog_thumb_opt_setting_name_8', STR_GO_TO);

    Main_innerHTML('dialog_multi_help_text', STR_CONTROLS_MULTI);

    Main_textContent('chat_send_button0', STR_OPTIONS);
    Main_textContent('chat_send_button1', STR_CHAT_DELL_ALL);
    Main_textContent('chat_send_button2', STR_CHAT_UNICODE_EMOJI);
    Main_textContent('chat_send_button3', STR_CHAT_BTTV_GLOBAL);
    Main_textContent('chat_send_button4', STR_CHAT_FFZ_GLOBAL);
    Main_textContent('chat_send_button5', STR_CHAT_SEVENTV_GLOBAL);
    Main_textContent('chat_send_button6', STR_CHAT_SEND);
    Main_textContent('chat_send_button7', STR_CHAT_AT_STREAM);
    Main_textContent('chat_send_button8', STR_CHAT_TW_EMOTES);
    Main_textContent('chat_send_button9', STR_CHAT_BTTV_STREAM);
    Main_textContent('chat_send_button10', STR_CHAT_FFZ_STREAM);
    Main_textContent('chat_send_button11', STR_CHAT_SEVENTV_STREAM);
    Main_textContent('chat_result', STR_CHAT_RESULT);
    ChatLiveControls_OptionsUpdate_defautls();

    Main_textContent('update_dialog_changebutton', STR_FULL_CHANGELOG);
    Main_textContent('update_dialog_exit', STR_CLOSE_THIS2);

    Main_innerHTML('feed_end_1', STR_FEATURED);
    Main_innerHTML('feed_end_3', STR_LIVE);
    Main_innerHTML('feed_end_4', STR_USER + STR_SPACE_HTML + STR_LIVE);
    Main_innerHTML('feed_end_5', STR_LIVE + STR_SPACE_HTML + STR_HISTORY);
    Main_innerHTML('feed_end_7', STR_USER + STR_SPACE_HTML + 'VOD');
    Main_innerHTML('feed_end_8', 'VOD ' + STR_HISTORY);
    Main_innerHTML('icon_feed_back', STR_SPACE_HTML);
}

function Main_IconLoad(lable, icon, string, color) {
    Main_innerHTML(
        lable,
        '<div id="' +
            lable +
            '_icondiv" style="vertical-align: middle; display: inline-block; transform: translateY(15%);"><i id="' +
            lable +
            '_icon" class="' +
            icon +
            '" style="color: ' +
            (color ? color : '#FFFFFF') +
            ';"></i></div><div  id="' +
            lable +
            '_icontext" style="vertical-align: middle; display: inline-block; transform: translateY(10%);">' +
            STR_SPACE_HTML +
            string +
            '</div>'
    );
}

// stylesheet[i].cssRules or stylesheet[i].rules is blocked in chrome
// So in order to check if a css class is loaded one can check it's font-family
// The simple test here it to remove the <link rel="stylesheet" href="https://werevere"> from index and see if the bellow funtion loads the css for you and vice versa
function Main_CheckdStyleSheet() {
    var span = document.createElement('span');

    span.className = 'fa';
    span.style.display = 'none';
    Main_body.insertBefore(span, Main_body.firstChild);

    Main_ready(function () {
        if (window.getComputedStyle(span, null).getPropertyValue('font-family') !== 'icons') {
            Main_Log('Main_CheckdStyleSheet reloading');
            Main_LoadStylesheet('https://idarkalex.github.io/SmartTwitchTV/githubio/css/icons.min.css');
        } else Main_Log('Main_CheckdStyleSheet loaded OK');

        Main_body.removeChild(span);
    });
}

function Main_LoadStylesheet(path) {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = path;

    document.getElementsByTagName('head')[0].appendChild(link);
}

//adapted from https://code.jquery.com/jquery-3.3.1.js
function Main_ready(func) {
    if (document.readyState === 'complete' || (document.readyState !== 'loading' && !document.documentElement.doScroll)) {
        // Handle it asynchronously to allow scripts the opportunity to delay ready
        Main_setTimeout(func);
    } else document.addEventListener('DOMContentLoaded', func);
}

function Main_SetUpdateclock() {
    Main_updateClock();
    Main_clearInterval(Main_updateClockId);

    //sync with device clock
    var seconds = 61 - new Date().getSeconds();
    Main_SetUpdateclockId = Main_setTimeout(
        function () {
            Main_updateClock();
            Main_updateClockId = Main_setInterval(Main_updateClock, 60000, Main_updateClockId);
        },
        seconds * 1000,
        Main_SetUpdateclockId
    );
}

function Main_updateClock() {
    var clock = Main_getclock();
    Main_textContent('stream_clock', clock);
    Main_textContent('label_clock', clock);

    Main_randomImg = '?' + parseInt(Math.random() * 100000);

    Screens_SetLastRefresh(Main_values.Main_Go);
    UserLiveFeedobj_SetLastRefresh(UserLiveFeed_FeedPosX);
    Sidepannel_SetLastRefresh();
}

function Main_getclock() {
    Main_date_Ms = new Date().getTime();

    var timems = Main_date_Ms + Main_ClockOffset,
        date = new Date(timems);

    Main_clock_H_M = Main_getHours(date);

    return Main_clock_H_M;
}

function Main_getHours(date) {
    var hours = date.getHours(),
        minutes = date.getMinutes(),
        ampm = '',
        settings_AM_PM = Settings_value.clock_style.defaultValue,
        settings_show_AM_PM = Settings_value.clock_style.defaultValue === 1;

    if (settings_AM_PM) {
        if (settings_show_AM_PM) {
            ampm += ' ' + (hours >= 12 ? 'PM' : 'AM');
        }

        hours = hours % 12 || 12;
    }

    return Play_lessthanten(hours) + ':' + Play_lessthanten(minutes) + ampm;
}

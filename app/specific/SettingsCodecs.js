/*
 * SmartTwitchTV - Codec selection, bitrate and qualities
 * Split from Settings.js (behaviour unchanged, functions stay global).
 */

function Settings_SetResBitRate(whocall) {
    if (Main_IsOn_OSInterface) {
        if (!whocall) {
            Settings_SetResBitRateMain();
            Settings_SetResBitRateMin();
        } else if (whocall === 1) Settings_SetResBitRateMain();
        else if (whocall === 2) Settings_SetResBitRateMin();
    }
}

function Settings_SetResBitRateMain() {
    var resolution = 0,
        bitrate = 0;

    if (Settings_Obj_default('bitrate_main') > 0) bitrate = parseInt(Settings_Obj_values('bitrate_main').split(' ')[0] * 1000000);

    if (Settings_Obj_default('res_max') > 0) resolution = parseInt(Settings_Obj_values('res_max').split('p')[0]);

    OSInterface_SetMainPlayerBitrate(bitrate, resolution);
}

function Settings_SetResBitRateMin() {
    var resolution = 0,
        bitrate = 0;

    if (Settings_Obj_default('bitrate_min') > 0) bitrate = parseInt(Settings_Obj_values('bitrate_min').split(' ')[0] * 1000000);

    if (Settings_Obj_default('res_min') > 0) resolution = parseInt(Settings_Obj_values('res_min').split('p')[0]);

    OSInterface_SetSmallPlayerBitrate(bitrate, resolution);
}

function Settings_SetSpeed_adjust() {
    OSInterface_setSpeedAdjustment(Settings_Obj_default('speed_adjust'));
}

function Settings_ExtraCodecs(showWarning) {
    var ExtraCodecsValuesArray = [],
        av1Enabled = Settings_Obj_default('av1_codec'),
        hevcEnabled = Settings_Obj_default('hevc_codec');

    if (av1Enabled) {
        ExtraCodecsValuesArray.push('av1');

        if (!Settings_AV1Supported && showWarning) {
            Main_showWarningDialog(STR_PLAYER_CODEC_NOT_SUPPORTED, 3000);
        }
    }

    if (hevcEnabled) {
        ExtraCodecsValuesArray.push('h265');

        if (!Settings_HEVCSupported && showWarning) {
            Main_showWarningDialog(STR_PLAYER_CODEC_NOT_SUPPORTED, 3000);
        }
    }

    ExtraCodecsValuesArray.push('h264');

    play_ExtraCodecsValues = ExtraCodecsValuesArray.join(',');
}

function Settings_CodecsShow(click) {
    Main_removeEventListener('keydown', Settings_handleKeyDown);

    if (!Settings_CodecsDialogSet) {
        Settings_SetCodecsValue();

        if (Settings_CodecsValue.length) {
            var dialogContent = '',
                DivContent,
                spacer = ' | ';

            dialogContent +=
                STR_DIV_TITLE +
                STR_BLOCKED_CODEC +
                '</div>' +
                STR_BR +
                STR_CODEC_DIALOG_SUMMARY_1 +
                STR_BR +
                STR_BR +
                STR_CODEC_DIALOG_SUMMARY_2 +
                STR_BR +
                STR_BR +
                STR_CODEC_DIALOG_SUMMARY_3 +
                STR_BR +
                STR_BR;

            var i = 0,
                len = Settings_CodecsValue.length;

            dialogContent +=
                '<div id="settings_codec_container" class="settings_codec_container"><div id="settings_codec_container_scroll" class="side_panel_holder_ani">';
            for (i; i < len; i++) {
                Settings_value[Settings_CodecsValue[i].nameType] = {
                    values: [STR_ENABLED, STR_DISABLED],
                    defaultValue: Main_getItemInt(Settings_CodecsValue[i].nameType, 0)
                };

                DivContent = '';
                DivContent += STR_MAX_RES + Settings_CodecsValue[i].maxresolution + spacer;
                DivContent += STR_MAX_BIT + Settings_CodecsValue[i].maxbitrate + spacer;
                DivContent += STR_MAX_LEVEL + Settings_CodecsValue[i].maxlevel + spacer;
                DivContent += STR_MAX_INSTANCES + (Settings_CodecsValue[i].instances > -1 ? Settings_CodecsValue[i].instances : STR_UNKNOWN) + STR_BR;
                DivContent += Settings_CodecsValue[i].resolutions;

                dialogContent += Settings_DivOptionWithSummary(
                    Settings_CodecsValue[i].nameType,
                    Settings_CodecsValue[i].name +
                        Settings_decoderType(Settings_CodecsValue[i].type) +
                        Settings_decoderGetIsSW(Settings_CodecsValue[i]),
                    DivContent + STR_BR + STR_BR,
                    73
                );
            }
            dialogContent += '</div></div>';

            Main_innerHTML('dialog_codecs_text', dialogContent + STR_DIV_TITLE + (click ? STR_CLOSE_THIS_BROWSER : STR_CLOSE_THIS) + '</div>');

            Settings_CodecsDialogSet = true;
        }
    }

    if (Settings_CodecsValue.length) {
        Settings_CodecsPos = 0;
        Main_AddClass(Settings_CodecsValue[Settings_CodecsPos].nameType, 'settings_value_focus');
        Main_AddClass(Settings_CodecsValue[Settings_CodecsPos].nameType + '_div', 'settings_div_focus');
        Settings_SetarrowsKey(Settings_CodecsValue[Settings_CodecsPos].nameType);
    }

    Main_ShowElement('dialog_codecs');
    Main_addEventListener('keydown', Settings_handleKeyDownCodecs);
}

function Settings_decoderGetIsSW(codec) {
    if (codec.supportsIsHw) {
        return codec.isSoftwareOnly || !codec.isHardwareAccelerated ? ' - ' + STR_SW_CODEC : ' - ' + STR_HW_CODEC;
    }

    return '';
}

function Settings_decoderType(codec) {
    if (Main_A_includes_B(codec, 'avc')) return ' - AVC H.264';
    else if (Main_A_includes_B(codec, 'hevc')) return ' - HEVC H.265';
    else if (Main_A_includes_B(codec, 'av01')) return ' - AV1';

    return '';
}

function Settings_handleKeyDownCodecsLeft() {
    var key = Settings_CodecsValue[Settings_CodecsPos].nameType;

    if (Settings_Obj_default(key) > 0) {
        Settings_CodecsRightLeft(-1);
    }
}

function Settings_handleKeyDownCodecsRight() {
    var key = Settings_CodecsValue[Settings_CodecsPos].nameType;

    if (Settings_Obj_default(key) < Settings_Obj_length(key)) {
        Settings_CodecsRightLeft(1);
    }
}

function Settings_handleKeyDownCodecs(event) {
    //console.log('event.keyCode ' + event.keyCode);

    switch (event.keyCode) {
        case KEY_ENTER:
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            Settings_handleKeyDownReturn();
            break;
        case KEY_LEFT:
            Settings_handleKeyDownCodecsLeft();
            break;
        case KEY_RIGHT:
            Settings_handleKeyDownCodecsRight();
            break;
        case KEY_UP:
            if (Settings_CodecsPos > 0) {
                Settings_CodecsUpDown(-1);

                Settings_ScrollCodecs(Settings_CodecsPos);
            }
            break;
        case KEY_DOWN:
            if (Settings_CodecsPos < Settings_CodecsValue.length - 1) {
                Settings_CodecsUpDown(1);

                Settings_ScrollCodecs(Settings_CodecsPos);
            }
            break;
        default:
            break;
    }
}

function Settings_ScrollCodecs(pos) {
    var center = 3,
        doc = Main_getElementById('settings_codec_container_scroll'),
        value = 0,
        offset = 0;

    if (pos > center) {
        value = Main_getElementById(Settings_CodecsValue[pos - center - offset].nameType).offsetTop;
    }

    doc.style.transform = 'translateY(-' + value / BodyfontSize + 'em)';
}

function Settings_Codecs_isVisible() {
    return Main_isElementShowing('dialog_codecs');
}

function Settings_CodecsUpDown(offset) {
    Settings_RemoveInputFocusKey(Settings_CodecsValue[Settings_CodecsPos].nameType);
    Settings_CodecsPos += offset;
    Settings_CodecsUpDownAfter(Settings_CodecsValue[Settings_CodecsPos].nameType);
}

function Settings_CodecsUpDownAfter(key) {
    Main_AddClass(key, 'settings_value_focus');
    Main_AddClass(key + '_div', 'settings_div_focus');
    Settings_SetarrowsKey(key);
}

function Settings_CodecsRightLeft(offset) {
    if (Settings_CodecsValue.length === 1) {
        Main_showWarningDialog(STR_CODEC_DIALOG_SUMMARY_3, 2000);
        return;
    }

    var key = Settings_CodecsValue[Settings_CodecsPos].nameType,
        type = Settings_CodecsValue[Settings_CodecsPos].type,
        index;

    Settings_value[key].defaultValue += offset;

    if (Settings_value[key].defaultValue) {
        Settings_DisableCodecs.push(key);

        //Make sure at least one is enable
        var oneEnable = false,
            i = 0,
            len = Settings_CodecsValue.length;

        for (i; i < len; i++) {
            if (type === Settings_CodecsValue[i].type && !Settings_value[Settings_CodecsValue[i].nameType].defaultValue) {
                oneEnable = true;
                break;
            }
        }

        if (!oneEnable) {
            Main_showWarningDialog(STR_CODEC_DIALOG_SUMMARY_3, 2000);

            key = Settings_CodecsValue[Settings_CodecsPos].nameType;
            Settings_value[key].defaultValue += -1;
            index = Settings_DisableCodecs.indexOf(Settings_CodecsValue[Settings_CodecsPos].nameType);

            if (index > -1) {
                Settings_DisableCodecs.splice(index, 1);
            }
        }
    } else {
        index = Settings_DisableCodecs.indexOf(key);

        if (index > -1) {
            Settings_DisableCodecs.splice(index, 1);
        }
    }

    Main_setItem(key, Settings_Obj_default(key));
    Main_textContent(key, Settings_Obj_values(key));
    Settings_SetarrowsKey(key);

    Main_setItem('Settings_DisableCodecs', JSON.stringify(Settings_DisableCodecs));
    Settings_CodecsSet();
}

function Settings_CodecsSet() {
    if (Main_IsOn_OSInterface) {
        OSInterface_setBlackListMediaCodec(Settings_DisableCodecs.join());
    }

    Settings_SetMaxInstances();
    Settings_AutoTunePP();
}

function Settings_SetMaxInstances() {
    if (!Settings_CodecsValue.length) {
        Settings_SetCodecsValue();
    }

    Play_MaxInstances = 0;

    var i = 0,
        len = Settings_CodecsValue.length;
    for (i; i < len; i++) {
        if (
            !Settings_DisableCodecs.includes(Settings_CodecsValue[i].nameType) &&
            !Main_A_includes_B(Settings_CodecsValue[i].nameType ? Settings_CodecsValue[i].nameType.toLowerCase() : '', 'google')
        ) {
            Play_MaxInstances = Settings_CodecsValue[i].instances > -1 ? Settings_CodecsValue[i].instances : 10;

            break;
        }
    }

    if (!Play_MaxInstances && len) {
        Play_MaxInstances = Settings_CodecsValue[0].instances > -1 ? Settings_CodecsValue[0].instances : 10;
    }
}

function Settings_AutoTunePP() {
    if (!Main_IsOn_OSInterface) return;

    // Don't override manual user settings
    if (Settings_Obj_default('bitrate_min') > 0 || Settings_Obj_default('res_min') > 0) return;

    var device = (Android.getDevice() || '').toLowerCase();
    var isWeakDevice = Play_MaxInstances <= 2;

    if (!isWeakDevice) {
        isWeakDevice = device.indexOf('mibox') !== -1 ||
                       device.indexOf('tv 4s') !== -1 ||
                       device.indexOf('amlogic') !== -1 ||
                       device.indexOf('s905') !== -1;
    }

    if (isWeakDevice) {
        OSInterface_SetSmallPlayerBitrate(4000000, 720);

        if (Play_PicturePictureSize < 2) {
            Play_PicturePictureSize = 2;
            Main_setItem('Play_PicturePictureSize', Play_PicturePictureSize);
            OSInterface_mSetPlayerSize(Play_PicturePictureSize);
        }

        if (Android.setPPAnimate) Android.setPPAnimate(false);

        Main_Log('AutoTunePP: weak device (' + device + ', instances=' + Play_MaxInstances + ') -> 4Mbps/720p/small PP');
    }
}

function Settings_SetCodecsValue() {
    if (Settings_CodecsValue.length) {
        return;
    }

    if (!Main_IsOn_OSInterface) {
        // Settings_CodecsValue = [
        //     {
        //         CanonicalName: 'c2.goldfish.h264.decoder',
        //         instances: 32,
        //         isHardwareAccelerated: true,
        //         isSoftwareOnly: false,
        //         maxbitrate: '120 Mbps',
        //         maxlevel: '5.2',
        //         maxresolution: '4096x4096',
        //         name: 'c2.goldfish.h264.decoder',
        //         nameType: 'c2.goldfish.h264.decodervideo/avc',
        //         resolutions:
        //             '160p : 480 fps | 360p : 480 fps | 480p : 480 fps | 720p : 480 fps | 900p : 364 fps | 1080p : 254 fps | 1440p : 144 fps | 4k : 64 fps',
        //         supportsIsHw: true,
        //         type: 'video/avc'
        //     },
        //     {
        //         CanonicalName: 'c2.android.avc.decoder',
        //         instances: 32,
        //         isHardwareAccelerated: false,
        //         isSoftwareOnly: true,
        //         maxbitrate: '48 Mbps',
        //         maxlevel: '5.2',
        //         maxresolution: '4080x4080',
        //         name: 'c2.android.avc.decoder',
        //         nameType: 'c2.android.avc.decodervideo/avc',
        //         resolutions:
        //             '160p : 960 fps | 360p : 960 fps | 480p : 960 fps | 720p : 546 fps | 900p : 345 fps | 1080p : 241 fps | 1440p : 137 fps | 4k : 61 fps',
        //         supportsIsHw: true,
        //         type: 'video/avc'
        //     },
        //     {
        //         CanonicalName: 'c2.android.avc.decoder',
        //         instances: 32,
        //         isHardwareAccelerated: false,
        //         isSoftwareOnly: true,
        //         maxbitrate: '48 Mbps',
        //         maxlevel: '5.2',
        //         maxresolution: '4080x4080',
        //         name: 'OMX.google.h264.decoder',
        //         nameType: 'OMX.google.h264.decodervideo/avc',
        //         resolutions:
        //             '160p : 960 fps | 360p : 960 fps | 480p : 960 fps | 720p : 546 fps | 900p : 345 fps | 1080p : 241 fps | 1440p : 137 fps | 4k : 61 fps',
        //         supportsIsHw: true,
        //         type: 'video/avc'
        //     },
        //     {
        //         CanonicalName: 'c2.goldfish.hevc.decoder',
        //         instances: 32,
        //         isHardwareAccelerated: true,
        //         isSoftwareOnly: false,
        //         maxbitrate: '120 Mbps',
        //         maxlevel: 'High 5.2',
        //         maxresolution: '4096x4096',
        //         name: 'c2.goldfish.hevc.decoder',
        //         nameType: 'c2.goldfish.hevc.decodervideo/hevc',
        //         resolutions:
        //             '160p : 480 fps | 360p : 480 fps | 480p : 480 fps | 720p : 480 fps | 900p : 364 fps | 1080p : 254 fps | 1440p : 144 fps | 4k : 64 fps',
        //         supportsIsHw: true,
        //         type: 'video/hevc'
        //     },
        //     {
        //         CanonicalName: 'c2.android.hevc.decoder',
        //         instances: 32,
        //         isHardwareAccelerated: false,
        //         isSoftwareOnly: true,
        //         maxbitrate: '10 Mbps',
        //         maxlevel: 'High 5.2',
        //         maxresolution: '4096x4096',
        //         name: 'c2.android.hevc.decoder',
        //         nameType: 'c2.android.hevc.decodervideo/hevc',
        //         resolutions:
        //             '160p : 960 fps | 360p : 741 fps | 480p : 417 fps | 720p : 139 fps | 900p : 88 fps | 1080p : 62 fps | 1440p : 35 fps | 4k : 15 fps',
        //         supportsIsHw: true,
        //         type: 'video/hevc'
        //     },
        //     {
        //         CanonicalName: 'c2.android.hevc.decoder',
        //         instances: 32,
        //         isHardwareAccelerated: false,
        //         isSoftwareOnly: true,
        //         maxbitrate: '10 Mbps',
        //         maxlevel: 'High 5.2',
        //         maxresolution: '4096x4096',
        //         name: 'OMX.google.hevc.decoder',
        //         nameType: 'OMX.google.hevc.decodervideo/hevc',
        //         resolutions:
        //             '160p : 960 fps | 360p : 741 fps | 480p : 417 fps | 720p : 139 fps | 900p : 88 fps | 1080p : 62 fps | 1440p : 35 fps | 4k : 15 fps',
        //         supportsIsHw: true,
        //         type: 'video/hevc'
        //     },
        //     {
        //         CanonicalName: 'c2.android.av1.decoder',
        //         instances: 32,
        //         isHardwareAccelerated: false,
        //         isSoftwareOnly: true,
        //         maxbitrate: '40 Mbps',
        //         maxlevel: '5.3',
        //         maxresolution: '2048x2048',
        //         name: 'c2.android.av1.decoder',
        //         nameType: 'c2.android.av1.decodervideo/av01',
        //         resolutions: '160p : 960 fps | 360p : 356 fps | 480p : 205 fps | 720p : 68 fps | 900p : 43 fps | 1080p : 30 fps',
        //         supportsIsHw: true,
        //         type: 'video/av01'
        //     },
        //     {
        //         CanonicalName: 'c2.android-test.decoder',
        //         instances: 32,
        //         isHardwareAccelerated: false,
        //         isSoftwareOnly: true,
        //         maxbitrate: '40 Mbps',
        //         maxlevel: '5.3',
        //         maxresolution: '2048x2048',
        //         name: 'c2.android.av1.decoder',
        //         nameType: 'c2.android-test.decodervideo/av01',
        //         resolutions: '160p : 960 fps | 360p : 356 fps | 480p : 205 fps | 720p : 68 fps | 900p : 43 fps | 1080p : 30 fps',
        //         supportsIsHw: true,
        //         type: 'video/av01'
        //     },
        //     {
        //         CanonicalName: 'c2.android-test.decoder',
        //         instances: 32,
        //         isHardwareAccelerated: false,
        //         isSoftwareOnly: true,
        //         maxbitrate: '40 Mbps',
        //         maxlevel: '5.3',
        //         maxresolution: '2048x2048',
        //         name: 'c2.android.av1.decoder',
        //         nameType: 'c2.android-test.decodervideo/avc',
        //         resolutions: '160p : 960 fps | 360p : 356 fps | 480p : 205 fps | 720p : 68 fps | 900p : 43 fps | 1080p : 30 fps',
        //         supportsIsHw: true,
        //         type: 'video/avc'
        //     },
        //     {
        //         CanonicalName: 'c2.android-test.decoder',
        //         instances: 32,
        //         isHardwareAccelerated: false,
        //         isSoftwareOnly: true,
        //         maxbitrate: '40 Mbps',
        //         maxlevel: '5.3',
        //         maxresolution: '2048x2048',
        //         name: 'c2.android.av1.decoder',
        //         nameType: 'c2.android-test.decodervideo/hevc',
        //         resolutions: '160p : 960 fps | 360p : 356 fps | 480p : 205 fps | 720p : 68 fps | 900p : 43 fps | 1080p : 30 fps',
        //         supportsIsHw: true,
        //         type: 'video/hevc'
        //     }
        // ];

        Settings_CodecsValue = JSON.parse(
            '[{"CanonicalName":"c2.goldfish.h264.decoder","instances":32,"isHardwareAccelerated":true,"isSoftwareOnly":false,"maxbitrate":"120 Mbps","maxlevel":"5.2","maxresolution":"4096x4096","name":"c2.goldfish.h264.decoder","nameType":"c2.goldfish.h264.decodervideo/avc","resolutions":"160p : 480 fps | 360p : 480 fps | 480p : 480 fps | 720p : 480 fps | 900p : 364 fps | 1080p : 254 fps | 1440p : 144 fps | 4k : 64 fps","supportsIsHw":true,"type":"video/avc"},{"CanonicalName":"c2.android.avc.decoder","instances":32,"isHardwareAccelerated":false,"isSoftwareOnly":true,"maxbitrate":"48 Mbps","maxlevel":"5.2","maxresolution":"4080x4080","name":"c2.android.avc.decoder","nameType":"c2.android.avc.decodervideo/avc","resolutions":"160p : 960 fps | 360p : 960 fps | 480p : 960 fps | 720p : 546 fps | 900p : 345 fps | 1080p : 241 fps | 1440p : 137 fps | 4k : 61 fps","supportsIsHw":true,"type":"video/avc"},{"CanonicalName":"c2.android.avc.decoder","instances":32,"isHardwareAccelerated":false,"isSoftwareOnly":true,"maxbitrate":"48 Mbps","maxlevel":"5.2","maxresolution":"4080x4080","name":"OMX.google.h264.decoder","nameType":"OMX.google.h264.decodervideo/avc","resolutions":"160p : 960 fps | 360p : 960 fps | 480p : 960 fps | 720p : 546 fps | 900p : 345 fps | 1080p : 241 fps | 1440p : 137 fps | 4k : 61 fps","supportsIsHw":true,"type":"video/avc"},{"CanonicalName":"c2.goldfish.hevc.decoder","instances":32,"isHardwareAccelerated":true,"isSoftwareOnly":false,"maxbitrate":"120 Mbps","maxlevel":"High 5.2","maxresolution":"4096x4096","name":"c2.goldfish.hevc.decoder","nameType":"c2.goldfish.hevc.decodervideo/hevc","resolutions":"160p : 480 fps | 360p : 480 fps | 480p : 480 fps | 720p : 480 fps | 900p : 364 fps | 1080p : 254 fps | 1440p : 144 fps | 4k : 64 fps","supportsIsHw":true,"type":"video/hevc"},{"CanonicalName":"c2.android.hevc.decoder","instances":32,"isHardwareAccelerated":false,"isSoftwareOnly":true,"maxbitrate":"10 Mbps","maxlevel":"High 5.2","maxresolution":"4096x4096","name":"c2.android.hevc.decoder","nameType":"c2.android.hevc.decodervideo/hevc","resolutions":"160p : 960 fps | 360p : 741 fps | 480p : 417 fps | 720p : 139 fps | 900p : 88 fps | 1080p : 62 fps | 1440p : 35 fps | 4k : 15 fps","supportsIsHw":true,"type":"video/hevc"},{"CanonicalName":"c2.android.hevc.decoder","instances":32,"isHardwareAccelerated":false,"isSoftwareOnly":true,"maxbitrate":"10 Mbps","maxlevel":"High 5.2","maxresolution":"4096x4096","name":"OMX.google.hevc.decoder","nameType":"OMX.google.hevc.decodervideo/hevc","resolutions":"160p : 960 fps | 360p : 741 fps | 480p : 417 fps | 720p : 139 fps | 900p : 88 fps | 1080p : 62 fps | 1440p : 35 fps | 4k : 15 fps","supportsIsHw":true,"type":"video/hevc"},{"CanonicalName":"c2.android.av1.decoder","instances":32,"isHardwareAccelerated":false,"isSoftwareOnly":true,"maxbitrate":"40 Mbps","maxlevel":"5.3","maxresolution":"2048x2048","name":"c2.android.av1.decoder","nameType":"c2.android.av1.decodervideo/av01","resolutions":"160p : 960 fps | 360p : 356 fps | 480p : 205 fps | 720p : 68 fps | 900p : 43 fps | 1080p : 30 fps","supportsIsHw":true,"type":"video/av01"},{"CanonicalName":"c2.android-test.decoder","instances":32,"isHardwareAccelerated":false,"isSoftwareOnly":true,"maxbitrate":"40 Mbps","maxlevel":"5.3","maxresolution":"2048x2048","name":"c2.android.av1.decoder","nameType":"c2.android-test.decodervideo/av01","resolutions":"160p : 960 fps | 360p : 356 fps | 480p : 205 fps | 720p : 68 fps | 900p : 43 fps | 1080p : 30 fps","supportsIsHw":true,"type":"video/av01"},{"CanonicalName":"c2.android-test.decoder","instances":32,"isHardwareAccelerated":false,"isSoftwareOnly":true,"maxbitrate":"40 Mbps","maxlevel":"5.3","maxresolution":"2048x2048","name":"c2.android.av1.decoder","nameType":"c2.android-test.decodervideo/avc","resolutions":"160p : 960 fps | 360p : 356 fps | 480p : 205 fps | 720p : 68 fps | 900p : 43 fps | 1080p : 30 fps","supportsIsHw":true,"type":"video/avc"},{"CanonicalName":"c2.android-test.decoder","instances":32,"isHardwareAccelerated":false,"isSoftwareOnly":true,"maxbitrate":"40 Mbps","maxlevel":"5.3","maxresolution":"2048x2048","name":"c2.android.av1.decoder","nameType":"c2.android-test.decodervideo/hevc","resolutions":"160p : 960 fps | 360p : 356 fps | 480p : 205 fps | 720p : 68 fps | 900p : 43 fps | 1080p : 30 fps","supportsIsHw":true,"type":"video/hevc"}]'
        );
    } else {
        try {
            Settings_CodecsValue = JSON.parse(OSInterface_getcodecCapabilities('avc'));

            Settings_CodecsValue.push.apply(Settings_CodecsValue, JSON.parse(OSInterface_getcodecCapabilities('hevc')));
            Settings_CodecsValue.push.apply(Settings_CodecsValue, JSON.parse(OSInterface_getcodecCapabilities('av01')));
        } catch (e) {
            Settings_CodecsValue = [];
        }
    }

    try {
        //keep inside a try to avoid any device issues crashing the app
        Settings_SetSuportedCodecs(Settings_CodecsValue);
    } catch (e) {
        Settings_CodecsValue = [];
    }
}

function Settings_SetSuportedCodecs(codecs) {
    var i = 0,
        len = codecs.length;

    for (i; i < len; i++) {
        if (Main_A_includes_B(codecs[i].type, 'hevc')) {
            Settings_HEVCSupported = true;
        }

        if (Main_A_includes_B(codecs[i].type, 'av01')) {
            Settings_AV1Supported = true;
        }

        if (Settings_HEVCSupported && Settings_AV1Supported) {
            break;
        }
    }

    if (!Main_values.checkedEnhancedStream) {
        Main_values.checkedEnhancedStream = true;

        Settings_value.hevc_codec.defaultValue = Settings_HEVCSupported ? 1 : 0;
        Settings_value.av1_codec.defaultValue = Settings_AV1Supported ? 1 : 0;

        Main_setItem('hevc_codec', Settings_value.hevc_codec.defaultValue + 1);
        Main_setItem('av1_codec', Settings_value.av1_codec.defaultValue + 1);
    }
}

function Settings_QualitiesCheck() {
    Settings_DisableQualities = [];
    var array_values = ['43', '21', '16', '14', '10', '9', '7', '4', '3'],
        array_blocked_values = ['4200-4600', '1700-2200', '1500-1700', '1400-1500', '1000-1100', '900-1000', '700-800', '400-500', '300-400'],
        i = 0,
        len = array_values.length;

    for (i; i < len; i++) {
        if (Settings_Obj_default('block_qualities_' + array_values[i])) {
            Settings_DisableQualities.push(array_blocked_values[i]);
        }
    }

    Settings_DisableQualitiesLen = Settings_DisableQualities.length;
    //reset clip source on change
    PlayClip_quality = 'source';
    PlayClip_qualityPlaying = PlayClip_quality;

    Main_setItem('Settings_DisableQualities', JSON.stringify(Settings_DisableQualities));
    Settings_Qualities();
}

function Settings_Qualities() {
    if (Main_IsOn_OSInterface) {
        OSInterface_setBlackListQualities(Settings_DisableQualities.join());
    }
}

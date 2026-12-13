/*
 * SmartTwitchTV - Player audio tracks and volume controls
 * Split from PlayEtc.js (behaviour unchanged, functions stay global).
 */

function Play_AudioCheckCloseMulti() {
    if ((!Play_audio_enable[0] && Play_audio_enable[1]) || (!Play_volumes[0] && Play_volumes[1])) Play_AudioReset(0);
}

function Play_AudioReset(pos, preview) {
    Play_audio_enable[pos] = 1;
    Play_volumes[pos] = preview ? Settings_Obj_default('screen_preview_volume') * Settings_VolumeScale : 100;

    OSInterface_SetVolumes();
    OSInterface_SetAudioEnabled();
    OSInterface_ApplyAudio();
}

function Play_controlsAudioUpdateicons() {
    var i, len;

    if (Play_MultiEnable) {
        for (i = Play_controlsAudioEna0, len = Play_controlsAudioVol3 + 1; i < len; i++) {
            Play_controls[i].bottomArrows();
            Play_controls[i].setLabel();
        }

        Play_SetControlsVisibility('ShowInAudioMulti');

        //Disable icons that the stream is not set
        for (i = 0; i < 4; i++) {
            if (!Play_MultiArray[i].data.length) {
                Play_BottomHide(i * 2 + Play_controlsAudioEna0);
                Play_BottomHide(i * 2 + Play_controlsAudioVol0);
            }
        }
    } else if (PlayExtra_PicturePicture) {
        for (i = Play_controlsAudioEna0, len = Play_controlsAudioVol1 + 1; i < len; i++) {
            Play_controls[i].bottomArrows();
            Play_controls[i].setLabel();
        }

        Play_SetControlsVisibility('ShowInAudioPP');
    } else {
        Play_controls[Play_controlsAudioEna0].bottomArrows();
        Play_controls[Play_controlsAudioEna0].setLabel();
        Play_controls[Play_controlsAudioVol0].bottomArrows();
        Play_controls[Play_controlsAudioVol0].setLabel();
        Play_SetControlsVisibility('ShowInAudio');
    }
}

function Play_controlsAudioEnaupdown(pos, adder, obj) {
    if ((adder > 0 && Play_audio_enable[pos]) || (adder < 0 && !Play_audio_enable[pos])) return;

    Play_audio_enable[pos] = Play_audio_enable[pos] ^ 1;
    obj.defaultValue = Play_audio_enable[pos];

    obj.bottomArrows();
    obj.setLabel();

    OSInterface_SetAudioEnabled();
    OSInterface_ApplyAudio();

    Play_SetAudioIcon();
}

function Play_controlsAudioEnasetLabel(pos, data, obj) {
    obj.defaultValue = Play_audio_enable[pos];

    Main_textContentWithEle(obj.doc_title, STR_AUDIO + data);

    Main_textContentWithEle(obj.doc_name, obj.values[obj.defaultValue]);

    Main_innerHTML(
        'controls_button_icon_holder_' + obj.position,
        '<i id="controls_button_icon_' + obj.position + '" class="pause_button3d icon-' + (Play_audio_enable[pos] ? 'volume' : 'mute') + '" ></i > '
    );
}

function Play_controlsAudioVolupdown(pos, adder, obj) {
    Play_volumes[pos] += adder * Settings_VolumeScale;

    if (Play_volumes[pos] < 0) {
        Play_volumes[pos] = 0;
        return;
    } else if (Play_volumes[pos] > 100) {
        Play_volumes[pos] = 100;
        return;
    }

    obj.defaultValue = Play_volumes[pos];

    obj.bottomArrows();
    obj.setLabel();

    OSInterface_SetVolumes();
    OSInterface_ApplyAudio();

    Play_SetAudioIcon();
}

function Play_controlsAudioVolupsetLabel(pos, data, obj) {
    obj.defaultValue = Play_volumes[pos];

    Main_textContentWithEle(Play_controls[obj.position].doc_title, STR_VOLUME + data);

    Main_textContentWithEle(obj.doc_name, Play_volumes[pos] + ' %');

    Main_innerHTML(
        'controls_button_icon_holder_' + obj.position,
        '<i id="controls_button_icon_' + obj.position + '" class="pause_button3d icon-' + Play_GetVolLevel(pos) + '" ></i > '
    );
}

function Play_GetVolLevel(pos) {
    var icon = 'vol-level-4'; // 100%

    if (!Play_volumes[pos])
        icon = 'vol-level-0'; // 0%
    else if (Play_volumes[pos] && Play_volumes[pos] < 30)
        icon = 'vol-level-1'; // 0% - 29%
    else if (Play_volumes[pos] && Play_volumes[pos] < 60)
        icon = 'vol-level-2'; // 30% - 59%
    else if (Play_volumes[pos] && Play_volumes[pos] < 100) icon = 'vol-level-3'; // 60% - 99%

    return icon;
}

function Play_GetAudioIcon(pos) {
    var icon = Play_audio_enable[pos] ? Play_GetVolLevel(pos) : 'vol-level-0';

    return STR_SPACE_HTML + '<i class="icon-' + icon + ' strokicon_title" ></i>';
}

function Play_SetAudioIcon() {
    var i = 0,
        icon;

    if (Play_MultiEnable) {
        var extraText = Play_Multi_MainBig ? 'big' : '';

        for (i; i < 4; i++) {
            icon = Play_MultiArray[i].data.length > 0 ? Play_GetAudioIcon(i) : '';

            Main_innerHTML('stream_info_multi_audio_' + extraText + i, STR_SPACE_HTML + icon);
        }
    } else if (PlayExtra_PicturePicture) {
        for (i; i < 2; i++) {
            icon = Play_GetAudioIcon(i);

            Main_innerHTML('chat_container_sound_icon' + i, icon);

            Main_innerHTML('stream_info_pp_audio_' + i, icon);
        }
    } else {
        Main_innerHTML('stream_info_audio', Play_GetAudioIcon(0));
    }
}

function Play_AudioGetFirst() {
    var i = 0,
        len = 4;

    for (i; i < len; i++) {
        if (Play_audio_enable[i]) return i;
    }

    return 0;
}

function Play_IsAllAudioEnabled(len) {
    var i = 0,
        ret = 0;

    for (i; i < len; i++) {
        if (Play_audio_enable[i]) ret++;
    }

    return ret === len;
}

function Play_AudioChangeLeftRight() {
    if (Play_audio_enable_Before.length) {
        Play_audio_enable = Main_Slice(Play_audio_enable_Before);
        Play_audio_enable_Before = [];
    }

    Play_audio_enable[0] = Play_audio_enable[0] ^ 1;
    Play_audio_enable[1] = Play_audio_enable[1] ^ 1;

    if (Play_audio_enable[0] && Play_audio_enable[1]) Play_audio_enable[1] = 0;
    else if (!Play_audio_enable[0] && !Play_audio_enable[1]) Play_audio_enable[0] = 1;

    OSInterface_SetAudioEnabled();
    OSInterface_ApplyAudio();

    Play_showWarningMiddleDialog(STR_AUDIO_SOURCE + STR_SPACE_HTML + (Play_audio_enable[0] ? Play_data.data[1] : PlayExtra_data.data[1]), 2000);

    Play_SetAudioIcon();
}

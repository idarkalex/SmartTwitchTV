/*
 * SmartTwitchTV - Setting value getters and form plumbing
 * Split from Settings.js (behaviour unchanged, functions stay global).
 */

function Settings_GenerateClock() {
    var clock = [],
        time = 43200,
        i = 0;

    for (i; i < 48; i++) {
        clock.push('-' + Play_timeS(time));
        time -= 900;
    }

    clock.push(Play_timeS(0));
    time = 900;

    for (i = 0; i < 48; i++) {
        clock.push(Play_timeS(time));
        time += 900;
    }

    return clock;
}

function Settings_GetVolumes() {
    var array = [],
        i = 0;

    for (i = 0; i < 101; i += Settings_VolumeScale) {
        array.push(i + '%');
    }

    return array;
}

function Settings_GetnotificationTime(min, hour, hours) {
    var array = [0, '10 ' + min, '20 ' + min, '30 ' + min, '45 ' + min, '1 ' + hour],
        i = 0;

    for (i = 2; i < 25; i++) {
        array.push(i + hours);
    }

    return array;
}

function Settings_GetPreviewDelay(ms, sec) {
    var i = 0,
        len = Settings_PreviewDelay.length,
        array = [],
        time;

    for (i; i < len; i++) {
        if (Settings_PreviewDelay[i] < 1000) time = Settings_PreviewDelay[i] + ms;
        else time = Settings_PreviewDelay[i] / 1000 + sec;

        array.push(time);
    }

    return array;
}

function Settings_GetBitrates(values) {
    var i = 0,
        len = values.length,
        array = [];

    for (i; i < len; i++) {
        array.push(values[i] + ' Mbps');
    }

    return array;
}

function Settings_Obj_values(key) {
    return Settings_value[key].values[Settings_Obj_default(key)];
}

function Settings_Obj_default(key) {
    return Settings_value[key].defaultValue;
}

function Settings_Obj_length(key) {
    return Settings_value[key].values.length - 1;
}

function Settings_inputFocus(position) {
    var key = Settings_value_keys[position];
    Main_AddClass(key, 'settings_value_focus');
    Main_AddClass(key + '_div', 'settings_div_focus');
    Settings_Setarrows(position);
    Settings_ScrollTable();
}

function Settings_RemoveInputFocus() {
    Settings_RemoveInputFocusKey(Settings_value_keys[Settings_cursorY]);
}

function Settings_RemoveInputFocusKey(key) {
    PlayUtils.removeArrowsOpacity(
        Main_getElementById(key + '_arrow_left'),
        Main_getElementById(key + '_arrow_right')
    );
    Main_RemoveClass(key, 'settings_value_focus');
    Main_RemoveClass(key + '_div', 'settings_div_focus');
}

function Settings_ChangeSettings(position, skipDefault) {
    var key = Settings_value_keys[position];
    Main_setItem(key, Settings_Obj_default(key) + 1);
    Main_textContent(key, Settings_Obj_values(key));
    Settings_Setarrows(position);

    if (!skipDefault) {
        Settings_SetDefault(key);
    }
}

function Settings_Setarrows(position) {
    Settings_SetarrowsKey(Settings_value_keys[position]);
}

function Settings_SetarrowsKey(key) {
    if (!Settings_Obj_length(key)) return;

    var currentValue = Settings_Obj_default(key);
    var maxValue = Settings_Obj_length(key);

    PlayUtils.setArrowsOpacity(
        Main_getElementById(key + '_arrow_left'),
        Main_getElementById(key + '_arrow_right'),
        currentValue,
        maxValue
    );
}

function Settings_SetDefault(position) {
    if (position === 'content_lang') Settings_SetLang();
    else if (position === 'app_lang') Settings_UpdateString();
    else if (position === 'live_notification') Settings_notification();
    else if (position === 'title_notification') Settings_notification_title();
    else if (position === 'game_notification') Settings_notification_game();
    else if (position === 'live_notification_background') Settings_notification_background();
    else if (position === 'live_notification_position') Settings_notification_position();
    else if (position === 'repeat_notification') Settings_notification_repeat();
    else if (position === 'since_notification') Settings_notification_sicetime();
    else if (position === 'ping_warn') Settings_SetPingWarning();
    else if (position === 'app_animations') Settings_SetAnimations();
    else if (position === 'key_up_timeout') Screens_KeyUptimeout = Settings_Obj_values('key_up_timeout');
    else if (position === 'av1_codec' || position === 'hevc_codec') Settings_ExtraCodecs(true);
    else if (position === 'end_dialog_counter') Play_EndSettingsCounter = Settings_Obj_default('end_dialog_counter');
    else if (position === 'default_quality') Play_SetQuality();
    else if (position === 'speed_adjust') Settings_SetSpeed_adjust();
    else if (position === 'seek_preview') PlayVod_SetPreviewType();
    else if (position === 'check_source') OSInterface_SetCheckSource(Settings_Obj_default('check_source') === 1);
    else if (position === 'thumb_quality') Main_SetThumb();
    else if (position === 'preview_others_volume_new') OSInterface_SetPreviewOthersAudio(Settings_Obj_default('preview_others_volume_new'));
    else if (position === 'preview_volume_new') OSInterface_SetPreviewAudio(Settings_Obj_default('preview_volume_new'));
    else if (position === 'screen_preview_volume') Play_AudioReset(0, true);
    else if (position === 'preview_sizes') OSInterface_SetPreviewSize(Settings_Obj_default('preview_sizes'));
    else if (position === 'enable_embed') enable_embed = Settings_value.enable_embed.defaultValue;
    else if (position === 'enable_mature') Settings_checkMature();
    else if (position === 'global_font_offset') {
        calculateFontSize();
        AddUser_UpdateSidePanelAfterShow();
        UserLiveFeed_ResetAddCellsize();
        Sidepannel_Scroll(true);
    } else if (position === 'hide_screen_counter') Settings_ShowCounter();
    else if (position === 'round_images') Settings_UpdateRoundImages();
    else if (position === 'hide_main_clock') Settings_HideMainClock();
    else if (position === 'hide_player_clock') Settings_HidePlayerClock();
    else if (position === 'burn_in_protection') Settings_burn_in_protection_start();
    else if (position === 'hide_main_screen_title') Settings_HideScreenTitle();
    else if (position === 'hide_etc_help_text') Settings_HideEtcHelp();
    else if (position === 'clock_offset' || position === 'clock_style') {
        Settings_SetClock();
        Main_updateClock();
    } else if (position === 'bitrate_main') Settings_SetResBitRate(1);
    else if (position === 'bitrate_min') Settings_SetResBitRate(2);
    else if (position === 'res_max') Settings_SetResBitRate(1);
    else if (position === 'res_min') Settings_SetResBitRate(2);
    else if (position === 'dpad_opacity') Settings_DpadOpacity();
    else if (position === 'dpad_position') Settings_DpadPOsition();
    else if (position === 'PP_workaround') Settings_PP_Workaround();
    else if (position === 'proxy_timeout') Settings_set_proxy_timeout();
    else if (position === 'ttv_lolProxy') Settings_set_all_proxy('ttv_lolProxy');
    else if (position === 'k_twitch') Settings_set_all_proxy('k_twitch');
    else if (position === 'T1080') Settings_set_all_proxy('T1080');
    else if (position === 'vod_seek_min') Settings_check_min_seek();
    else if (position === 'vod_seek_max') Settings_check_max_seek();
    else if (position === 'auto_minimize_inactive') Settings_SetAutoMinimizeTimeout();
    else if (position === 'sync_enabled') Settings_DialogBackupSyncRefresh();
    else if (
        position === 'block_qualities_43' ||
        position === 'block_qualities_21' ||
        position === 'block_qualities_16' ||
        position === 'block_qualities_14' ||
        position === 'block_qualities_10' ||
        position === 'block_qualities_9' ||
        position === 'block_qualities_7' ||
        position === 'block_qualities_4' ||
        position === 'block_qualities_3'
    ) {
        Settings_QualitiesCheck();
    }
}

function Settings_UpdateRoundImages() {
    Main_innerHTML(
        'round_images_css',
        Settings_Obj_default('round_images')
            ? 'img.side_panel_channel_img {border-radius: 50%;}' +
                  'img.stream_img_channels {border-radius: 50%;}' +
                  'img.stream_info_icon {border-radius: 50%;}' +
                  'img.thumb_info_icon {border-radius: 50%;}' +
                  'img.panel_pp_img {border-radius: 50%;}' +
                  'img.multi_info_img {border-radius: 50%;}' +
                  'img.multi_info_img_big {border-radius: 50%;}' +
                  //'img.stream_img_channel_logo {border-radius: 50%;}' +//Let this square so we an have a reference of what is square or not by default
                  'img.side_panel_new_img {border-radius: 50%;}'
            : ''
    );
}

function Settings_HideElem(elem, hide) {
    if (hide) Main_AddClass(elem, 'opacity_zero');
    else Main_RemoveClass(elem, 'opacity_zero');
}

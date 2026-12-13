/*
 * SmartTwitchTV - Toggles: mature, notifications, animations, dpad, clocks, timeouts
 * Split from Settings.js (behaviour unchanged, functions stay global).
 */

function Settings_burn_in_protection_start() {
    if (!Settings_Obj_default('burn_in_protection')) {
        Main_clearInterval(Settings_burn_in_protectionId);
        return;
    }

    Settings_burn_in_protectionId = Main_setInterval(Settings_burn_in_protection, 20 * 60 * 1000, Settings_burn_in_protectionId);
}

function Settings_burn_in_protection() {
    if (Play_ScreeIsOff) {
        return;
    }
    Settings_ScreenOff();

    Main_setTimeout(function () {
        Settings_ScreenOn();
    }, 50); //show for a few frames to refresh the OLED screen
}

function Settings_ScreenOff() {
    Main_ShowElement('burn_in_protection');
}

function Settings_ScreenOn() {
    Main_HideElement('burn_in_protection');
}

function Settings_SetDpad() {
    Settings_DpadOpacity();
    //prevent call OSInterface simultaneously, as the last may not work
    Main_setTimeout(function () {
        Settings_DpadPOsition();
    }, 100);
}

function Settings_checkMature() {
    var enabled = Settings_value.enable_mature.defaultValue;
    Settings_enable_matureBackup = enabled;
    Settings_isMature = false;

    if (enabled) {
        if (Main_values.Password_data) {
            Main_OpenPassword();
        }
    } else if (!Main_values.Password_data) {
        Users_RemoveCursor = 0;
        Settings_isMature = true;
        Users_RemoveCursorSet();
        Main_innerHTML('main_dialog_remove', STR_MATURE_PROTECT);
        Main_textContent('yes_no_dialog_button_no', STR_NO);
        Main_textContent('yes_no_dialog_button_yes', STR_YES);
        Main_ShowElement('yes_no_dialog');
        Main_removeEventListener('keydown', Settings_handleKeyDown);
        Main_addEventListener('keydown', Settings_checkMatureKeyDown);
    }
}

function Settings_setMature(enabled) {
    var enabledInt = enabled ? 1 : 0;
    Settings_value.enable_mature.defaultValue = enabledInt;
    Settings_ChangeSettings(Settings_cursorYBackup, true);
}

function Settings_checkMatureKeyDown(event) {
    switch (event.keyCode) {
        case KEY_LEFT:
            Users_RemoveCursor--;
            if (Users_RemoveCursor < 0) Users_RemoveCursor = 1;
            Users_RemoveCursorSet();
            break;
        case KEY_RIGHT:
            Users_RemoveCursor++;
            if (Users_RemoveCursor > 1) Users_RemoveCursor = 0;
            Users_RemoveCursorSet();
            break;
        case KEY_ENTER:
            Settings_checkMatureKeyEnter();
            break;
        default:
            break;
    }
}

function Settings_checkMatureKeyEnter() {
    Main_removeEventListener('keydown', Settings_checkMatureKeyDown);
    Main_HideElement('yes_no_dialog');

    if (Users_RemoveCursor) {
        Main_OpenPassword();
    } else {
        Main_addEventListener('keydown', Settings_handleKeyDown);
    }
}

function Settings_check_min_seek() {
    if (Settings_value.vod_seek_min.defaultValue >= Settings_value.vod_seek_max.defaultValue) {
        Settings_value.vod_seek_min.defaultValue = Settings_value.vod_seek_max.defaultValue;

        var key = 'vod_seek_min';
        Main_setItem(key, Settings_Obj_default(key) + 1);
        Main_textContent(key, Settings_Obj_values(key));
        Main_SetStyleById(key + '_arrow_right', 'opacity', '0.2');
    }
}

function Settings_check_max_seek() {
    if (Settings_value.vod_seek_max.defaultValue <= Settings_value.vod_seek_min.defaultValue) {
        Settings_value.vod_seek_max.defaultValue = Settings_value.vod_seek_min.defaultValue;

        var key = 'vod_seek_max';
        Main_setItem(key, Settings_Obj_default(key) + 1);
        Main_textContent(key, Settings_Obj_values(key));
        Main_SetStyleById(key + '_arrow_left', 'opacity', '0.2');
    }
}

function Settings_notification_check_any_enable() {
    if (!Settings_Obj_default('live_notification') && !Settings_Obj_default('title_notification') && !Settings_Obj_default('game_notification')) {
        OSInterface_StopNotificationService();
        return false;
    }

    return true;
}

function Settings_set_all_notification() {
    OSInterface_SetNotificationLive(Settings_Obj_default('live_notification') === 1);
    OSInterface_SetNotificationTitle(Settings_Obj_default('title_notification') === 1);
    OSInterface_SetNotificationTitle(Settings_Obj_default('title_notification') === 1);
    OSInterface_SetNotificationGame(Settings_Obj_default('game_notification') === 1);
}

function Settings_notification() {
    OSInterface_SetNotificationLive(Settings_Obj_default('live_notification') === 1);
    Settings_notification_background();
}

function Settings_notification_title() {
    OSInterface_SetNotificationTitle(Settings_Obj_default('title_notification') === 1);
    Settings_notification_background();
}

function Settings_notification_game() {
    OSInterface_SetNotificationGame(Settings_Obj_default('game_notification') === 1);
    Settings_notification_background();
}

function Settings_notification_background() {
    var enabled = Settings_Obj_default('live_notification_background') === 1 && Settings_notification_check_any_enable();

    OSInterface_upNotificationState(enabled);

    if (enabled && !OSInterface_hasNotificationPermission()) {
        OSInterface_showToast(STR_NOTIFICATION_BACKGROUND_WARNING);
    }
}

function Settings_notification_position() {
    OSInterface_SetNotificationPosition(Settings_Obj_default('live_notification_position'));
}

function Settings_notification_repeat() {
    OSInterface_SetNotificationRepeat(Settings_Obj_values('repeat_notification'));
}

function Settings_notification_sicetime() {
    OSInterface_SetNotificationSinceTime(Settings_GetnotificationTimeMs[Settings_Obj_default('since_notification')]);
}

function Settings_SetPingWarning() {
    OSInterface_Settings_SetPingWarning(Settings_value.ping_warn.defaultValue === 1);
}

function Settings_PP_Workaround() {
    OSInterface_msetPlayer(!Settings_Obj_default('PP_workaround'), Play_isFullScreen);
}

function Settings_DpadOpacity() {
    OSInterface_SetKeysOpacity(Settings_Obj_default('dpad_opacity'));
}

function Settings_DpadPOsition() {
    OSInterface_SetKeysPosition(Settings_Obj_default('dpad_position'));
}

function Settings_GetAutoRefreshTimeout() {
    return Settings_GetnotificationTimeMs[Settings_Obj_default('auto_refresh_screen')];
}

function Settings_GetAutoMinimizeTimeout() {
    return Settings_GetnotificationTimeMs[Settings_Obj_default('auto_minimize_inactive')];
}

function Settings_SetAutoMinimizeTimeout() {
    var timeout = Settings_GetAutoMinimizeTimeout();

    if (timeout) {
        Settings_SetWarningAutoMinimize();
        Main_addEventListener('keyup', Settings_SetWarningAutoMinimize);
    } else {
        Settings_DisableAutoMinimizeTimeout();
    }
}

function Settings_SetWarningAutoMinimize() {
    Settings_AutoMinimizeId = Main_setTimeout(Settings_StartWarningAutoMinimize, Settings_GetAutoMinimizeTimeout(), Settings_AutoMinimizeId);
}

function Settings_StartWarningAutoMinimize() {
    Settings_DisableAutoMinimizeTimeout();
    Main_removeEventListener('keyup', Settings_SetWarningAutoMinimize);

    window.addEventListener('keydown', Settings_MinimizePreventClickfun, true);
    window.addEventListener('keyup', Settings_MinimizePreventClickfun, true);
    window.addEventListener('keypress', Settings_MinimizePreventClickfun, true);

    Settings_AutoMinimizeTime = 15;

    Settings_CheckAutoMinimizeEnd();
    Main_ShowElement('minimize_warning');
}

function Settings_CheckAutoMinimizeEnd() {
    if (Settings_AutoMinimizeTime > 0) {
        Settings_AutoMinimizeWarningId = Main_setTimeout(Settings_CheckAutoMinimizeEnd, 1000, Settings_AutoMinimizeWarningId);

        Main_innerHTML(
            'minimize_warning',
            STR_INACTIVE_WARNING.replace('%x', Settings_AutoMinimizeTime + (Settings_AutoMinimizeTime > 1 ? STR_SECONDS : STR_SECOND))
        );
    } else {
        Settings_DisableAutoMinimizeTimeout();

        if (Main_IsOn_OSInterface) OSInterface_mclose(false);
    }

    Settings_AutoMinimizeTime--;
}

function Settings_MinimizePreventClickfun(e) {
    e.stopPropagation();
    Settings_DisableAutoMinimizeTimeout();
    Settings_SetAutoMinimizeTimeout();
}

function Settings_DisableAutoMinimizeTimeout() {
    Main_clearTimeout(Settings_AutoMinimizeId);
    Main_clearTimeout(Settings_AutoMinimizeWarningId);
    Main_HideElement('minimize_warning');

    Main_removeEventListener('keyup', Settings_SetWarningAutoMinimize);

    window.removeEventListener('keydown', Settings_MinimizePreventClickfun, true);
    window.removeEventListener('keyup', Settings_MinimizePreventClickfun, true);
    window.removeEventListener('keypress', Settings_MinimizePreventClickfun, true);
}

function Settings_SetAnimations() {
    var i,
        array,
        len,
        classes = [
            'screen_holder',
            'screen_holder_channel',
            'screen_holder_switch',
            'screen_holder_user',
            'screen_holder_games',
            'animate_height_transition_channel',
            'animate_height_transition_games',
            'animate_height_transition',
            'side_panel_holder_ani',
            'scenefeed_background',
            'side_panel_fix',
            'side_panel_movel',
            'side_panel',
            'side_panel_inner',
            'side_panel_feed_thumb',
            'user_feed',
            'inner_progress_bar',
            'inner_progress_bar_muted'
        ],
        animate = Settings_Obj_default('app_animations'),
        mtransition = animate ? '' : 'none';

    SettingsColor_SetAnimationStyle(Main_getItemInt('SettingsColor_ColorsObj' + SettingsColor_ColorsObjStyles, 0));

    classes.forEach(function (classe) {
        array = document.getElementsByClassName(classe);
        i = 0;
        len = array.length;
        for (i; i < len; i++) array[i].style.transition = mtransition;
    });

    if (UserLiveFeed_DataObj.length) UserLiveFeed_FeedRemoveFocus(UserLiveFeed_FeedPosX);

    array = document.getElementsByClassName(Main_classThumb);

    try {
        //Array.prototype maybe not supported by all browsers
        Array.prototype.forEach.call(array, function (el) {
            el.classList.remove(Main_classThumb);
        });
    } catch (e) {
        Main_Log('Settings_SetAnimations Array.prototype crash ' + e);
    }

    Main_classThumb = animate ? 'stream_thumbnail_focused' : 'stream_thumbnail_focused_no_ani';
    UserLiveFeed_FocusClass = animate ? 'feed_thumbnail_focused' : 'feed_thumbnail_focused_no_ani';
    Screens_SettingDoAnimations = animate;
}

function Settings_SetClock() {
    var time = Settings_Obj_default('clock_offset');
    Main_ClockOffset = time < 48 ? (48 - time) * -900000 : (time - 48) * 900000;
}

function Settings_HideMainClock() {
    Settings_HideElem('clock_holder', Settings_Obj_default('hide_main_clock') === 1);
}

function Settings_HidePlayerClock() {
    Settings_HideElem('stream_clock', Settings_Obj_default('hide_player_clock') === 1);
}

function Settings_HideScreenTitle() {
    Settings_HideElem('top_lable', Settings_Obj_default('hide_main_screen_title') === 1);
}

function Settings_HideEtcHelp() {
    var hide = Settings_Obj_default('hide_etc_help_text') === 1;
    var eleArray = ['top_lable_etc', 'label_thumb', 'icon_feed_refresh', 'feed_last_refresh', 'feed_end', 'icon_feed_back', 'side_panel_top_text'];
    var i = 0,
        len = eleArray.length;

    for (i; i < len; i++) {
        Settings_HideElem(eleArray[i], hide);
    }

    if (hide) Main_AddClass('side_panel_row_0', 'hide');
    else Main_RemoveClass('side_panel_row_0', 'hide');

    Sidepannel_Scroll_Offset = hide ? 1 : 0;
}

function Settings_ShowCounter() {
    var hide = Settings_Obj_default('hide_screen_counter') === 1;

    Settings_HideElem('dialog_counter_text', hide);
    Settings_HideElem('feed_counter', hide);
    Settings_HideElem('sidepannel_counter', hide);
}

function Settings_ForceEnableAnimations() {
    Settings_value.app_animations.defaultValue = 1;
    Main_setItem('app_animations', 2);
    Settings_SetAnimations();
}

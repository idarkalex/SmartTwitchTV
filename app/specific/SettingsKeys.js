/*
 * SmartTwitchTV - Key bindings and scrolling
 * Split from Settings.js (behaviour unchanged, functions stay global).
 */

function Settings_ScrollDown() {
    Settings_Do_ScrollDown('settings_main');
}

function Settings_ScrollUp() {
    Settings_Do_ScrollUp('settings_main');
}

function Settings_Do_ScrollDown(docId) {
    var doc = Main_getElementById(docId);
    doc.scrollTop = doc.scrollHeight;
    if (Settings_Obj_default('app_animations')) {
        var position = doc.scrollTop;
        doc.scrollTop = 0;
        scrollTo(doc, position, 200);
    }
}

function Settings_Do_ScrollUp(docId) {
    var doc = Main_getElementById(docId);
    if (Settings_Obj_default('app_animations')) scrollTo(doc, 0, 200);
    else doc.scrollTop = 0;
}

function Settings_ScrollTable() {
    var doc = Main_getElementById('settings_main');
    if (!doc) return;
    var focused = doc.querySelector('.settings_div_focus');
    if (!focused) return;

    var docRect = doc.getBoundingClientRect();
    var elRect = focused.getBoundingClientRect();
    var pad = 48;

    if (elRect.top < docRect.top + pad) {
        var targetUp = Math.max(0, doc.scrollTop + (elRect.top - docRect.top) - pad);
        if (Settings_Obj_default('app_animations')) scrollTo(doc, targetUp, 160);
        else doc.scrollTop = targetUp;
    } else if (elRect.bottom > docRect.bottom - pad) {
        var targetDown = doc.scrollTop + (elRect.bottom - docRect.bottom) + pad;
        if (Settings_Obj_default('app_animations')) scrollTo(doc, targetDown, 160);
        else doc.scrollTop = targetDown;
    }
}

function Settings_ScrollTableReset() {
    Main_getElementById('settings_main').scrollTop = 0;
    Settings_CurY = 0;
}

function scrollTo(element, to, duration) {
    var start = element.scrollTop,
        change = to - start,
        currentTime = 0,
        increment = 3;

    var animateScroll = function () {
        currentTime += increment;
        var val = Math.easeInOutQuad(currentTime, start, change, duration);
        element.scrollTop = val;
        if (currentTime < duration) {
            setTimeout(animateScroll, increment);
        }
    };
    animateScroll();
}

function Settings_handleKeyLeft(key) {
    if (Settings_Obj_default(key) > 0) {
        Settings_value[key].defaultValue -= 1;
        Settings_ChangeSettings(Settings_cursorY);
    }
}

function Settings_handleKeyRight(key) {
    if (Settings_Obj_default(key) < Settings_Obj_length(key)) {
        Settings_value[key].defaultValue += 1;
        Settings_ChangeSettings(Settings_cursorY);
    }
}

function Settings_handleKeyDown(event) {
    // Nav pane focused: Up/Down changes category, Right/Enter enters it.
    if (Settings_PaneFocusNav) {
        switch (event.keyCode) {
            case KEY_KEYBOARD_BACKSPACE:
            case KEY_RETURN:
                if (Main_isAboutDialogVisible()) Main_HideAboutDialog();
                else if (Main_isControlsDialogVisible()) Main_HideControlsDialog();
                else {
                    Settings_exit();
                    Main_SwitchScreen();
                }
                break;
            case KEY_UP:
                if (Settings_Pane > 0) Settings_PaneShow(Settings_Pane - 1);
                break;
            case KEY_DOWN:
                if (Settings_Pane < Settings_PaneStarts.length - 1) Settings_PaneShow(Settings_Pane + 1);
                break;
            case KEY_RIGHT:
            case KEY_ENTER:
                Settings_PaneFocusNav = false;
                Settings_NavFocus();
                Settings_inputFocus(Settings_cursorY);
                break;
        }
        return;
    }

    // Content pane focused.
    switch (event.keyCode) {
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            if (Main_isAboutDialogVisible()) Main_HideAboutDialog();
            else if (Main_isControlsDialogVisible()) Main_HideControlsDialog();
            else Settings_GoNav();
            break;
        case KEY_LEFT:
            if (Settings_Obj_default(Settings_value_keys[Settings_cursorY]) > 0) {
                Settings_handleKeyLeft(Settings_value_keys[Settings_cursorY]);
            } else {
                Settings_GoNav();
            }
            break;
        case KEY_RIGHT:
            Settings_handleKeyRight(Settings_value_keys[Settings_cursorY]);
            break;
        case KEY_UP:
            if (Settings_cursorY > Settings_PaneStarts[Settings_Pane]) {
                Settings_RemoveInputFocus();
                Settings_cursorY--;
                Settings_inputFocus(Settings_cursorY);
            }
            break;
        case KEY_DOWN:
            if (Settings_cursorY < Settings_PaneLast()) {
                Settings_RemoveInputFocus();
                Settings_cursorY++;
                Settings_inputFocus(Settings_cursorY);
            }
            break;
        case KEY_ENTER:
            Settings_KeyEnter();
            break;
        default:
            break;
    }
}

function Settings_KeyEnter(click) {
    if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'playerend_opt')) Settings_PlayerEnd(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'blocked_codecs')) Settings_CodecsShow(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'player_extracodecs')) Settings_DialogShowExtraCodecs(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'player_bitrate')) Settings_DialogShowBitrate(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'proxy_settings')) Settings_DialogShowProxy(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'vod_seek')) Settings_vod_seek(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'block_qualities')) Settings_block_qualities(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'preview_settings')) Settings_DialogShowSmallPayer(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'livenotification_opt')) Settings_DialogShowNotification(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'dpad_opt')) Settings_DialogShowDpad(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'ui_opt')) Settings_DialogShowUIOpt(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'custom_opt')) Settings_DialogShowCustomOpt(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'warnings_opt')) Settings_DialogShowWarnings(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'update_settings')) Settings_UpdateSettings(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'chat_opt')) Settings_DialogShowChat(click);
    else if (Main_A_includes_B(Settings_value_keys[Settings_cursorY], 'backup_sync')) Settings_DialogBackupSync(click);
}

function Settings_handleKeyDownReturn() {
    Settings_RemoveInputFocusKey(Settings_CodecsValue[Settings_CodecsPos].nameType);
    Main_HideElement('dialog_codecs');
    Main_removeEventListener('keydown', Settings_handleKeyDownCodecs);
    Main_addEventListener('keydown', Settings_handleKeyDown);
    Main_SetStyleById('settings_codec_container_scroll', 'transform', '');
}

/*
 * SmartTwitchTV - Dialog windows (loading, exit, warning, about, welcome, controls)
 * Split from Main.js (behaviour unchanged, functions stay global).
 */

function Main_showLoadDialog() {
    Main_YRst(-1);
    if (Main_IsOn_OSInterface) OSInterface_mshowLoading(true);
    else Main_ShowElement('dialog_loading');
}

function Main_HideLoadDialog() {
    if (Main_IsOn_OSInterface) OSInterface_mshowLoading(false);
    else Main_HideElement('dialog_loading');
}

function Main_clearExitDialog() {
    Main_clearTimeout(Main_ExitDialogID);
}

function Main_setExitDialog() {
    Main_ExitDialogID = Main_setTimeout(Main_HideExitDialog, 6000, Main_ExitDialogID);
}

function Main_showExitDialog() {
    Main_setExitDialog();
    Main_ShowElement('main_dialog_exit');
    Main_PreventClick(true, Main_ExitDialog, true);
}

function Main_HideExitDialog() {
    Main_PreventClick(false, Main_ExitDialog);

    Main_SwitchScreen();
    Main_clearExitDialog();
    Main_HideElement('main_dialog_exit');
    Main_ExitCursor = 0;
    Main_ExitCursorSet();
}

function Main_ExitCursorSet() {
    Main_RemoveClass('exit_app_cancel', 'button_dialog_focused');
    Main_RemoveClass('exit_app_minimize', 'button_dialog_focused');
    Main_RemoveClass('exit_app_close', 'button_dialog_focused');
    if (!Main_ExitCursor) Main_AddClass('exit_app_cancel', 'button_dialog_focused');
    else if (Main_ExitCursor === 1) Main_AddClass('exit_app_minimize', 'button_dialog_focused');
    else Main_AddClass('exit_app_close', 'button_dialog_focused');
}

function Main_isExitDialogVisible() {
    return Main_isElementShowing('main_dialog_exit');
}

function Main_CounterDialogRst() {
    Main_empty('dialog_counter_text');
}

function Main_CounterDialog(x, y, Columns, total) {
    if (total > 0) Main_textContent('dialog_counter_text', y * Columns + (x + 1) + '/' + total);
    else Main_CounterDialogRst();
}

function Main_PlayMainShowWarning(string, time, changePos) {
    if (Main_isScene1DocVisible()) {
        Main_showWarningDialog(string, time, changePos);
    } else {
        Play_showWarningDialog(string, time);
    }
}

function Main_showWarningDialog(text, timeout, changePos) {
    var doc = Main_getElementById('dialog_warning');

    if (changePos) doc.style.marginTop = '86vh';
    else doc.style.marginTop = '50vh';

    Main_innerHTML('dialog_warning_text', text);
    Main_ShowElementWithEle(doc);

    if (timeout) Main_showWarningDialogId = Main_setTimeout(Main_HideWarningDialog, timeout, Main_showWarningDialogId);
}

function Main_HideWarningDialog() {
    Main_HideElement('dialog_warning');
}

function Main_AboutDialogUpdateTime() {
    Main_innerHTML('about_runningtime', STR_RUNNINGTIME + STR_SPACE_HTML + Play_timeDay(new Date().getTime() - Main_RunningTime));
}

function Main_showAboutDialog(removeEventListener, addEventListener) {
    Main_removeEventListener('keydown', removeEventListener);
    Main_addEventListener('keydown', addEventListener);

    Main_AddClass('dialog_changelod_text', 'hideimp');
    Main_RemoveClass('dialog_about_text', 'hideimp');

    Main_HideControlsDialog();
    Main_AboutDialogUpdateTime();
    Main_ShowElementWithEle(Main_about_dialog_div);
    Main_EventScreen('About');
}

function Main_HideAboutDialog() {
    Main_HideElementWithEle(Main_about_dialog_div);
}

function Main_isAboutDialogVisible() {
    return Main_isElementShowingWithEle(Main_about_dialog_div);
}

var Main_LandingCursor = 0;
var Main_LandingListenersBound = false;

function Main_ShowLoginLanding() {
    var el = Main_getElementById('login_landing');
    if (!el) return;

    Main_HideLoadDialog();
    var holders = document.querySelectorAll('.screen_holder');
    for (var i = 0; i < holders.length; i++) Main_HideElementWithEle(holders[i]);
    Main_HideElement('home_scroll');
    Main_HideElement('topbar');
    document.body.classList.remove('home_active');
    document.body.classList.add('login_landing_active');

    if (typeof HomeNetflix_stopPreview === 'function') HomeNetflix_stopPreview();
    if (typeof Screens_LoadPreviewSTop === 'function') Screens_LoadPreviewSTop();

    Main_LandingCursor = 0;
    Main_LandingRender();
    Main_ShowElementWithEle(el);

    if (!Main_LandingListenersBound) {
        Main_LandingListenersBound = true;
        var b0 = Main_getElementById('login_landing_btn_0');
        var b1 = Main_getElementById('login_landing_btn_1');
        if (b0) b0.addEventListener('click', function () { Main_LandingCursor = 0; Main_LandingActivate(); });
        if (b1) b1.addEventListener('click', function () { Main_LandingCursor = 1; Main_LandingActivate(); });
    }

    Main_addEventListener('keydown', Main_LandingKeyFun);
}

function Main_HideLoginLanding() {
    document.body.classList.remove('login_landing_active');
    Main_removeEventListener('keydown', Main_LandingKeyFun);
    Main_HideElement('login_landing');
}

function Main_LandingRender() {
    var b0 = Main_getElementById('login_landing_btn_0');
    var b1 = Main_getElementById('login_landing_btn_1');
    if (b0) b0.classList.toggle('login_landing_btn_focused', Main_LandingCursor === 0);
    if (b1) b1.classList.toggle('login_landing_btn_focused', Main_LandingCursor === 1);
}

function Main_LandingActivate() {
    if (Main_LandingCursor === 0) {
        Main_HideLoginLanding();
        Main_values.Main_Before = Main_Home;
        AddUser_init();
    } else {
        if (typeof GDriveConfig !== 'undefined' && GDriveConfig.refreshToken) {
            GDriveBackupAndSync();
        } else {
            Settings_DialogAddBackupAccount();
        }
    }
}

function Main_LandingKeyFun(event) {
    if (Main_isElementShowing('dialog_settings') || Main_isElementShowing('main_dialog_exit')) return;
    if (typeof Settings_BackupDialogExit === 'function' && Settings_BackupDialogExit(event)) {
        event.preventDefault();
        return;
    }
    switch (event.keyCode) {
        case KEY_LEFT:
        case KEY_RIGHT:
        case KEY_UP:
        case KEY_DOWN:
            Main_LandingCursor = Main_LandingCursor ^ 1;
            Main_LandingRender();
            event.preventDefault();
            break;
        case KEY_ENTER:
            Main_LandingActivate();
            event.preventDefault();
            break;
        case KEY_RETURN:
        case KEY_KEYBOARD_BACKSPACE:
            Main_showExitDialog();
            event.preventDefault();
            break;
        default:
            break;
    }
}

function Main_showWelcomeDialog(removeEventListener, addEventListener) {
    if (removeEventListener) Main_removeEventListener('keydown', removeEventListener);
    if (addEventListener) Main_addEventListener('keydown', addEventListener);
}

function Main_HideWelcomeDialog() {
    Main_HideElement('welcome_dialog');
}

function Main_isWelcomeDialogVisible() {
    return Main_isElementShowing('welcome_dialog');
}

function Main_showControlsDialog(removeEventListener, addEventListener) {
    Main_removeEventListener('keydown', removeEventListener);
    Main_addEventListener('keydown', addEventListener);
    Main_HideAboutDialog();
    Main_ShowElement('dialog_controls');
    Main_EventScreen('Controls');
}

function Main_HideControlsDialog() {
    Main_HideElement('dialog_controls');
}

function Main_isControlsDialogVisible() {
    return Main_isElementShowing('dialog_controls');
}

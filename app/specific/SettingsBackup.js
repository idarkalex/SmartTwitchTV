/*
 * SmartTwitchTV - Backup/sync account dialogs
 * Split from Settings.js (behaviour unchanged, functions stay global).
 */

function Settings_DialogBackupSyncRefresh() {
    var divArray = ['sync_users', 'sync_history', 'sync_settings'],
        element,
        div;

    for (var i = 0; i < divArray.length; i++) {
        element = divArray[i] + '_div';
        div = Main_getElementById(element);

        if (!div) {
            continue;
        }

        if (Settings_value.sync_enabled.defaultValue && Main_A_includes_B(div.className, 'hideimp')) {
            Main_RemoveClassWithEle(div, 'hideimp');

            Settings_DialogValue.push(divArray[i]);
        } else if (!Settings_value.sync_enabled.defaultValue) {
            Main_AddClassWithEle(div, 'hideimp');

            var index = Settings_DialogValue.indexOf(divArray[i]);

            if (index > -1) {
                Settings_DialogValue.splice(index, 1);
            }
        }
    }
}

function Settings_DialogBackupSync(click) {
    var yes_no = [STR_NO, STR_YES];
    Settings_value.backup_enabled.values = yes_no;
    Settings_value.sync_enabled.values = yes_no;
    Settings_value.sync_users.values = yes_no;
    Settings_value.sync_history.values = yes_no;
    Settings_value.sync_settings.values = yes_no;

    var obj = {
        backup_account: {
            defaultValue: Settings_value.backup_account.defaultValue,
            values: Settings_value.backup_account.values,
            title: GDriveConfig.accessToken ? STR_BACKUP_ACCOUNT_REMOVE : STR_BACKUP_ACCOUNT_ADD,
            summary: GDriveConfig.accessToken ? null : STR_BACKUP_ACCOUNT_ADD_SUMMARY,
            keyenter: true
        },
        backup_enabled: {
            defaultValue: Settings_value.backup_enabled.defaultValue,
            values: Settings_value.backup_enabled.values,
            title: STR_BACKUP_ENABLE,
            summary: STR_BACKUP_ENABLE_SUMMARY
        },
        sync_enabled: {
            defaultValue: Settings_value.sync_enabled.defaultValue,
            values: Settings_value.sync_enabled.values,
            title: STR_BACKUP_SYNC_ENABLE,
            summary: STR_BACKUP_SYNC_ENABLE_SUMMARY
        },
        sync_users: {
            defaultValue: Settings_value.sync_users.defaultValue,
            values: Settings_value.sync_users.values,
            title: STR_BACKUP_SYNC_USER,
            summary: null
        },
        sync_history: {
            defaultValue: Settings_value.sync_history.defaultValue,
            values: Settings_value.sync_history.values,
            title: STR_BACKUP_SYNC_HISTORY,
            summary: null
        },
        sync_settings: {
            defaultValue: Settings_value.sync_settings.defaultValue,
            values: Settings_value.sync_settings.values,
            title: STR_BACKUP_SYNC_SETTINGS,
            summary: STR_BACKUP_SYNC_SETTINGS_SUMMARY
        }
    };

    Settings_DialogShow(
        obj,
        STR_BACKUP_SYNC +
            STR_BR +
            (GDriveConfig.userEmail
                ? '<div style="min-height: 15vh;margin:0.6em;" > <img style="width: 7%; border-radius: 50%;" src="' +
                  GDriveConfig.userImgURL +
                  '" onerror="this.onerror=null;this.src=\'' +
                  IMG_404_LOGO +
                  '\';" /> <div > ' +
                  DefaultMakeLink(GDriveConfig.userEmail, 'mailto:') +
                  ' </div></div>'
                : '') +
            STR_BR +
            STR_BACKUP_SYNC_SUMMARY +
            STR_BR +
            STR_BR +
            STR_BACKUP_NAME +
            STR_SPACE_HTML +
            '<spam class="class_bold">' +
            GDriveFileName +
            '</spam>' +
            STR_SPACE_HTML +
            STR_SPACE_HTML +
            (GDriveConfig.backupSize ? STR_BACKUP_SIZE + STR_SPACE + '<spam class="class_bold">' + GDriveConfig.backupSize + '</spam>' : ''),
        click
    );

    Settings_DialogBackupSyncRefresh();
}

function Settings_RemoveBackupAccount() {
    Main_innerHTML('main_dialog_remove', STR_DIV_TITLE + STR_BACKUP_ACCOUNT_REMOVE + '</div>');

    Main_textContent('yes_no_dialog_button_no', STR_NO);
    Main_textContent('yes_no_dialog_button_yes', STR_YES);
    Settings_DialoghandleKeyReturnAfter();
    Settings_RemoveBackupPos = 0;

    Main_ShowElement('yes_no_dialog');

    Main_addEventListener('keydown', Settings_handleRemoveDrive);
}

function Settings_RemoveBackupAccountDone() {
    Main_HideElement('yes_no_dialog');
    Main_removeEventListener('keydown', Settings_handleRemoveDrive);
    Main_addEventListener('keydown', Settings_handleKeyDown);
}

function Settings_handleRemoveDrive(event) {
    switch (event.keyCode) {
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            Settings_RemoveBackupAccountDone();
            break;
        case KEY_LEFT:
            Settings_handleRemoveDriveLeft();
            break;
        case KEY_RIGHT:
            Main_RemoveClass('yes_no_dialog_button_no', 'button_dialog_focused');
            Main_AddClass('yes_no_dialog_button_yes', 'button_dialog_focused');
            Settings_RemoveBackupPos = 1;
            break;
        case KEY_ENTER:
            Settings_RemoveBackupAccountDone();
            if (Settings_RemoveBackupPos) {
                Settings_handleRemoveDriveLeft();
                GDriveClean();
            }
            break;
        default:
            break;
    }
}

function Settings_handleRemoveDriveLeft() {
    Main_AddClass('yes_no_dialog_button_no', 'button_dialog_focused');
    Main_RemoveClass('yes_no_dialog_button_yes', 'button_dialog_focused');
    Settings_RemoveBackupPos = 0;
}

function Settings_DialogAddBackupAccount() {
    Main_innerHTML('backup_dialog_text', STR_BACKUP_ACCOUNT_MAIN_0);

    Main_ShowElement('backup_dialog');
    GDriveStart();
}

function Settings_BackupDialogExit(event) {
    if (Main_isElementShowing('backup_dialog')) {
        if (event.keyCode === KEY_ENTER || event.keyCode === KEY_RETURN || event.keyCode === KEY_KEYBOARD_BACKSPACE) {
            Main_HideElement('backup_dialog');

            Main_clearTimeout(GDriveCheckCodeId);

            return true;
        }
    }
    return false;
}

function Settings_DialogShowRestoreBackup(click) {
    Settings_DialogRestoreBackupShowing = true;

    var yes_no = [STR_NO, STR_YES];
    Settings_value.sync_history.values = yes_no;
    Settings_value.sync_settings.values = yes_no;
    Settings_value.sync_users.values = yes_no;

    var obj = {
        sync_users: {
            defaultValue: Settings_value.sync_users.defaultValue,
            values: Settings_value.sync_users.values,
            title: STR_BACKUP_RESTORE_USER,
            summary: null
        },
        sync_history: {
            defaultValue: Settings_value.sync_history.defaultValue,
            values: Settings_value.sync_history.values,
            title: STR_BACKUP_RESTORE_HISTORY,
            summary: null
        },
        sync_settings: {
            defaultValue: Settings_value.sync_settings.defaultValue,
            values: Settings_value.sync_settings.values,
            title: STR_BACKUP_RESTORE_SETTINGS,
            summary: null
        }
    };

    Settings_DialogShow(
        obj,
        STR_BACKUP_SYNC_RESTORE + STR_BR + STR_BR + STR_BACKUP_SYNC_RESTORE_SUMMARY + STR_BR + STR_BR + STR_BACKUP_RESTORE_SUMMARY + STR_BR,
        click
    );
    Main_textContent('dialog_setting_close_text', '');
}

function Settings_DialogRestoreBackupShowingCheck() {
    if (Settings_DialogRestoreBackupShowing) {
        Settings_DialogRestoreBackupShowing = false;
        GDriveBackupAndSyncRunRestore();
    }
}

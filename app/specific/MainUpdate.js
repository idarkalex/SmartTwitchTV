/*
 * SmartTwitchTV - Version check, update dialog and changelog
 * Split from Main.js (behaviour unchanged, functions stay global).
 */

function Main_checkVersion(skipCheck) {
    if (checkUpdates) {
        var Main_versionTag;

        if (Main_IsOn_OSInterface) {
            var device = OSInterface_getDevice();
            var Webviewversion = OSInterface_getWebviewVersion();
            var Manufacturer = OSInterface_getManufacturer();
            var Main_AndroidSDK = OSInterface_getSDK();

            Main_Log('Webviewversion ' + Webviewversion);

            Main_versionTag =
                'Apk: ' +
                Main_IsOn_OSInterfaceVersion +
                ' Web: ' +
                version.WebVersion +
                (Webviewversion ? ' Webview: ' + Webviewversion : '') +
                ' Device: ' +
                Manufacturer +
                ' - ' +
                device +
                ' Sdk: ' +
                Main_AndroidSDK;

            var needUpdate = Main_needUpdate(Main_IsOn_OSInterfaceVersion);

            if (!Settings_value.update_background.defaultValue) {
                if (needUpdate) {
                    Main_HasUpdate = true;
                    Main_WarnUpdate(false);
                } else if (!skipCheck) {
                    Main_CheckUpdate();
                }
            }

            Main_EventVersion(Main_IsOn_OSInterfaceVersion, version.WebVersion, Webviewversion, device, Main_AndroidSDK, Manufacturer);
        } else {
            Main_versionTag = version.VersionBase + '.' + version.publishVersionCode + ' - ' + version.WebVersion;

            Main_EventVersion(Main_IsOn_OSInterfaceVersion, version.WebVersion, navigator.appVersion, navigator.platform, 'Browser', 'Browser');
        }

        Main_RunningTime = new Date().getTime();
    }
}

var Main_UpdateCheckTimer = null;

function Main_CheckUpdate(forceUpdate) {
    if (checkUpdates) {
        if (Main_HasUpdate && Main_isUpdateDialogVisible() && Settings_value.update_background.defaultValue && !forceUpdate) return;
        if (Main_Ischecking && !forceUpdate) return;

        Main_Ischecking = true;
        Main_UpdateCheckTimer = Main_clearTimeout(Main_UpdateCheckTimer);
        Main_UpdateCheckTimer = Main_setTimeout(function () {
            if (!Main_Ischecking) return;
            Main_Log('[UPDATE] Check timeout after 12s');
            Main_CheckUpdateFail();
        }, 12000, Main_UpdateCheckTimer);

        Main_Log('[UPDATE] Fetching version.json from github.io');
        try {
            BaseXmlHttpGet(
                'https://idarkalex.github.io/SmartTwitchTV/githubio/version/version.json?t=' + Date.now(),
                Main_CheckUpdateResult,
                Main_CheckUpdateFail
            );
        } catch (e) {
            Main_Log('[UPDATE] Fetch failed to start: ' + e);
            Main_CheckUpdateFail();
        }
    }
}

function Main_CheckUpdateFail() {
    Main_Log('[UPDATE] Main_CheckUpdateFail - version fetch failed');
    Main_UpdateCheckTimer = Main_clearTimeout(Main_UpdateCheckTimer);
    Main_Ischecking = false;
    Main_UpdateDialogTitle();
    Main_UpdateDialogSetTitle();
    if (Main_isUpdateDialogVisible()) {
        OSInterface_showToast(STR_UPDATE_CHECKING_FAIL);
    }
}

function Main_CheckUpdateResult(responseText) {
    Main_Log('[UPDATE] Main_CheckUpdateResult response received');
    Main_UpdateCheckTimer = Main_clearTimeout(Main_UpdateCheckTimer);
    Main_Ischecking = false;
    Main_UpdateDialogLastCheck = Main_getclock();

    var response;
    try {
        response = JSON.parse(responseText);
    } catch (e) {
        Main_Log('[UPDATE] Invalid version.json: ' + e);
        Main_CheckUpdateFail();
        return;
    }

    var webupdate = response.WebTag > version.WebTag,
        apkupdate = Main_IsOn_OSInterface && response.publishVersionCode > version.publishVersionCode;

    if (response.changelog && response.changelog.length) version.changelog = JSON.parse(JSON.stringify(response.changelog));
    if (response.ApkUrl) version.ApkUrl = response.ApkUrl;

    Main_Log('[UPDATE] local WebTag=' + version.WebTag + ' remote WebTag=' + response.WebTag + ' webupdate=' + webupdate);
    Main_Log('[UPDATE] local publishVersionCode=' + version.publishVersionCode + ' remote=' + response.publishVersionCode + ' apkupdate=' + apkupdate + ' IsOn_OSInterface=' + Main_IsOn_OSInterface);
    Main_Log('[UPDATE] ApkUrl=' + version.ApkUrl);

    Main_HasUpdate = !!(webupdate || apkupdate);
    Main_IsWebupdate = !apkupdate && !!webupdate;

    if (Main_HasUpdate) {
        Main_Log('[UPDATE] Update available! Main_IsWebupdate=' + Main_IsWebupdate);
        Main_WarnUpdate(Main_IsWebupdate);
    } else {
        var label = Main_getElementById('label_update');
        if (label) label.innerHTML = '';
        if (Main_isUpdateDialogVisible()) {
            Main_UpdateDialogTitle();
            OSInterface_showToast(STR_NO_UPDATES);
        }
    }

    Main_UpdateDialogSetTitle();
    if (Main_isUpdateDialogVisible()) Main_UpdateDialogSet();
}

function Main_WarnUpdate(web, skipShowUpdateDialog) {
    Main_innerHTML(
        'label_update',
        '<div style="vertical-align: middle; display: inline-block;"><i class="icon-' +
            (web ? 'globe' : 'play-1') +
            '" style="color: #FF2828;"></i></div><div style="vertical-align: middle; display: inline-block; color: #FF2828">' +
            STR_SPACE_HTML +
            (web ? STR_WEB_UPDATE_AVAILABLE : STR_UPDATE_AVAILABLE) +
            STR_UPDATE_CHECK_SIDE +
            '</div>'
    );

    if (Main_isUpdateDialogVisible()) {
        Main_UpdateDialogTitle();
    } else if (!Settings_value.update_show.defaultValue && !skipShowUpdateDialog) {
        Main_showUpdateDialog();
    } else if (!Main_update_show_toast && Settings_value.update_show.defaultValue === 1) {
        var updateString = (web ? STR_WEB_UPDATE_AVAILABLE : STR_UPDATE_AVAILABLE) + STR_UPDATE_CHECK_SIDE;

        if (Main_IsOn_OSInterface) {
            OSInterface_showToast(updateString);
        } else {
            Main_PlayMainShowWarning(updateString, 3000);
        }

        Main_update_show_toast = true;
    }
}

function Main_needUpdate(check_version) {
    var versionArray = check_version.split('.'),
        MajorVersion = versionArray[0] + '.' + versionArray[1],
        MinVersion = parseInt(versionArray[2]),
        needUpdate = parseFloat(MajorVersion) < parseFloat(version.VersionBase) || MinVersion < version.publishVersionCode;

    //Update so futures updates checks work
    version.VersionBase = MajorVersion;
    version.publishVersionCode = MinVersion;

    return needUpdate;
}

function Main_UpdateDialogSet() {
    if (!Main_Ischecking) {
        Main_UpdateDialogSetTitle();
    }

    Main_RemoveClass('update_dialog_upbutton', 'button_dialog_focused');
    Main_RemoveClass('update_dialog_changebutton', 'button_dialog_focused');
    Main_AddClass(!Main_UpdateCursor ? 'update_dialog_upbutton' : 'update_dialog_changebutton', 'button_dialog_focused');
}

function Main_UpdateDialogSetTitle() {
    Main_innerHTML('update_dialog_upbutton', Main_HasUpdate ? STR_UPDATE : STR_UPDATE_CHECK);
    Main_textContent('update_dialog_changebutton', STR_FULL_CHANGELOG);
}

function Main_isChangeDialogVisible() {
    return Main_ChangeDialogVisible;
}

function Main_showChangelogDialog() {
    Main_Changelog();
    Main_ChangeDialogVisible = true;
    Main_ShowElementWithEle(Main_about_dialog_div);
    Main_EventScreen('Changelog');
}

function Main_HideChangeDialog() {
    Main_HideElementWithEle(Main_about_dialog_div);
    Main_ChangeDialogVisible = false;
}

function Main_UpdateDialogKeyFun(event) {
    event.stopPropagation();

    switch (event.keyCode) {
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            if (Main_isChangeDialogVisible()) {
                Main_HideChangeDialog();
                Main_showUpdateDialog();
            } else {
                Main_HideUpdateDialog();
            }

            break;
        case KEY_RIGHT:
        case KEY_LEFT:
            Main_UpdateCursor = Main_UpdateCursor ^ 1;
            Main_UpdateDialogSet();
            break;
        case KEY_ENTER:
            Main_UpdateDialogKeyEnter();
            break;
        default:
            break;
    }
}

function Main_UpdateDialogKeyEnter() {
    Main_Log('[UPDATE] Main_UpdateDialogKeyEnter Main_HasUpdate=' + Main_HasUpdate + ' Main_IsWebupdate=' + Main_IsWebupdate + ' Main_UpdateCursor=' + Main_UpdateCursor);
    if (Main_isChangeDialogVisible()) {
        Main_HideChangeDialog();
        Main_HideUpdateDialog();
    } else if (Main_UpdateCursor) {
        Main_HideUpdateDialog(true);
        Main_showChangelogDialog();
    } else {
        if (Main_HasUpdate) {
            Main_values.IsUpDating = true;
            Main_SaveValues();

            if (Main_IsWebupdate) {
                Main_Log('[UPDATE] Web update detected, refreshing page');
                Main_HideElement('update_dialog');
                Main_showLoadDialog();
                Main_SaveHistoryItem();
                OSInterface_stopVideo();
                Main_hideScene1Doc();
                Main_hideScene2Doc();

                Main_RefreshPage();
            } else {
                Main_HideUpdateDialog(true);
                Main_showLoadDialog();
                var fromPlay = OSInterface_getInstallFromPLay();
                Main_Log('[UPDATE] APK update fromPlay=' + fromPlay + ' url=' + version.ApkUrl);

                OSInterface_showToast(fromPlay ? STR_UPDATE_PLAY : STR_UPDATE_START);

                OSInterface_UpdateAPK(fromPlay ? null : version.ApkUrl, STR_UPDATE_FAIL, STR_UPDATE_FAIL_DOWNLOAD);
            }
        } else {
            if (Main_Ischecking) return;
            Main_UpdateDialogStartCheck();
        }
    }
}

function Main_RefreshPage() {
    //delay to make sure all was saved OK
    Main_setTimeout(function () {
        OSInterface_CleanAndLoadUrl(OSInterface_mPageUrl() + '?v=' + version.WebTag);
    }, 250);
}

function Main_UpdateAPKComplete(success) {
    Main_Log('[UPDATE] Main_UpdateAPKComplete success=' + success);
    Main_HideLoadDialog();
    Main_values.IsUpDating = false;
    Main_SaveValues();
    // Main_UpdateDialogKeyEnter called Main_HideUpdateDialog(true), which kept
    // Main_UpdateDialogKeyFun bound. Always release it and restore screen focus
    // so the UI never deadlocks if the download fails or the installer is canceled.
    Main_PreventClick(false, Main_UpdateDialogKeyFun);
    if (Sidepannel_isShowingUserLive()) {
        Sidepannel_AddFocusLiveFeed(true);
    } else if (UserLiveFeed_isPreviewShowing()) {
        UserLiveFeed_FeedAddFocus(true, UserLiveFeed_FeedPosX);
    } else if (Main_isScene1DocVisible() && !Sidepannel_isShowingMenus()) {
        ScreenObj[Main_values.Main_Go].init_fun();
    }
    Main_Log('[UPDATE] Main_UpdateAPKComplete finished, IsUpDating=false');
}

function Main_UpdateDialogTitle() {
    var titleText = Main_HasUpdate ? (Main_IsWebupdate ? STR_WEB_UPDATE_AVAILABLE : STR_UPDATE_AVAILABLE) : STR_UPDATE_CHANGELOG;
    var subText = !Main_HasUpdate && Main_UpdateDialogLastCheck ? STR_UPDATE_LAST_CHECK + Main_UpdateDialogLastCheck : STR_UPDATE_LATEST;
    var versionText = version.VersionBase + '.' + version.publishVersionCode + ' - ' + version.WebVersion;
    var changelog = version.changelog && version.changelog.length ? version.changelog : [{ title: version.WebVersion, changes: [] }];

    var innerHtml =
        '<div class="changelog_header">' +
        '<div class="update_title_row">' +
        '<span class="update_icon_holder"><i class="icon-' +
        (Main_HasUpdate ? 'refresh' : 'globe') +
        '"></i></span>' +
        '<div class="changelog_title' +
        (Main_HasUpdate ? ' update_title_available' : '') +
        '">' +
        titleText +
        '</div></div>' +
        '<div class="changelog_sub">' +
        subText +
        ' <span class="update_version">' +
        versionText +
        '</span></div>' +
        '</div>' +
        '<div class="changelog_entry">' +
        '<div class="changelog_entry_title">' +
        changelog[0].title +
        '</div><ul class="changelog_list">';

    var len = changelog[0].changes.length,
        i = 0;

    for (i; i < len; i++) {
        innerHtml += '<li>' + changelog[0].changes[i] + '</li>';
    }
    innerHtml += '</ul></div>';

    Main_innerHTML('update_dialog_text', innerHtml);
}

function Main_UpdateDialogShowCheck() {
    Main_UpdateDialogStartCheck();
    Main_showUpdateDialog();
}

function Main_UpdateDialogStartCheck() {
    Main_UpdateCheckTimer = Main_clearTimeout(Main_UpdateCheckTimer);
    Main_Ischecking = true;
    Main_innerHTML('update_dialog_upbutton', STR_UPDATE_CHECKING);
    Main_CheckUpdate(true);
}

function Main_showUpdateDialog() {
    Main_UpdateDialogTitle();
    Main_PreventClick(true, Main_UpdateDialogKeyFun, true);
    Main_UpdateDialogSet();

    //Clear preveiw as it is on top of the view
    if (Sidepannel_isShowingUserLive()) {
        Sidepannel_RemoveFocusFeed();
        Sidepannel_UpdateThumbDiv();
    } else if (UserLiveFeed_isPreviewShowing() && Main_isScene2DocVisible()) {
        UserLiveFeed_FeedRemoveFocus(UserLiveFeed_FeedPosX);
    } else if (Screens_Isfocused()) {
        Screens_RemoveFocus(Main_values.Main_Go);
    }

    Main_ShowElement('update_dialog');
    Main_UpdateDialogVisible = true;

    Main_EventScreen('UpdateDialog');
}

function Main_HideUpdateDialog(preventFocus) {
    Main_UpdateCursor = 0;
    Main_HideElement('update_dialog');
    Main_UpdateDialogVisible = false;

    if (preventFocus) return;

    Main_PreventClick(false, Main_UpdateDialogKeyFun);

    if (Sidepannel_isShowingUserLive()) {
        Sidepannel_AddFocusLiveFeed(true);
    } else if (UserLiveFeed_isPreviewShowing()) {
        UserLiveFeed_FeedAddFocus(true, UserLiveFeed_FeedPosX);
    } else if (Main_isScene1DocVisible() && !Sidepannel_isShowingMenus()) {
        ScreenObj[Main_values.Main_Go].init_fun();
    }
}

function Main_isUpdateDialogVisible() {
    return Main_UpdateDialogVisible;
}

function Main_Changelog() {
    var STR_CHANGELOG_LINK = 'https://tinyurl.com/sttvchanges',
        innerHtml =
            '<div class="changelog_header">' +
            '<div class="changelog_title">' + STR_CHANGELOG + '</div>' +
            '<div class="changelog_sub">' + STR_CHANGELOG_SUMMARY + ' <span class="changelog_link">' + STR_CHANGELOG_LINK + '</span></div>' +
            '</div>',
        changelog = version.changelog;

    var i = 0;
    var len = changelog.length,
        j,
        lenj;

    for (i; i < len; i++) {
        innerHtml += '<div class="changelog_entry"><div class="changelog_entry_title">' + changelog[i].title + '</div><ul class="changelog_list">';

        lenj = changelog[i].changes.length;

        for (j = 0; j < lenj; j++) {
            innerHtml += '<li>' + changelog[i].changes[j] + '</li>';
        }
        innerHtml += '</ul></div>';
    }

    Main_innerHTML('dialog_changelod_text', innerHtml + '<div class="changelog_footer">' + STR_CLOSE_THIS3 + '</div>');
}

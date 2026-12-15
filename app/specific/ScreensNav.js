/*
 * SmartTwitchTV - Focus handling, key navigation and preview helpers
 * Split from Screens.js (behaviour unchanged, functions stay global).
 */

function Screens_handleKeyControlsEnter(key) {
    if (Main_CheckAccessibilityVisible()) {
        CheckAccessibilityWasVisible = true;
        Main_removeEventListener('keydown', Main_CheckAccessibilityKey);
        Main_HideElement('dialog_accessibility');
    } else {
        CheckAccessibilityWasVisible = false;
    }

    Main_HideWelcomeDialog();
    Main_HideControlsDialog();
    Main_HideAboutDialog();
    Main_removeEventListener('keydown', ScreenObj[key].key_controls);

    if (CheckAccessibilityWasVisible) Main_CheckAccessibilitySet();
    else {
        Main_addEventListener('keydown', ScreenObj[key].key_fun);
        if (ScreenObj[key].addFocus) Screens_addFocus(true, key);
        else ScreenObj[key].init_fun();
    }
}

function Screens_handleKeyControls(key, event) {
    //Main_Log('Screens_handleKeyControls ' + event.keyCode);

    switch (event.keyCode) {
        case KEY_ENTER:
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            Screens_handleKeyControlsEnter(key);
            break;
        default:
            break;
    }
}

function Screens_addFocus(forceScroll, key) {
    if (!ScreenObj[key]) return;
    if (ScreenObj[key].emptyContent) {
        if (ScreenObj[key].HasSwitches) {
            ScreenObj[key].posY = -1;
        } else {
            ScreenObj[key].key_exit(ScreenObj[key].emptyContent);
            return;
        }
    }

    if (ScreenObj[key].posY < 0) {
        Screens_addFocusFollow(key);

        if (!ScreenObj[key].emptyContent && key === Main_values.Main_Go && !Settings_isVisible()) {
            Main_CounterDialog(ScreenObj[key].posX, ScreenObj[key].posY + 1, ScreenObj[key].ColumnsCount, ScreenObj[key].itemsCount);
        }

        return;
    }

    //Load more as the data is getting used
    if (ScreenObj[key].data) {
        var ItemsLimitMax = ScreenObj[key].ItemsLimitMax ? ScreenObj[key].ItemsLimitMax : Main_ItemsLimitMax;

        if (
            (ScreenObj[key].posY &&
                ScreenObj[key].data_cursor + ItemsLimitMax > ScreenObj[key].data.length &&
                !ScreenObj[key].dataEnded &&
                !ScreenObj[key].loadingData) ||
            (!ScreenObj[key].dataEnded && ScreenObj[key].skippedCellLoadMore)
        ) {
            ScreenObj[key].skippedCellLoadMore = false;
            Screens_loadDataRequestStart(key);
        } else if (
            ScreenObj[key].posY + ScreenObj[key].ItemsReloadLimit > ScreenObj[key].itemsCount / ScreenObj[key].ColumnsCount &&
            ScreenObj[key].data_cursor < ScreenObj[key].data.length
        ) {
            ScreenObj[key].loadDataSuccess();
        }
    }

    ScreenObj[key].addrow(forceScroll, ScreenObj[key].posY, key);
}

function Screens_GetObj(key) {
    if (!ScreenObj[key]) return null;
    var obj_id = ScreenObj[key].posY + '_' + ScreenObj[key].posX;

    return Screens_GetObjId(obj_id, key);
}

function Screens_GetObjId(obj_id, key) {
    if (!ScreenObj[key] || !ScreenObj[key].DataObj[obj_id]) return null;
    return Main_Slice(ScreenObj[key].posY > -1 && ScreenObj[key].DataObj[obj_id].image ? [] : ScreenObj[key].DataObj[obj_id]);
}

function Screens_ObjNotNull(key) {
    if (!ScreenObj[key]) return false;
    return Boolean(ScreenObj[key].DataObj[ScreenObj[key].posY + '_' + ScreenObj[key].posX]);
}

function Screens_ObjNotNull_YX(key, y, x) {
    if (!ScreenObj[key]) return false;
    return Boolean(ScreenObj[key].DataObj[y + '_' + x]);
}

function Screens_addFocusChannel(forceScroll, key) {
    var y = ScreenObj[key].posY;

    if (Main_YchangeAddFocus(y) || forceScroll) {
        if (y > 1) {
            //Channels is a odd screen as thumb are small it need a minor workaround to get all working
            //TODO revise this for a simple implementation
            if (ScreenObj[key].Cells.length < 6) {
                if ((ScreenObj[key].Cells[y + 1] && y + 2 < ScreenObj[key].Cells.length) || ScreenObj[key].Cells.length === 4)
                    ScreenObj[key].ScrollDoc.style.transform = 'translateY(-' + ScreenObj[key].offsettop + 'em)';
                else if (ScreenObj[key].Cells.length > 3)
                    ScreenObj[key].ScrollDoc.style.transform = 'translateY(-' + ScreenObj[key].offsettop * 2 + 'em)';
            } else {
                if (ScreenObj[key].Cells[y + 2]) ScreenObj[key].ScrollDoc.style.transform = 'translateY(-' + ScreenObj[key].offsettop + 'em)';
                else ScreenObj[key].ScrollDoc.style.transform = 'translateY(-' + ScreenObj[key].offsettop * 2 + 'em)';
            }
        } else ScreenObj[key].ScrollDoc.style.transform = '';
    }
}

function Screens_addFocusVideo(forceScroll, key) {
    if (!ScreenObj[key]) return;
    var y = ScreenObj[key].posY;

    if (y < ScreenObj[key].visiblerows || forceScroll) {
        ScreenObj[key].tableDoc.style.transform = '';
    } else {
        ScreenObj[key].tableDoc.style.transform = 'translateY(-' + ((y - ScreenObj[key].visiblerows + 1) * ScreenObj[key].offsettop) + 'em)';
    }
}

function Screens_ChangeFocus(y, x, key) {
    if (!ScreenObj[key]) return;
    Screens_RemoveFocus(key);

    Screens_ClearAnimation(key);
    ScreenObj[key].posY += y;
    ScreenObj[key].posX = x;

    Screens_addFocus(false, key);
}

function Screens_RemoveFocus(key) {
    if (!ScreenObj[key] || !ScreenObj[key].itemsCount) return;

    var id = ScreenObj[key].posY + '_' + ScreenObj[key].posX;

    if (ScreenObj[key].posY > -1) {
        if (ScreenObj[key].screenType === 1 || ScreenObj[key].screenType === 2) {
            Screens_ResetPlaybackTime(key, id);
        }
        Main_removeFocus(id, ScreenObj[key].ids);
    } else if (ScreenObj[key].HasSwitches) {
        Screens_removeFocusFollow(key);
    }
}

function Screens_addFocusFollow(key) {
    if (!ScreenObj[key] || !ScreenObj[key].FirstRunEnd) return;

    if (ScreenObj[key].posX > ScreenObj[key].SwitchesIcons.length - 1) ScreenObj[key].posX = 0;
    else if (ScreenObj[key].posX < 0) ScreenObj[key].posX = ScreenObj[key].SwitchesIcons.length - 1;

    Main_AddClass(ScreenObj[key].ids[0] + '-1_' + ScreenObj[key].posX, 'stream_switch_focused');
    ScreenObj[key].focusPos = -1;
}

function Screens_removeFocusFollow(key) {
    if (!ScreenObj[key]) return;
    if (ScreenObj[key].posX > ScreenObj[key].SwitchesIcons.length - 1) {
        ScreenObj[key].posX = 0;
    } else if (ScreenObj[key].posX < 0) {
        ScreenObj[key].posX = ScreenObj[key].SwitchesIcons.length - 1;
    }

    Main_RemoveClass(ScreenObj[key].ids[0] + '-1_' + ScreenObj[key].posX, 'stream_switch_focused');
}

function Screens_BasicExit(before, key) {
    if (Main_isControlsDialogVisible()) Main_HideControlsDialog();
    else if (Main_isAboutDialogVisible()) Main_HideAboutDialog();
    else {
        if (ScreenObj[key] && before === ScreenObj[key].screen) Main_values.Main_Go = Main_Live;
        else Main_values.Main_Go = before;
        Screens_exit(key);
    }
}

function Screens_KeyUpDown(y, key) {
    if (!ScreenObj[key] || !ScreenObj[key].FirstRunEnd) return;

    //TODO improve this
    if (ScreenObj[key].HasSwitches && !ScreenObj[key].posY && y === -1 && !ScreenObj[key].emptyContent) {
        Main_removeFocus(ScreenObj[key].posY + '_' + ScreenObj[key].posX, ScreenObj[key].ids);
        Screens_ClearAnimation(key);
        ScreenObj[key].posY = -1;
        if (ScreenObj[key].posX > ScreenObj[key].SwitchesIcons.length - 1) ScreenObj[key].posX = 1;
        Screens_addFocusFollow(key);
    } else if (ScreenObj[key].HasSwitches && ScreenObj[key].posY === -1 && ScreenObj[key].DataObj['0_' + ScreenObj[key].posX]) {
        ScreenObj[key].posY = 0;
        Screens_addFocus(false, key);
        Screens_removeFocusFollow(key);
    } else {
        var i = 0;

        for (i; i < ScreenObj[key].ColumnsCount; i++) {
            if (ScreenObj[key].DataObj[ScreenObj[key].posY + y + '_' + (ScreenObj[key].posX - i)]) {
                Screens_ChangeFocus(y, ScreenObj[key].posX - i, key);
                return;
            }
        }
    }
}

function Screens_KeyLeftRight(y, x, key) {
    if (!ScreenObj[key] || !ScreenObj[key].FirstRunEnd) return;

    if (ScreenObj[key].HasSwitches && ScreenObj[key].posY === -1) {
        ScreenObj[key].posY = -1;
        Screens_removeFocusFollow(key);
        ScreenObj[key].posX += !x ? 1 : -1;
        Screens_addFocusFollow(key);
    } else if (ScreenObj[key].DataObj[ScreenObj[key].posY + '_' + (ScreenObj[key].posX + y)]) {
        Screens_ChangeFocus(0, ScreenObj[key].posX + y, key);
    } else if (ScreenObj[key].DataObj[ScreenObj[key].posY + y + '_' + x]) {
        Screens_ChangeFocus(y, x, key);
    }
}

function Screens_OpenSidePanel(forceFeed, key) {
    if (!ScreenObj[key]) return;
    Screens_RemoveAllFocus(key);
    if (Main_values.Main_Go === Main_aGame) {
        Main_values.Main_OldGameSelected = Main_values.Main_gameSelected_id;
    }
    Screens_ClearAnimation(key);
    Main_removeEventListener('keydown', ScreenObj[key].key_fun);
    Sidepannel_Start(ScreenObj[key].key_fun, forceFeed);
}

function Screens_RemoveAllFocus(key) {
    if (!ScreenObj[key]) return;
    if (Screens_ObjNotNull(key) && ScreenObj[key].FirstRunEnd) {
        Main_removeFocus(ScreenObj[key].posY + '_' + ScreenObj[key].posX, ScreenObj[key].ids);
    } else if (ScreenObj[key].posY < 0) {
        Screens_removeFocusFollow(key);
        ScreenObj[key].posY = 0;
        ScreenObj[key].posX = 0;
    }
}

function Screens_KeyEnterHold(key) {
    if (!ScreenObj[key]) return;

    if (ScreenObj[key].screenType < 3 && ScreenObj[key].posY > -1) {
        var data = Screens_GetObj(key);
        if (data && data.length) {
            Screens_clear = true;
            Main_clearTimeout(Screens_KeyEnterID);
            Main_removeEventListener('keyup', ScreenObj[key].key_up);
            Screens_LoadPreviewSTop(true);
            if (Screens_OpenChannelData(data, ScreenObj[key].screenType)) return;
        }

        // Nothing to open: restore the normal controls without reloading.
        Screens_clear = false;
        Main_removeEventListener('keyup', ScreenObj[key].key_up);
        Main_addEventListener('keydown', ScreenObj[key].key_fun);
        return;
    }

    Main_ReloadScreen();
}

function Screens_handleKeyUp(key, e) {
    console.log('Screens_handleKeyUp e.keyCode ' + e.keyCode + ' key ' + key + ' posX=' + (ScreenObj[key] ? ScreenObj[key].posX : 'null') + ' Screens_clear=' + Screens_clear);
    if (!ScreenObj[key]) return;

    if (e.keyCode === KEY_ENTER) {
        Screens_handleKeyUpClear(key);
        if (!Screens_clear) {
            ScreenObj[key].key_play();
        }
    } else if (e.keyCode === KEY_LEFT) {
        Screens_ThumbOptionCanKeyLeft = true;

        Main_clearTimeout(Screens_KeyEnterID);
        Main_removeEventListener('keyup', ScreenObj[key].key_up);

        if (!Screens_clear) {
            if (!ScreenObj[key].posX) {
                console.log('Screens_handleKeyUp: Opening SidePanel, key=' + key);
                Screens_OpenSidePanel(false, key);
            }
            else {
                Screens_KeyLeftRight(-1, ScreenObj[key].ColumnsCount - 1, key);
                Main_addEventListener('keydown', ScreenObj[key].key_fun);
            }
        } else {
            console.log('Screens_handleKeyUp: Screens_clear is true, skipping');
        }
    }
    Screens_handleKeyUpIsClear = true;
}

function Screens_handleKeyUpClear(key) {
    if (!ScreenObj[key]) return;
    Main_clearTimeout(Screens_KeyEnterID);
    Main_removeEventListener('keyup', ScreenObj[key].key_up);
    Main_addEventListener('keydown', ScreenObj[key].key_fun);
}

function Screens_handleKeyUpAnimationFast() {
    Screens_ChangeFocusAnimationFast = false;
    Sidepannel_ChangeFocusAnimationFast = false;
    UserLiveFeed_ChangeFocusAnimationFast = false;
}

function Screens_keyRight(key) {
    if (!ScreenObj[key] || !ScreenObj[key].FirstRunEnd) return;

    //Prevent scroll too fast out of ScreenObj[key].Cells.length
    //here (ScreenObj[key].posY + 3) the 3 is 1 bigger then the 2 in Screens_addrow*Down (ScreenObj[key].Cells[y + 2])
    if (
        ScreenObj[key].dataEnded ||
        ScreenObj[key].posX < ScreenObj[key].ColumnsCount - 1 ||
        ScreenObj[key].Cells.length - 1 >= ScreenObj[key].posY + 1
    ) {
        if (ScreenObj[key].posX === ScreenObj[key].ColumnsCount - 1) {
            if (Screens_ChangeFocusAnimationFinished) Screens_KeyLeftRight(1, 0, key);
        } else Screens_KeyLeftRight(1, 0, key);
    } else Screens_addFocus(true, key);
}

function Screens_KeyUpDownClick(key, y) {
    if (!ScreenObj[key]) return;
    if (y > 0) {
        if (Screens_ChangeFocusAnimationFinished) Screens_KeyUpDown(y, key);
    } else {
        //Prevent scroll too fast out of ScreenObj[key].Cells.length
        //here (ScreenObj[key].posY + 3) the 3 is 1 bigger then the 2 in Screens_addrow*Down (ScreenObj[key].Cells[y + 2])

        if (
            ScreenObj[key].dataEnded ||
            ScreenObj[key].Cells.length - 1 >= ScreenObj[key].posY + 1 || //banner or mid row
            ScreenObj[key].Cells[ScreenObj[key].posY + y] || //Last row and Cell len less then ItemsLimit
            (ScreenObj[key].itemsCount && ScreenObj[key].HasSwitches && ScreenObj[key].posY > -1)
        ) {
            if (Screens_ChangeFocusAnimationFinished) Screens_KeyUpDown(y, key);
        } else {
            Screens_addFocus(true, key);
        }
    }
}

function Screens_handleKeyDown(key, event) {
    //Main_Log('Screens_handleKeyDown ' + event.keyCode + ' key ' + key);
    if (!ScreenObj[key] || Main_CantClick()) return;

    Main_keyClickDelayStart();

    switch (event.keyCode) {
        case KEY_MEDIA_REWIND:
        case KEY_PG_UP:
            //TODO improve this pg up and down so many unnecessary ifs
            if (ScreenObj[key].key_pgUp) {
                Screens_RemoveAllFocus(key);

                if (ScreenObj[key].screen === Main_Blocked) {
                    Sidepannel_Go(Main_History[Main_values.HistoryPos]);
                } else if (
                    ScreenObj[key].screen === Main_aGame ||
                    ScreenObj[key].screen === Main_AGameVod ||
                    ScreenObj[key].screen === Main_AGameClip
                ) {
                    ScreenObj[key].gameSelected_IdBefore = ScreenObj[key].gameSelected_Id;

                    if (Main_values.Main_BeforeAgame === Main_usergames) {
                        ScreenObj[key].IsOpen = Main_usergames;
                        Sidepannel_Go(Main_UserLive);
                    } else {
                        ScreenObj[key].IsOpen = Main_games;
                        Sidepannel_Go(Main_Featured);
                    }
                } else Sidepannel_Go(ScreenObj[key].key_pgUp);
            }
            break;
        case KEY_MEDIA_FAST_FORWARD:
        case KEY_PG_DOWN:
            if (ScreenObj[key].key_pgDown) {
                Screens_RemoveAllFocus(key);

                if (ScreenObj[key].screen === Main_UserChannels) {
                    Sidepannel_Go(Main_History[Main_values.HistoryPos]);
                } else if (
                    ScreenObj[key].screen === Main_aGame ||
                    ScreenObj[key].screen === Main_AGameVod ||
                    ScreenObj[key].screen === Main_AGameClip
                ) {
                    ScreenObj[key].gameSelected_IdBefore = ScreenObj[key].gameSelected_Id;

                    if (Main_values.Main_BeforeAgame === Main_usergames) {
                        ScreenObj[key].IsOpen = Main_usergames;
                        Sidepannel_Go(Main_UserChannels);
                    } else {
                        ScreenObj[key].IsOpen = Main_games;
                        Sidepannel_Go(Main_Vod);
                    }
                } else Sidepannel_Go(ScreenObj[key].key_pgDown);
            }
            break;
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            ScreenObj[key].IsOpen = 0;
            ScreenObj[key].key_exit();
            break;
        case KEY_LEFT:
            console.log('Screens_handleKeyDown KEY_LEFT key=' + key + ' posX=' + (ScreenObj[key] ? ScreenObj[key].posX : 'null') + ' Screens_clear=' + Screens_clear);
            Screens_ThumbOptionCanKeyLeft = false;
            Screens_handleKeyUpIsClear = false;
            Screens_clear = false;

            Main_removeEventListener('keydown', ScreenObj[key].key_fun);
            Main_addEventListener('keyup', ScreenObj[key].key_up);

            Screens_KeyEnterID = Main_setTimeout(
                function () {
                    Screens_ThumbOptionStart(key);
                },
                Screens_KeyUptimeout,
                Screens_KeyEnterID
            );
            break;
        case KEY_RIGHT:
            Screens_keyRight(key);
            break;
        case KEY_UP:
            Screens_KeyUpDownClick(key, -1);
            break;
        case KEY_DOWN:
            Screens_KeyUpDownClick(key, 1);
            break;
        case KEY_NUMPAD_1:
        case KEY_1:
        case KEY_PLAY:
        case KEY_PLAYPAUSE:
        case KEY_KEYBOARD_SPACE:
        case KEY_MEDIA_PREVIOUS:
            ScreenObj[key].key_play();
            break;
        case KEY_ENTER:
            Main_removeEventListener('keydown', ScreenObj[key].key_fun);
            Main_addEventListener('keyup', ScreenObj[key].key_up);
            Screens_clear = false;
            Screens_KeyEnterID = Main_setTimeout(
                function () {
                    Screens_KeyEnterHold(key);
                },
                Screens_KeyUptimeout,
                Screens_KeyEnterID
            );
            break;
        case KEY_MEDIA_NEXT:
        case KEY_NUMPAD_2:
        case KEY_2:
            Main_ReloadScreen();
            break;
        case KEY_PAUSE: //key s
        case KEY_NUMPAD_6:
        case KEY_6:
            Screens_RemoveFocus(key);
            Main_showSettings();
            break;
        case KEY_A:
        case KEY_NUMPAD_7:
        case KEY_7:
            Screens_RemoveFocus(key);
            Main_showAboutDialog(ScreenObj[key].key_fun, ScreenObj[key].key_controls);
            break;
        case KEY_C:
        case KEY_NUMPAD_8:
        case KEY_8:
            Screens_RemoveFocus(key);
            Main_showControlsDialog(ScreenObj[key].key_fun, ScreenObj[key].key_controls);
            break;
        case KEY_E:
        case KEY_NUMPAD_9:
        case KEY_9:
            if (Main_IsOn_OSInterface) {
                Screens_RemoveFocus(key);
                Main_removeEventListener('keydown', ScreenObj[key].key_fun);
                Main_showExitDialog();
            } else {
                requestFullScreen();
            }
            break;
        case KEY_NUMPAD_0:
        case KEY_0:
        case KEY_U:
            Screens_RemoveFocus(key);
            Main_UpdateDialogShowCheck();
            break;
        case KEY_NUMPAD_3:
        case KEY_3:
            var UserIsSet = AddUser_UserIsSet();
            Screens_OpenSidePanel(UserIsSet, key);
            if (!UserIsSet) {
                Main_showWarningDialog(STR_NOKUSER_WARNING, 2000);
            }
            break;
        case KEY_T:
            Screens_ThumbOptionStart(key);
            break;
        default:
            break;
    }
}

function Screens_IsDivFocused(key) {
    return ScreenObj[key].posY + '_' + ScreenObj[key].posX === ScreenObj[key].focusPos;
}

function Screens_Isfocused() {
    return Screens_IsDivFocused(Main_values.Main_Go) && Main_isScene1DocVisible();
}

//TODO add screen.isInuse prop to adress this fun use
function Screens_IsInUse(key) {
    return (
        key === Main_values.Main_Go &&
        Main_isScene1DocVisible() &&
        !Sidepannel_isShowingUserLive() &&
        !Sidepannel_isShowingMenus() &&
        !Settings_isVisible() &&
        !Main_isUpdateDialogVisible() &&
        !Main_isChangeDialogVisible()
    );
}

/*
 * SmartTwitchTV - History screen, delete dialog and row updates
 * Split from Screens.js (behaviour unchanged, functions stay global).
 */

function Screens_histStart(key, click) {
    if (!ScreenObj[key]) return;
    ScreenObj[key].sethistDialog();
    Main_textContent('dialog_hist_text_end', click ? STR_THUMB_OPTIONS_CLICK : STR_THUMB_OPTIONS_KEY);
    Main_ShowElement('dialog_hist_setting');
    Main_removeEventListener('keydown', ScreenObj[key].key_fun);
    Main_addEventListener('keydown', ScreenObj[key].key_hist);
}

function Screens_histDialogHide(Update, key) {
    if (!ScreenObj[key]) return;
    Screens_histRemoveFocus(ScreenObj[key].histPosY, 'hist');

    Main_removeEventListener('keydown', ScreenObj[key].key_hist);
    Main_addEventListener('keydown', ScreenObj[key].key_fun);
    Main_HideElement('dialog_hist_setting');

    if (Update) {
        if (ScreenObj[key].histPosY === 2) {
            Screens_DeleteDialogAll = true;
            Screens_showDeleteDialog(STR_DELETE_SURE + ScreenObj[key].history_Type() + STR_SPACE_HTML + STR_HISTORY + '?', key);
        } else if (ScreenObj[key].histPosX[0] !== ScreenObj[key].histPosXTemp[0]) {
            ScreenObj[key].label_init();
            Main_ReloadScreen();
        }
    } else {
        ScreenObj[key].histPosX = Main_Slice(ScreenObj[key].histPosXTemp);
        Main_setItem(ScreenObj[key].histPosXName, JSON.stringify(ScreenObj[key].histPosX));
    }
    ScreenObj[key].histPosY = 0;
    Screens_histAddFocus(0, key);
}

function Screens_showDeleteDialog(text, key) {
    if (!ScreenObj[key]) return;
    Main_innerHTML('main_dialog_remove', text);
    Main_ShowElementWithEle(Screens_dialog_thumb_delete_div);
    Main_removeEventListener('keydown', ScreenObj[key].key_fun);
    Main_addEventListener('keydown', ScreenObj[key].key_histdelete);
    Screens_setRemoveDialog(key);
}

function Screens_setRemoveDialog(key) {
    Users_RemoveDialogID = Main_setTimeout(
        function () {
            Screens_HideRemoveDialog(key);
        },
        Screens_DialogHideTimout,
        Users_RemoveDialogID
    );
}

function Screens_HideRemoveDialog(key) {
    if (!ScreenObj[key]) return;
    Users_clearRemoveDialog();
    Main_removeEventListener('keydown', ScreenObj[key].key_histdelete);
    Main_addEventListener('keydown', ScreenObj[key].key_fun);
    Main_HideElementWithEle(Screens_dialog_thumb_delete_div);
    Users_RemoveCursor = 0;
    Users_UserCursorSet();
    Users_RemoveCursorSet();
    Screens_LoadPreview(key);
}

function Screens_histDeleteKeyEnter(key) {
    var temp = Users_RemoveCursor;
    Screens_HideRemoveDialog(key);
    if (temp) {
        Screens_histDelete(key);
    }
}

function Screens_histDeleteKeyDown(key, event) {
    //Main_Log('ScreenObj[key].key_histdelete ' + event.keyCode);

    switch (event.keyCode) {
        case KEY_LEFT:
            Users_RemoveCursor--;
            if (Users_RemoveCursor < 0) Users_RemoveCursor = 1;
            Users_RemoveCursorSet();
            Users_clearRemoveDialog();
            Screens_setRemoveDialog(key);
            break;
        case KEY_RIGHT:
            Users_RemoveCursor++;
            if (Users_RemoveCursor > 1) Users_RemoveCursor = 0;
            Users_RemoveCursorSet();
            Users_clearRemoveDialog();
            Screens_setRemoveDialog(key);
            break;
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            Users_RemoveCursor = 0;
        /* falls through */
        case KEY_ENTER:
            Screens_histDeleteKeyEnter(key);
            break;
        default:
            break;
    }
}

function Screens_histDelete(key) {
    var type = ScreenObj[key].Type;

    if (Screens_DeleteDialogAll) {
        Screens_addAllToDelete(JSON.parse(JSON.stringify(Main_values_History_data[AddUser_UsernameArray[0].id][type])), type);

        Main_values_History_data[AddUser_UsernameArray[0].id][type] = [];

        Main_setHistoryItem();
        Main_ReloadScreen();
    } else {
        var index = Main_history_Exist(type, Screens_values_Play_data[7]);

        if (index > -1) {
            Screens_deleteFromHistory(type, Main_values_History_data[AddUser_UsernameArray[0].id][type], index, 1);
            Main_setHistoryItem();
        }

        Screens_deleteUpdateRows(key);
    }

    GDriveBackup();
}

function Screens_deleteFromHistory(type, array, index, position) {
    Screens_checkDeleteObj();

    var value = JSON.parse(JSON.stringify(array[index]));

    Screens_addToDelete(value, type);
    array.splice(index, position);
}

function Screens_addAllToDelete(array, type) {
    Screens_checkDeleteObj();

    var index = 0,
        len = array.length;

    for (index; index < len; index++) {
        Screens_addToDelete(array[index], type);
    }
}

function Screens_checkDeleteObj() {
    if (!Main_values_History_data[AddUser_UsernameArray[0].id].deleted) {
        Main_values_History_data[AddUser_UsernameArray[0].id].deleted = {
            live: {},
            vod: {},
            clip: {}
        };
    }
}

function Screens_addToDelete(value, type) {
    Main_values_History_data[AddUser_UsernameArray[0].id].deleted[type][value.id] = value;
    Main_values_History_data[AddUser_UsernameArray[0].id].deleted[type][value.id].date = new Date().getTime();
}

// Not an ideal way to delete a thumbnail
// The app UI wasn't designed to account for deleted
// Does this is very complicated
//TODO on future UI improve update this
function Screens_deleteUpdateRows(key) {
    if (!ScreenObj[key]) return;
    var i = ScreenObj[key].posY,
        removeId = i + '_' + ScreenObj[key].posX;

    //Remove deleted element and lower items counter
    Main_getElementById(ScreenObj[key].ids[3] + removeId).remove();
    ScreenObj[key].itemsCount--;

    //If deleted all, reload the screen
    if (!ScreenObj[key].itemsCount) {
        Main_ReloadScreen();
        return;
    }

    //If we are on the last cell just move the thumbs
    if (!ScreenObj[key].Cells[i + 1]) {
        Screens_deleteUpdateRowsFor(i, key);
    } else {
        Screens_deleteAppendNext(i + 1, i, key);
        var len_i = ScreenObj[key].row_id;

        for (i; i <= len_i; i++) {
            if (ScreenObj[key].Cells[i]) {
                Screens_deleteUpdateRowsFor(i, key);
            }
        }
    }

    var lastCellPos = ScreenObj[key].Cells.length - 1;
    if (ScreenObj[key].Cells[lastCellPos] && !ScreenObj[key].Cells[lastCellPos].childNodes.length) {
        //If the last cell ends up empty clean it
        ScreenObj[key].Cells[lastCellPos].remove();
        ScreenObj[key].row_id--;
        ScreenObj[key].Cells.pop();
        ScreenObj[key].tempHtml = [];
        ScreenObj[key].column_id = 0;
    } else {
        //else Update tempHtml to avoid empty position in the cell
        var cellNodes = ScreenObj[key].Cells[lastCellPos].childNodes,
            x = 0,
            len_x = cellNodes.length;

        ScreenObj[key].tempHtml = [];

        for (x; x < len_x; x++) {
            ScreenObj[key].tempHtml.push(cellNodes[x].outerHTML);
        }

        //Update column_id position
        ScreenObj[key].column_id = ScreenObj[key].tempHtml.length;

        //Update row_id in relation to current row id, as this isn't full yet
        if (ScreenObj[key].column_id < ScreenObj[key].ColumnsCount && len_x) {
            var idArray = cellNodes[0].id.split('_');
            ScreenObj[key].row_id = parseInt(idArray[idArray.length - 2]);
        }
    }

    //Delete the last obj position after moving all div and objData,
    //to avoid duplication and issues with Screens_ObjNotNull
    var lastKey = Object.keys(ScreenObj[key].DataObj).pop();
    delete ScreenObj[key].DataObj[lastKey];

    //If obj exists just refresh focus, else move one to the left
    if (Screens_ObjNotNull(key)) {
        Screens_addFocus(true, key);
    } else {
        Screens_KeyLeftRight(-1, ScreenObj[key].ColumnsCount - 1, key);
    }

    if (!ScreenObj[key].Cells[ScreenObj[key].posY + 1] && ScreenObj[key].posY > 1) {
        //Force refocus of the screen and add missing rows

        if (ScreenObj[key].screenType === 4) {
            //channel screen
            ScreenObj[key].addrow(true, ScreenObj[key].posY - 2, key, true);
        } else {
            //other screens
            ScreenObj[key].addrow(true, ScreenObj[key].posY - 1, key, true);
        }
    } else if (!ScreenObj[key].Cells[ScreenObj[key].posY + 1]) {
        //Force screen focus position
        ScreenObj[key].ScrollDoc.style.transform = '';
    }
}

function Screens_deleteUpdateRowsFor(i, key) {
    if (!ScreenObj[key] || !ScreenObj[key].Cells[i]) return;
    var cellNodes = ScreenObj[key].Cells[i].childNodes,
        len_j = cellNodes.length,
        j = 0,
        id,
        idArray;

    for (j; j < len_j; j++) {
        id = i + '_' + j;

        if (cellNodes[j].id) {
            //Fix the Id of it childNodes
            idArray = Screens_deleteUpdateFixId(cellNodes[j], id);

            //Set current DataObj to next
            Screens_deleteUpdateMoveObj(idArray, key, id);

            //Fix the Id of all child nodes of current elements that have an Id
            Screens_deleteUpdateSubNodes(cellNodes[j], id);
        }
    }

    //After the loop run if we have an empty thumb on next and if the "next next" is available and non empty use it
    var nextPos = i + 2,
        currPos = i + 1;
    if (
        ScreenObj[key].Cells[currPos] &&
        ScreenObj[key].Cells[currPos].childNodes.length < ScreenObj[key].ColumnsCount &&
        ScreenObj[key].Cells[nextPos] &&
        ScreenObj[key].Cells[nextPos].childNodes.length
    ) {
        Screens_deleteAppendNext(nextPos, currPos, key);
    }

    return j;
}

function Screens_deleteAppendNext(nextPos, currPos, key) {
    if (!ScreenObj[key] || !ScreenObj[key].Cells[nextPos] || !ScreenObj[key].Cells[currPos]) return;
    var nextDiv = ScreenObj[key].Cells[nextPos].childNodes;
    ScreenObj[key].Cells[currPos].appendChild(nextDiv[0]);
}

function Screens_deleteUpdateFixId(div, id) {
    var idArray = div.id.split('_');
    div.id = idArray.slice(0, -2).join('_') + '_' + id;
    return idArray;
}

function Screens_deleteUpdateMoveObj(idArray, key, id) {
    if (!ScreenObj[key]) return;
    var nextId = idArray[idArray.length - 2] + '_' + idArray[idArray.length - 1],
        nextObj = ScreenObj[key].DataObj[nextId];

    ScreenObj[key].DataObj[id] = nextObj;
}

function Screens_deleteUpdateSubNodes(div, id) {
    var divNodes = div.querySelectorAll('[id]'),
        x = 0,
        len_x = divNodes.length;

    for (x; x < len_x; x++) {
        if (divNodes[x].id) {
            Screens_deleteUpdateFixId(divNodes[x], id);
        }
    }
}

function Screens_histAddFocus(divPos, key) {
    Main_AddClass('dialog_hist_setting_' + divPos, 'settings_div_focus');
    Main_AddClass('dialog_hist_val_' + divPos, 'settings_value_focus');
    Screens_histSetArrow(key);
}

function Screens_histRemoveFocus(divPos, dialog) {
    Main_RemoveClass('dialog_' + dialog + '_setting_' + divPos, 'settings_div_focus');
    Main_RemoveClass('dialog_' + dialog + '_val_' + divPos, 'settings_value_focus');
    Main_SetStyleById('dialog_' + dialog + '_left_' + divPos, 'opacity', '0');
    Main_SetStyleById('dialog_' + dialog + '_right_' + divPos, 'opacity', '0');
}

function Screens_histSetArrow(key) {
    Screens_histArrow(
        'hist',
        ScreenObj[key].histPosX[ScreenObj[key].histPosY],
        ScreenObj[key].histArrays[ScreenObj[key].histPosY].length,
        ScreenObj[key].histArrays[ScreenObj[key].histPosY][ScreenObj[key].histPosX[ScreenObj[key].histPosY]],
        ScreenObj[key].histPosY
    );

    Main_setItem(ScreenObj[key].histPosXName, JSON.stringify(ScreenObj[key].histPosX));
}

function Screens_histArrow(dialog, pos, maxValue, text, divPos) {
    Main_innerHTML('dialog_' + dialog + '_val_' + divPos, text);

    if (maxValue === 1) {
        Main_SetStyleById('dialog_' + dialog + '_left_' + divPos, 'opacity', '0');
        Main_SetStyleById('dialog_' + dialog + '_right_' + divPos, 'opacity', '0');
    } else if (!pos) {
        Main_SetStyleById('dialog_' + dialog + '_left_' + divPos, 'opacity', '0.2');
        Main_SetStyleById('dialog_' + dialog + '_right_' + divPos, 'opacity', '1');
    } else if (pos === maxValue - 1) {
        Main_SetStyleById('dialog_' + dialog + '_left_' + divPos, 'opacity', '1');
        Main_SetStyleById('dialog_' + dialog + '_right_' + divPos, 'opacity', '0.2');
    } else {
        Main_SetStyleById('dialog_' + dialog + '_left_' + divPos, 'opacity', '1');
        Main_SetStyleById('dialog_' + dialog + '_right_' + divPos, 'opacity', '1');
    }
}

function Screens_histhandleKeyLeft(key) {
    ScreenObj[key].histPosX[ScreenObj[key].histPosY]--;
    if (ScreenObj[key].histPosX[ScreenObj[key].histPosY] < 0) ScreenObj[key].histPosX[ScreenObj[key].histPosY] = 0;
    else Screens_histSetArrow(key);
}

function Screens_histhandleKeyRight(key) {
    ScreenObj[key].histPosX[ScreenObj[key].histPosY]++;
    if (ScreenObj[key].histPosX[ScreenObj[key].histPosY] > ScreenObj[key].histArrays[ScreenObj[key].histPosY].length - 1)
        ScreenObj[key].histPosX[ScreenObj[key].histPosY] = ScreenObj[key].histArrays[ScreenObj[key].histPosY].length - 1;
    else Screens_histSetArrow(key);
}

function Screens_histhandleKeyDown(key, event) {
    //Main_Log('ScreenObj[key].key_hist ' + event.keyCode);

    switch (event.keyCode) {
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            Screens_histDialogHide(false, key);
            break;
        case KEY_LEFT:
            Screens_histhandleKeyLeft(key);
            break;
        case KEY_RIGHT:
            Screens_histhandleKeyRight(key);
            break;
        case KEY_UP:
            ScreenObj[key].histPosY--;
            if (ScreenObj[key].histPosY < 0) ScreenObj[key].histPosY = 0;
            else {
                Screens_histRemoveFocus(ScreenObj[key].histPosY + 1, 'hist');
                Screens_histAddFocus(ScreenObj[key].histPosY, key);
            }
            break;
        case KEY_DOWN:
            ScreenObj[key].histPosY++;
            if (ScreenObj[key].histPosY > ScreenObj[key].histArrays.length - 1) ScreenObj[key].histPosY = ScreenObj[key].histArrays.length - 1;
            else {
                Screens_histRemoveFocus(ScreenObj[key].histPosY - 1, 'hist');
                Screens_histAddFocus(ScreenObj[key].histPosY, key);
            }
            break;
        case KEY_ENTER:
            Screens_histDialogHide(true, key);
            break;
        default:
            break;
    }
}

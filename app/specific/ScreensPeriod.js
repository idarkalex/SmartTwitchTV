/*
 * SmartTwitchTV - Period/time dialog and date helpers
 * Split from Screens.js (behaviour unchanged, functions stay global).
 */

function Screens_UpdateSince(key) {
    var id = ScreenObj[key].posY + '_' + ScreenObj[key].posX;

    if (
        Main_isStopped ||
        !Screens_IsInUse(key) ||
        !Screens_IsDivFocused(key) ||
        !ScreenObj[key].Cells[ScreenObj[key].posY] ||
        ScreenObj[key].DataObj[id].image
    ) {
        return;
    }

    if (Screens_ObjNotNull(key)) {
        var data = Screens_GetObj(key);

        if (ScreenObj[key].screen === Main_HistoryLive) {
            var index = Main_history_Exist('live', data[7]);
            if (index > -1) {
                var ArrayPos = Main_values_History_data[AddUser_UsernameArray[0].id].live[index];

                if (!ArrayPos.forceVod) {
                    Main_textContent(ScreenObj[key].ids[9] + id, STR_SINCE + Play_streamLiveAtWitDate(new Date().getTime(), data[12]));
                }
            }
        } else {
            Main_textContent(ScreenObj[key].ids[9] + id, STR_SINCE + Play_streamLiveAtWitDate(new Date().getTime(), data[12]));
        }
    }

    Screens_UpdateSinceId = Main_setTimeout(
        function () {
            Screens_UpdateSince(key);
        },
        1000,
        Screens_UpdateSinceId
    );
}

function Screens_UpdateLiveHistoryUntil(Vod_Id, time) {
    if (ScreenObj[Main_HistoryLive].Cells && ScreenObj[Main_HistoryLive].Cells.length && Vod_Id) {
        var id,
            i = 0,
            len = ScreenObj[Main_HistoryLive].data.length,
            arrayPos;

        Vod_Id = Vod_Id.toString();

        for (i; i < len; i++) {
            arrayPos = ScreenObj[Main_HistoryLive].data[i];

            if (arrayPos && arrayPos.vodid && arrayPos.vodid.toString() === Vod_Id) {
                var y = parseInt(i / ScreenObj[Main_HistoryLive].ColumnsCount),
                    x = parseInt(i - y * ScreenObj[Main_HistoryLive].ColumnsCount);

                id = y + '_' + x;

                Main_textContent(ScreenObj[Main_HistoryLive].ids[7] + id, Play_timeMs(time));
                break;
            }
        }
    }

    Screens_UpdateVodHistoryUntil(Vod_Id, time);
}

function Screens_UpdateVodHistoryUntil(Vod_Id, time) {
    if (ScreenObj[Main_HistoryVod].Cells && ScreenObj[Main_HistoryVod].Cells.length && Vod_Id) {
        var id,
            i = 0,
            len = ScreenObj[Main_HistoryVod].data.length,
            arrayPos;

        Vod_Id = Vod_Id.toString();

        for (i; i < len; i++) {
            arrayPos = ScreenObj[Main_HistoryVod].data[i];

            if (arrayPos && arrayPos.id && arrayPos.id.toString() === Vod_Id) {
                var y = parseInt(i / ScreenObj[Main_HistoryVod].ColumnsCount),
                    x = parseInt(i - y * ScreenObj[Main_HistoryVod].ColumnsCount);

                id = y + '_' + x;

                Main_textContent(ScreenObj[Main_HistoryVod].ids[9] + id, Play_timeMs(time));
                break;
            }
        }
    }
}

function Screens_setOffset(pos, y, key) {
    if (!ScreenObj[key].offsettop || ScreenObj[key].offsettopFontsize !== Settings_Obj_default('global_font_offset')) {
        pos = !y ? y + pos : y;
        if (ScreenObj[key].Cells[pos]) {
            ScreenObj[key].offsettop =
                (Main_getElementById(ScreenObj[key].ids[6] + pos).offsetHeight + Main_getElementById(ScreenObj[key].ids[0] + pos + '_0').offsetTop) /
                BodyfontSize;
        } else ScreenObj[key].offsettop = 1;

        ScreenObj[key].offsettopFontsize = Settings_Obj_default('global_font_offset');
    }
}

function Screens_PeriodStart(key) {
    if (!ScreenObj[key]) return;
    Screens_setPeriodDialog(key);
    Main_ShowElement('dialog_period');
    Main_removeEventListener('keydown', ScreenObj[key].key_fun);
    Main_addEventListener('keydown', ScreenObj[key].key_period);
}

function Screens_SetPeriodDialogId(key) {
    Screens_PeriodDialogID = Main_setTimeout(
        function () {
            Screens_PeriodDialogHide(key);
        },
        Screens_DialogHideTimout,
        Screens_PeriodDialogID
    );
}

function Screens_setPeriodDialog(key) {
    Screens_PeriodDialogPos = ScreenObj[key].periodPos;
    Screens_PeriodAddFocus(Screens_PeriodDialogPos);
    Screens_SetPeriodDialogId(key);
}

function Screens_PeriodDialogHide(key) {
    if (!ScreenObj[key]) return;
    Main_clearTimeout(Screens_PeriodDialogID);
    Screens_PeriodRemoveFocus(Screens_PeriodDialogPos);
    Main_removeEventListener('keydown', ScreenObj[key].key_period);
    Main_addEventListener('keydown', ScreenObj[key].key_fun);
    Main_HideElement('dialog_period');
}

function Screens_PeriodAddFocus(pos) {
    Main_AddClass('dialog_period_' + pos, 'button_dialog_focused');
}

function Screens_PeriodRemoveFocus(pos) {
    Main_RemoveClass('dialog_period_' + pos, 'button_dialog_focused');
}

function Screens_PeriodhandleKeyEnter(key) {
    Screens_PeriodDialogHide(key);
    if (!ScreenObj[key]) return;
    if (ScreenObj[key].periodPos !== Screens_PeriodDialogPos) {
        ScreenObj[key].periodPos = Screens_PeriodDialogPos;
        ScreenObj[key].SetPeriod();
        ScreenObj[key].isReloadScreen = true;
        Screens_StartLoad(key);
    }
}

function Screens_PeriodhandleKeyDown(key, event) {
    //Main_Log('ScreenObj[key].key_period ' + event.keyCode);

    switch (event.keyCode) {
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            Screens_PeriodRemoveFocus(Screens_PeriodDialogPos);
            Screens_PeriodDialogHide(key);
            break;
        case KEY_LEFT:
            Screens_SetPeriodDialogId(key);
            Screens_PeriodRemoveFocus(Screens_PeriodDialogPos);
            Screens_PeriodDialogPos--;
            if (Screens_PeriodDialogPos < 1) Screens_PeriodDialogPos = 4;
            Screens_PeriodAddFocus(Screens_PeriodDialogPos);
            break;
        case KEY_RIGHT:
            Screens_SetPeriodDialogId(key);
            Screens_PeriodRemoveFocus(Screens_PeriodDialogPos);
            Screens_PeriodDialogPos++;
            if (Screens_PeriodDialogPos > 4) Screens_PeriodDialogPos = 1;
            Screens_PeriodAddFocus(Screens_PeriodDialogPos);
            break;
        case KEY_PLAY:
        case KEY_PLAYPAUSE:
        case KEY_KEYBOARD_SPACE:
        case KEY_ENTER:
            Screens_PeriodhandleKeyEnter(key);
            break;
        default:
            break;
    }
}

/*
 * SmartTwitchTV - Thumb options dialog, follow state and game info
 * Split from Screens.js (behaviour unchanged, functions stay global).
 */

function Screens_ThumbOptionStart(key, click) {
    if (!ScreenObj[key]) return;
    var obj_id = ScreenObj[key].posY + '_' + ScreenObj[key].posX;

    Screens_ThumbOptionSpecial = ScreenObj[key].histPosXName ? false : true;

    if (ScreenObj[key].posY === -1 || ScreenObj[key].DataObj[obj_id].image) {
        Screens_ThumbOptionSpecial = true;
    }

    Screens_LoadPreviewSTop();

    if (ScreenObj[key].posY > -1) {
        Main_RemoveClass(ScreenObj[key].ids[1] + ScreenObj[key].posY + '_' + ScreenObj[key].posX, 'opacity_zero');
    }

    Screens_clear = true;

    Screens_ThumbOptionSetArrowArray(key);
    Screens_ThumbOptionStringSet(key);

    if (Screens_ThumbOptionSpecial) {
        Screens_ThumbOptionPosY = ScreenObj[key].histPosXName ? Screens_ThumbOptionSpecialDefPos : Screens_ThumbOptionSpecialDefPosElse;

        Screens_ThumbOptionShowSpecial();
        Screens_ThumbOptionHideSpecial();

        if (ScreenObj[key].histPosXName) {
            ScreenObj[key].setTODialog(true);
        }

        if (ScreenObj[key].screenType === 4 && !ScreenObj[key].BannerCreated) {
            //Don't add focus above block to prevent unintentional block
            Screens_ThumbOptionPosY = 5;
            Screens_values_Play_data = Screens_GetObj(key);
            Main_RemoveClass('dialog_thumb_opt_setting_2', 'hideimp');
            Main_RemoveClass('dialog_thumb_opt_setting_3', 'hideimp');
        }

        if (ScreenObj[key].screenType === 3 && !ScreenObj[key].BannerCreated) {
            //Don't add focus above block to prevent unintentional block
            Screens_ThumbOptionPosY = 5;
            Main_RemoveClass('dialog_thumb_opt_setting_4', 'hideimp');
            Screens_values_Play_data = Screens_GetObj(key);

            Main_innerHTML('dialog_thumb_opt_val_4', Screens_values_Play_data[1] !== '' ? Screens_values_Play_data[1] : STR_EMPTY);
        }

        //show show blocked on all modes
        Main_RemoveClass('dialog_thumb_opt_setting_5', 'hideimp');

        Screens_ThumbOptionAddFocus(Screens_ThumbOptionPosY);
    } else {
        Screens_ThumbOptionShowSpecial();

        Screens_ThumbOptionPosY = 0;
    }

    if (ScreenObj[key].setTODialog && !Screens_ThumbOptionSpecial) {
        ScreenObj[key].setTODialog();
    }

    Main_removeEventListener('keydown', ScreenObj[key].key_fun);
    Main_addEventListener('keydown', ScreenObj[key].key_thumb);
    Main_textContent('dialog_opt_text_end', click ? STR_THUMB_OPTIONS_CLICK : STR_THUMB_OPTIONS_KEY);

    Main_ShowElementWithEle(Screens_dialog_thumb_div);
}

function Screens_ThumbOptionShowSpecial() {
    for (var i = 0; i < Screens_ThumbOptionTotalPosition; i++) Main_RemoveClass('dialog_thumb_opt_setting_' + i, 'hideimp');
}

function Screens_ThumbOptionHideSpecial() {
    for (var i = -1; i < Screens_ThumbOptionPosY; i++) Main_AddClass('dialog_thumb_opt_setting_' + i, 'hideimp');
}

function Screens_ThumbOptionStringSet(key) {
    Screens_ThumbUpdateGameInfoName = null;
    Screens_canFollow = false;
    Screens_values_Play_data = Screens_GetObj(key);
    Screens_ThumbOption_CheckFollow_ID = 0;
    //Screens_ThumbOption_Follow_ID = 0;

    if (AddUser_UserIsSet() && Screens_values_Play_data && Screens_values_Play_data.length) {
        Screens_ThumbOption_CheckFollow(Screens_values_Play_data, key);
        Main_textContent(Screens_ThumbFollowCheckName, STR_CHECK_FOLLOW);
    } else {
        Main_textContent(Screens_ThumbFollowCheckName, STR_NOKEY + STR_CANT_FOLLOW);
    }

    Main_textContent('dialog_thumb_opt_val_2', '...');

    if (ScreenObj[key].screenType < 2) {
        Main_values.Play_isHost = Main_A_includes_B(Screens_values_Play_data[1], STR_USER_HOSTED_BY);

        if (Main_values.Play_isHost) {
            Main_textContent('dialog_thumb_opt_val_0', Screens_values_Play_data[1].split(STR_USER_HOSTED_BY)[0]);
            Main_textContent('dialog_thumb_opt_val_3', Screens_values_Play_data[1].split(STR_USER_HOSTED_BY)[0]);
        } else {
            Main_textContent('dialog_thumb_opt_val_0', Screens_values_Play_data[1]);
            Main_textContent('dialog_thumb_opt_val_3', Screens_values_Play_data[1]);
        }
    } else if (ScreenObj[key].screenType === 2) {
        Main_textContent('dialog_thumb_opt_val_0', Screens_values_Play_data[4]);
        Main_textContent('dialog_thumb_opt_val_3', Screens_values_Play_data[4]);
    } else if (ScreenObj[key].screenType === 4) {
        Main_textContent('dialog_thumb_opt_val_3', Screens_values_Play_data[3]);
    }

    if (ScreenObj[key].screen === Main_AGameClip || ScreenObj[key].screen === Main_AGameVod) {
        Main_innerHTML('dialog_thumb_opt_val_1', Main_values.Main_gameSelected);
        Main_innerHTML('dialog_thumb_opt_val_4', Main_values.Main_gameSelected);
    } else if (Screens_values_Play_data[3]) {
        Main_innerHTML('dialog_thumb_opt_val_1', Screens_values_Play_data[3] !== '' ? Screens_values_Play_data[3] : STR_EMPTY);
        Main_innerHTML('dialog_thumb_opt_val_4', Screens_values_Play_data[3] !== '' ? Screens_values_Play_data[3] : STR_EMPTY);
    } else {
        Main_innerHTML('dialog_thumb_opt_val_1', '...');
        Main_innerHTML('dialog_thumb_opt_val_4', '...');

        Screens_ThumbUpdateGameInfo(Screens_values_Play_data[18], Screens_values_Play_data[3]);
    }

    var index =
        ScreenObj[key].screen === Main_HistoryLive && AddUser_UserIsSet() && !ScreenObj[key].is_a_Banner() && ScreenObj[key].posY > -1
            ? Main_history_Exist('live', Screens_values_Play_data[7])
            : -1;

    if (index > -1 && Main_values_History_data[AddUser_UsernameArray[0].id].live[index].forceVod) {
        Main_textContent(Screens_ThumbHistoryValue, Screens_YesNo[Main_getItemJson(ScreenObj[Main_HistoryVod].histPosXName, [0, 0, 0])[1]]);
    } else {
        Main_textContent(Screens_ThumbHistoryValue, Screens_YesNo[Screens_ThumbOptionStringGetHistory(key)]);
    }

    Main_textContent(Screens_ThumbBlockOveWriteValue, Screens_NoYes[Screens_ThumbOptionPosXArrays[5]]);
    Main_textContent(Screens_ThumbLangValue, Screens_ThumbOptionLanguagesTitles[Screens_ThumbOptionPosXArrays[Screens_ThumbOptionSpecialDefPosElse]]);
    Main_textContent(Screens_ThumbGotoValue, Screens_ThumbOptionScreens[0]);

    //Check if is blocked to allow reverting
    Main_textContent('dialog_thumb_opt_setting_name_3', STR_BLOCK_CHANNEL);
    Main_textContent('dialog_thumb_opt_setting_name_4', STR_BLOCK_GAME);
    if (AddUser_IsUserSet()) {
        var blockedObj = Main_values_History_data[AddUser_UsernameArray[0].id];
        if (!blockedObj.blocked) {
            return;
        }

        var channelId = Screens_BlockChannelGetId(key),
            gameId = Screens_BlockGameGetId(key),
            isGameBlocked = Screens_getGameIsBlocked(gameId),
            isChannelBlocked = Screens_getChannelIsBlocked(channelId);

        if (isChannelBlocked) {
            Main_textContent('dialog_thumb_opt_setting_name_3', STR_UNBLOCK_CHANNEL);
        }

        if (isGameBlocked) {
            Main_textContent('dialog_thumb_opt_setting_name_4', STR_UNBLOCK_GAME);
        }
    }
}

function Screens_ThumbUpdateGameInfo(id) {
    if (!id) {
        return;
    }
    var theUrl = Main_helix_api + 'games?id=' + id;

    BaseXmlHttpGet(theUrl, Screens_ThumbUpdateGameInfoSuccess, noop_fun, null, null, true);
}

function Screens_ThumbUpdateGameInfoSuccess(response) {
    response = JSON.parse(response);

    if (response.data && response.data.length) {
        Main_innerHTML('dialog_thumb_opt_val_1', response.data[0].name);
        Main_innerHTML('dialog_thumb_opt_val_4', response.data[0].name);
        Screens_ThumbUpdateGameInfoName = response.data[0].name;
    }
}

function Screens_ThumbOption_CheckFollow(data, key) {
    var channel_id = 0;

    Screens_ThumbOption_CheckFollow_ID = new Date().getTime();

    if (ScreenObj[key].screenType < 2) {
        channel_id = data[14];
    } else if (ScreenObj[key].screenType === 4) {
        channel_id = data[1];
    } else {
        channel_id = data[2];
    }

    Screens_ThumbOption_RequestCheckFollow(channel_id, Screens_ThumbOption_CheckFollow_ID, key);
}

function Screens_ThumbOption_RequestCheckFollow(channel_id, ID, key) {
    var theUrl = Main_helix_api + 'channels/followed?user_id=' + AddUser_UsernameArray[0].id + '&broadcaster_id=' + channel_id;

    BaseXmlHttpGet(theUrl, Screens_ThumbOption_RequestCheckFollowSuccess, Screens_ThumbOption_RequestCheckFollowFail, key, ID, true);
}

function Screens_ThumbOption_RequestCheckFollowSuccess(obj, key, ID) {
    if (Screens_ThumbOption_CheckFollow_ID === ID) {
        var response = JSON.parse(obj);

        if (response && response.data.length) {
            Screens_ThumbOption_RequestCheckFollowEnd(key, true);
        } else {
            Screens_ThumbOption_RequestCheckFollowEnd(key, false);
        }
    }
}

function Screens_ThumbOption_RequestCheckFollowFail(key, ID) {
    if (Screens_ThumbOption_CheckFollow_ID === ID) Screens_ThumbOption_RequestCheckFollowEnd(key, false);
}

function Screens_ThumbOption_RequestCheckFollowEnd(key, FollowState) {
    Screens_canFollow = true;
    Screens_ThumbOption_UpdateFollow(key, FollowState);
    Screens_ThumbOption_CheckFollow_ID = 0;
}

function Screens_ThumbOption_UpdateFollow(key, FollowState) {
    Screens_isFollowing = FollowState;
    var name;

    if (ScreenObj[key].screenType === 2) {
        name = Screens_values_Play_data[4];
    } else if (ScreenObj[key].screenType === 4) {
        name = Screens_values_Play_data[3];
    } else {
        name = Screens_values_Play_data[1];
    }
    Main_textContent(Screens_ThumbFollowCheckName, name);

    if (FollowState) {
        Main_IconLoad('dialog_thumb_opt_val_2', 'icon-heart', STR_FOLLOWING, '#9146FF');
    } else {
        Main_IconLoad('dialog_thumb_opt_val_2', 'icon-heart-o', STR_FOLLOW);
    }
}

function Screens_ThumbOptionStringGetHistory(key) {
    return Main_getItemJson(ScreenObj[key].histPosXName, [0, 0, 0])[1];
}

function Screens_ThumbOptionhandleKeyDown(key, event) {
    //Main_Log('Screens_ThumbOptionhandleKeyDown ' + event.keyCode);

    switch (event.keyCode) {
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            Screens_ThumbOptionDialogHide(false, key);
            break;
        case KEY_LEFT:
            Screens_ThumbOptionhandleKeyLeft();
            break;
        case KEY_RIGHT:
            Screens_ThumbOptionhandleKeyRight();
            break;
        case KEY_UP:
            Screens_ThumbOptionDialogKeyUpDown(key, Screens_ThumbOptionPosY, -1);
            break;
        case KEY_DOWN:
            Screens_ThumbOptionDialogKeyUpDown(key, Screens_ThumbOptionPosY, 1);
            break;
        case KEY_ENTER:
            Screens_ThumbOptionDialogKeyEnter(key);
            break;
        default:
            break;
    }
}

function Screens_ThumbOptionhandleKeyLeft() {
    if (!Screens_ThumbOptionCanKeyLeft) return;

    if (Screens_ThumbOptionPosY > 2) {
        Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY]--;

        if (Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY] < 0) {
            Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY] = 0;
        } else {
            Screens_ThumbOptionSetArrow(Screens_ThumbOptionArrays[Screens_ThumbOptionPosY]);
        }
    }
}

function Screens_ThumbOptionhandleKeyRight() {
    if (!Screens_handleKeyUpIsClear) return;

    if (Screens_ThumbOptionPosY > Screens_ThumbOptionSpecialDefPos - 2) {
        Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY]++;

        if (Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY] > Screens_ThumbOptionArrays[Screens_ThumbOptionPosY].length - 1) {
            Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY] = Screens_ThumbOptionArrays[Screens_ThumbOptionPosY].length - 1;
        } else {
            Screens_ThumbOptionSetArrow(Screens_ThumbOptionArrays[Screens_ThumbOptionPosY]);
        }
    }
}

function Screens_ThumbOptionDialogKeyUpDown(key, current, adder) {
    Screens_ThumbOptionPosY += adder;

    if (Screens_ThumbOptionPosY < -1) {
        Screens_ThumbOptionPosY = current;
        return;
    }

    if (Screens_ThumbOptionPosY > Screens_ThumbOptionTotalPosition) {
        Screens_ThumbOptionPosY = Screens_ThumbOptionTotalPosition;
        return;
    }

    var elemt = Main_getElementById('dialog_thumb_opt_setting_' + Screens_ThumbOptionPosY);
    if (!elemt || Main_A_includes_B(elemt.className, 'hideimp')) {
        Screens_ThumbOptionDialogKeyUpDown(key, current, adder);
        return;
    }

    Screens_histRemoveFocus(current, 'thumb_opt');
    Screens_ThumbOptionAddFocus(Screens_ThumbOptionPosY);
}

function Screens_ThumbOptionDialogKeyEnter(key) {
    if (Screens_ThumbOptionPosY === 2) {
        Screens_FollowUnfollow(key);
    } else {
        Screens_ThumbOptionDialogHide(true, key);
    }
}

function Screens_ThumbOptionDialogHide(Update, key) {
    if (!ScreenObj[key]) return;
    Screens_histRemoveFocus(Screens_ThumbOptionPosY, 'thumb_opt');

    Main_removeEventListener('keydown', ScreenObj[key].key_thumb);
    Main_addEventListener('keydown', ScreenObj[key].key_fun);
    Main_HideElementWithEle(Screens_dialog_thumb_div);

    if (Update) {
        if (Screens_ThumbOptionPosY === -1) {
            var streamer, title;
            if (!ScreenObj[key].screenType) {
                streamer = Main_values.Main_selectedChannelDisplayname = Screens_values_Play_data[1];
                title = Main_values.Main_selectedChannelDisplayname = Screens_values_Play_data[2];
            } else if (ScreenObj[key].screenType === 1) {
                streamer = Main_values.Main_selectedChannelDisplayname = Screens_values_Play_data[1];
                title = Main_values.Main_selectedChannelDisplayname = Screens_values_Play_data[10];
            } else if (ScreenObj[key].screenType === 2) {
                streamer = Main_values.Main_selectedChannelDisplayname = Screens_values_Play_data[4];
                title = Main_values.Main_selectedChannelDisplayname = Screens_values_Play_data[10];
            }

            Screens_DeleteDialogAll = false;
            Screens_showDeleteDialog(
                STR_DELETE_SURE +
                    ScreenObj[key].history_Type() +
                    STR_SPACE_HTML +
                    STR_HISTORY +
                    STR_SPACE_HTML +
                    STR_FOR +
                    '?' +
                    STR_BR +
                    STR_BR +
                    streamer +
                    STR_BR +
                    title +
                    STR_BR +
                    STR_BR +
                    STR_REFRESH_DELETE,
                key
            );
        } else if (!Screens_ThumbOptionPosY) Screens_OpenChannel(key);
        else if (Screens_ThumbOptionPosY === 1) {
            if (ScreenObj[key].screenType === 1 && Screens_values_Play_data[16]) {
                Screens_values_Play_data[18] = Screens_values_Play_data[16];
            }
            Screens_OpenGame(key);
        } else if (Screens_ThumbOptionPosY === 3) {
            Screens_BlockChannel(key);
        } else if (Screens_ThumbOptionPosY === 4) {
            Screens_BlockGame(key);
        } else if (Screens_ThumbOptionPosY === 5) {
            Screens_SetBlockOverwrite(key);
        } else if (Screens_ThumbOptionPosY === 6) {
            if (!ScreenObj[key].screenType) {
                var index =
                    ScreenObj[key].screen === Main_HistoryLive && AddUser_UserIsSet() ? Main_history_Exist('live', Screens_values_Play_data[7]) : -1;

                if (index > -1 && Main_values_History_data[AddUser_UsernameArray[0].id].live[index].forceVod) {
                    ScreenObj[Main_HistoryVod].histPosX[1] = Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY];
                    Main_setItem(ScreenObj[Main_HistoryVod].histPosXName, JSON.stringify(ScreenObj[Main_HistoryVod].histPosX));
                } else {
                    ScreenObj[Main_HistoryLive].histPosX[1] = Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY];
                    Main_setItem(ScreenObj[key].histPosXName, JSON.stringify(ScreenObj[Main_HistoryLive].histPosX));
                }
            } else if (ScreenObj[key].screenType === 1) {
                ScreenObj[Main_HistoryVod].histPosX[1] = Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY];
                Main_setItem(ScreenObj[key].histPosXName, JSON.stringify(ScreenObj[Main_HistoryVod].histPosX));
            } else if (ScreenObj[key].screenType === 2) {
                ScreenObj[Main_HistoryClip].histPosX[1] = Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY];
                Main_setItem(ScreenObj[key].histPosXName, JSON.stringify(ScreenObj[Main_HistoryClip].histPosX));
            }

            Screens_LoadPreview(key);
        } else if (Screens_ThumbOptionPosY === 7) {
            Screens_SetLang(key);
        } else if (Screens_ThumbOptionPosY === 8) {
            Screens_OpenScreen();
        }
    } else Screens_LoadPreview(key);

    Screens_ThumbOptionPosY = 0;
    Screens_ThumbOptionAddFocus(0);
    Screens_ThumbOption_CheckFollow_ID = 0;
    //Screens_ThumbOption_Follow_ID = 0;
}

function Screens_UpdateGameInfo(PlayVodClip) {
    Main_showLoadDialog();
    var theUrl = Main_helix_api + 'games?name=' + Main_values.Main_gameSelected;

    BaseXmlHttpGet(theUrl, Screens_UpdateGameInfoSuccess, Screens_UpdateGameInfoSuccessError, PlayVodClip, null, true);
}

function Screens_UpdateGameInfoSuccess(responseText, PlayVodClip) {
    var response = JSON.parse(responseText);

    if (response.data && response.data.length) {
        Main_values.Main_gameSelected_id = response.data[0].id;
        Screens_OpenGameEnd(PlayVodClip);
    } else {
        Screens_UpdateGameInfoSuccessError();
    }
}

function Screens_UpdateGameInfoSuccessError() {
    Main_HideLoadDialog();
    Main_showWarningDialog(STR_NO_GAME, 2000);
}

function Screens_ThumbOptionAddFocus(divPos) {
    Main_AddClass('dialog_thumb_opt_setting_' + divPos, 'settings_div_focus');
    Main_AddClass('dialog_thumb_opt_val_' + divPos, 'settings_value_focus');
    if (Screens_ThumbOptionPosY === 5) Screens_ThumbOptionSetArrow(Screens_NoYes);
    else if (Screens_ThumbOptionPosY === 6) Screens_ThumbOptionSetArrow(Screens_YesNo);
    else if (Screens_ThumbOptionPosY === 7) Screens_ThumbOptionSetArrow(Screens_ThumbOptionLanguagesTitles);
    else if (Screens_ThumbOptionPosY === 8) Screens_ThumbOptionSetArrow(Screens_ThumbOptionScreens);
}

function Screens_ThumbOptionSetArrow(array) {
    Screens_histArrow(
        'thumb_opt',
        Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY],
        array.length,
        array[Screens_ThumbOptionPosXArrays[Screens_ThumbOptionPosY]],
        Screens_ThumbOptionPosY
    );
}

function Screens_ThumbOptionSetArrowArray(key) {
    Screens_ThumbOptionScreens = [STR_LIVE, STR_FEATURED, STR_GAMES, STR_VODS, STR_CLIPS];

    if (AddUser_UserIsSet()) {
        Screens_ThumbOptionScreens.push(STR_USER + STR_SPACE_HTML + STR_LIVE);
        Screens_ThumbOptionScreens.push(STR_USER + STR_SPACE_HTML + STR_GAMES);
        Screens_ThumbOptionScreens.push(STR_USER + STR_SPACE_HTML + STR_VIDEOS);
        Screens_ThumbOptionScreens.push(STR_USER + STR_SPACE_HTML + STR_CHANNELS);
        Screens_ThumbOptionScreens.push(STR_USER + STR_SPACE_HTML + STR_HISTORY);
        Screens_ThumbOptionScreens.push(STR_USER + STR_SPACE_HTML + STR_BLOCKED);
    }

    Screens_YesNo = [STR_YES, STR_NO];
    Screens_NoYes = [STR_NO, STR_YES];

    Screens_ThumbOptionLanguages = Settings_value.content_lang.apply_values;
    Screens_ThumbOptionLanguagesTitles = Settings_value.content_lang.values;

    Screens_ThumbOptionArrays = ['', '', '', '', '', Screens_NoYes, Screens_YesNo, Screens_ThumbOptionLanguagesTitles, Screens_ThumbOptionScreens];

    var historyType = Screens_ThumbOptionStringGetHistory(key);

    var index =
        ScreenObj[key].screen === Main_HistoryLive && AddUser_UserIsSet() && ScreenObj[key].posY > -1 && !ScreenObj[key].is_a_Banner()
            ? Main_history_Exist('live', ScreenObj[key].DataObj[ScreenObj[key].posY + '_' + ScreenObj[key].posX][7])
            : -1;

    if (index > -1 && Main_values_History_data[AddUser_UsernameArray[0].id].live[index].forceVod) {
        historyType = Main_getItemJson(ScreenObj[Main_HistoryVod].histPosXName, [0, 0, 0])[1];
    }

    Screens_ThumbOptionPosXArrays = [0, 0, 0, 0, 0, Main_values.OverwriteBlock, historyType, Settings_Obj_default('content_lang'), 0];

    Screens_ThumbOptionGOTO = [
        Main_Live,
        Main_Featured,
        Main_games,
        Main_Vod,
        Main_Clip,
        Main_UserLive,
        Main_usergames,
        Main_UserVod,
        Main_UserChannels,
        Main_History[Main_values.HistoryPos],
        Main_Blocked
    ];
}

/*
 * SmartTwitchTV - Preview loading and restore
 * Split from Screens.js (behaviour unchanged, functions stay global).
 */

function Screens_LoadPreviewSTop(PreventCleanQualities) {
    Main_clearTimeout(Screens_LoadPreviewId);

    if (Main_IsOn_OSInterface && !PreventCleanQualities) {
        OSInterface_ClearSidePanelPlayer();
        Play_CheckIfIsLiveCleanEnd();
    }
}

//Clips load too fast, so only call this function after animations have ended
//Also help to prevent lag on animation
function Screens_LoadPreview(key) {
    if (!ScreenObj[key]) return;
    var obj_id = ScreenObj[key].posY + '_' + ScreenObj[key].posX;

    if (
        ScreenObj[key].PreviewEnable &&
        !Main_isStopped &&
        Screens_IsInUse(key) &&
        Screens_ObjNotNull(key) &&
        !Main_isElementShowingWithEle(Screens_dialog_thumb_div) &&
        !Main_isElementShowingWithEle(Screens_dialog_thumb_delete_div) &&
        !Main_ThumbOpenIsNull(obj_id, ScreenObj[key].ids[0]) &&
        !ScreenObj[key].DataObj[obj_id].image
    ) {
        var id = 0, //Clip
            obj = Screens_GetObj(key);

        if (ScreenObj[key].screenType === 0) {
            id = 14; //live
        } else if (ScreenObj[key].screenType === 1) {
            id = 7; //vod
        }

        var ThumbId = obj[id]; //streamer id

        if (ScreenObj[key].screen === Main_HistoryLive) {
            var index = AddUser_UserIsSet() ? Main_history_Exist('live', obj[7]) : -1;

            if (index > -1 && Main_values_History_data[AddUser_UsernameArray[0].id].live[index].forceVod) {
                ThumbId = Main_values_History_data[AddUser_UsernameArray[0].id].live[index].vodid;
            }
        }

        if ((!Play_PreviewId || !Main_A_equals_B(ThumbId, Play_PreviewId)) && !Play_PreviewVideoEnded) {
            Screens_LoadPreviewId = Main_setTimeout(
                function () {
                    Screens_LoadPreviewStart(key, obj);
                },
                DefaultPreviewDelay + Settings_PreviewDelay[Settings_Obj_default('show_feed_player_delay')],
                Screens_LoadPreviewId
            );
        } else if (Play_PreviewId) {
            Screens_LoadPreviewRestore(key);
        }

        Play_PreviewVideoEnded = false;
    }
}

function Screens_LoadPreviewRestore(key) {
    if (Main_values.Main_Go === Main_ChannelContent) {
        ChannelContent_LoadPreviewRestore();
        return;
    }

    // HomeNetflix owns the preview geometry (hero); the legacy thumb restore
    // would resize the same surface onto the focused card -> second video.
    if (key === Main_Home) return;

    if (!ScreenObj[key]) return;
    var img = Main_getElementById(ScreenObj[key].ids[1] + ScreenObj[key].posY + '_' + ScreenObj[key].posX);
    var Rect = img.parentElement.getBoundingClientRect();

    if (!ChatLive_Playing) {
        OSInterface_PlayPause(true);
    }

    if (ScreenObj[key].screenType === 1 || ScreenObj[key].screenType === 2) {
        Screens_UpdatePlaybackTimeStart(key);
    }

    OSInterface_ScreenPlayerRestore(Rect.bottom, Rect.right, Rect.left, window.innerHeight, ScreenObj[key].screenType + 1);

    Screens_ClearAnimation(key);

    if (Main_IsOn_OSInterface) {
        Main_AddClassWithEle(img, 'opacity_zero');
    }
}

function Screens_LoadPreviewStart(key, obj) {
    if (!ScreenObj[key]) return;
    Play_CheckIfIsLiveCleanEnd();

    if (
        !Main_IsOn_OSInterface ||
        !Screens_IsInUse(key) ||
        !Screens_IsDivFocused(key) ||
        Main_isElementShowingWithEle(Screens_dialog_thumb_div) ||
        Main_isElementShowingWithEle(Screens_dialog_thumb_delete_div)
    ) {
        return;
    }

    var id,
        token,
        link,
        isLive = true;

    if (ScreenObj[key].screenType === 2) {
        //clip

        FullxmlHttpGet(
            PlayClip_BaseUrl,
            Play_base_backup_headers_Array,
            Screens_LoadPreviewResult,
            noop_fun,
            key,
            (ScreenObj[key].posY * ScreenObj[key].ColumnsCount + ScreenObj[key].posX) % 100, //checkResult
            'POST', //Method, null for get
            PlayClip_postMessage.replace('%x', obj[0]) //postMessage, null for get
        );

        return;
    } else if (ScreenObj[key].screenType === 1) {
        //vod

        isLive = false;
        id = obj[7];
    } else {
        //live

        if (ScreenObj[key].screen === Main_HistoryLive) {
            var index = AddUser_UserIsSet() ? Main_history_Exist('live', obj[7]) : -1;

            if (index > -1) {
                if (Main_values_History_data[AddUser_UsernameArray[0].id].live[index].forceVod) {
                    isLive = false;
                    id = Main_values_History_data[AddUser_UsernameArray[0].id].live[index].vodid;
                    token = Play_vod_token;
                    link = Play_vod_links;
                } else {
                    id = obj[6];
                }
            } else {
                id = obj[6];
            }
        } else {
            id = obj[6];
        }
    }

    PlayHLS_GetPlayListAsync(
        isLive,
        id,
        (ScreenObj[key].posY * ScreenObj[key].ColumnsCount + ScreenObj[key].posX) % 100,
        key,
        Screens_LoadPreviewResult
    );
}

function Screens_LoadPreviewResult(StreamData, x, y) {
    if (
        !Main_isStopped &&
        Screens_IsInUse(x) &&
        Screens_IsDivFocused(x) &&
        !Main_isElementShowingWithEle(Screens_dialog_thumb_div) &&
        !Main_isElementShowingWithEle(Screens_dialog_thumb_delete_div) &&
        !Main_isAboutDialogVisible() &&
        y === (ScreenObj[x].posY * ScreenObj[x].ColumnsCount + ScreenObj[x].posX) % 100 &&
        ScreenObj[x].posY + '_' + ScreenObj[x].posX === ScreenObj[x].focusPos
    ) {
        if (StreamData && Screens_ObjNotNull(x)) {
            var isClip = ScreenObj[x].screenType === 2,
                StreamDataObj = !isClip ? JSON.parse(StreamData) : StreamData,
                StreamInfo = Screens_GetObj(x),
                index,
                UserIsSet = AddUser_UserIsSet();

            if (StreamDataObj.status === 200) {
                Play_PreviewURL = StreamDataObj.url;
                Play_PreviewResponseText = StreamDataObj.responseText;

                var offset = 0,
                    PreviewResponseText = Play_PreviewResponseText,
                    lang,
                    who_called,
                    isVod = ScreenObj[x].screenType === 1;

                if (isClip) {
                    //clip

                    Play_PreviewId = StreamInfo[0];
                    Play_PreviewResponseText = PlayClip_QualityGenerate(PreviewResponseText);

                    if (Play_PreviewResponseText.length) {
                        var clipID = PlayClip_SetQuality(Play_PreviewResponseText);
                        PlayClip_quality = Play_PreviewResponseText[clipID].id;
                        PlayClip_qualityPlaying = PlayClip_quality;

                        Play_PreviewURL = Play_PreviewResponseText[clipID].url;
                        lang = StreamInfo[17];
                        who_called = 3;
                    } else {
                        Screens_LoadPreviewResultError(UserIsSet, StreamInfo, StreamDataObj, x);
                        return;
                    }
                } else if (isVod) {
                    //vod
                    Play_PreviewId = StreamInfo[7];

                    if (Settings_Obj_default('vod_dialog') < 2) {
                        //Check if the vod exist in the history
                        var VodIdex = UserIsSet ? Main_history_Exist('vod', Play_PreviewId) : -1;
                        offset = VodIdex > -1 ? Main_values_History_data[AddUser_UsernameArray[0].id].vod[VodIdex].watched : 0;

                        //Check if the vod saved position is bigger then 0 means thisvod was already watched
                        if (!offset) {
                            VodIdex = UserIsSet ? Main_history_Find_Vod_In_Live(Play_PreviewId) : -1;

                            if (VodIdex > -1) {
                                offset =
                                    (Main_values_History_data[AddUser_UsernameArray[0].id].live[VodIdex].date - new Date(StreamInfo[12]).getTime()) /
                                    1000;
                            }
                        }
                    }

                    lang = StreamInfo[9];
                    who_called = 2;
                } else {
                    //live
                    who_called = 1;

                    if (ScreenObj[x].screen === Main_HistoryLive) {
                        index = UserIsSet ? Main_history_Exist('live', StreamInfo[7]) : -1;

                        if (index > -1) {
                            //Live that is now a vod
                            if (Main_values_History_data[AddUser_UsernameArray[0].id].live[index].forceVod) {
                                Play_PreviewId = Main_values_History_data[AddUser_UsernameArray[0].id].live[index].vodid;

                                offset =
                                    (Main_values_History_data[AddUser_UsernameArray[0].id].live[index].date - new Date(StreamInfo[12]).getTime()) /
                                    1000;

                                who_called = 2;
                            } else {
                                //Live

                                Play_PreviewId = StreamInfo[14];
                            }
                        }
                    } else {
                        Play_PreviewId = StreamInfo[14];
                    }

                    lang = StreamInfo[16] ? 'HOSTING' : StreamInfo[15];
                }

                var img = Main_getElementById(ScreenObj[x].ids[1] + ScreenObj[x].posY + '_' + ScreenObj[x].posX);
                var Rect = img.parentElement.getBoundingClientRect();

                OSInterface_StartScreensPlayer(
                    Play_PreviewURL,
                    PreviewResponseText,
                    offset * 1000,
                    Rect.bottom,
                    Rect.right,
                    Rect.left,
                    window.innerHeight,
                    who_called
                );

                Screens_ClearAnimation(x);
                Main_AddClassWithEle(img, 'opacity_zero');

                if (isClip || isVod) {
                    Screens_UpdatePlaybackTimeStart(x);
                }

                if (offset) {
                    Main_showWarningDialog(
                        STR_SHOW_VOD_PLAYER_WARNING + STR_SPACE_HTML + Play_timeMs(offset * 1000),
                        2000,
                        !ScreenObj[x].Cells[ScreenObj[x].posY + 1]
                    );
                }

                Main_EventPreview('Preview_screen', StreamInfo[6], StreamInfo[3], lang, ScreenObj[x].ScreenName);
            } else {
                Screens_LoadPreviewResultError(UserIsSet, StreamInfo, StreamDataObj, x);
            }
        }
    }
}

function Screens_LoadPreviewResultError(UserIsSet, StreamInfo, StreamDataObj, x) {
    if (!ScreenObj[x]) return;
    var error = StreamInfo[6] + STR_SPACE_HTML;

    if (ScreenObj[x].screenType === 2) {
        error += 'CLIP' + STR_PREVIEW_ERROR_LINK;
    } else if (ScreenObj[x].screen === Main_HistoryLive && StreamDataObj.status !== 1 && StreamDataObj.status !== 403) {
        var index = UserIsSet ? Main_history_Exist('live', StreamInfo[7]) : -1;

        if (index > -1 && Main_values_History_data[AddUser_UsernameArray[0].id].live[index].forceVod) {
            error = STR_PREVIEW_ERROR_LOAD + STR_SPACE_HTML + 'VOD' + STR_PREVIEW_ERROR_LINK + STR_PREVIEW_VOD_DELETED;
        } else {
            error += STR_LIVE + STR_SPACE_HTML + STR_IS_OFFLINE;
        }
    } else {
        error += Play_CheckIfIsLiveGetError(StreamDataObj, ScreenObj[x].screenType === 1);
    }

    Screens_LoadPreviewWarn(error, x, 4000);
}

function Screens_LoadPreviewWarn(ErrorText, x, time) {
    Play_CheckIfIsLiveCleanEnd();
    if (ScreenObj[x]) Main_RemoveClass(ScreenObj[x].ids[1] + ScreenObj[x].posY + '_' + ScreenObj[x].posX, 'opacity_zero');
    Main_showWarningDialog(ErrorText, time);
}

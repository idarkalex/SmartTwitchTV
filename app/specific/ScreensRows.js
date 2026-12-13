/*
 * SmartTwitchTV - Row and cell creation, animation and appending
 * Split from Screens.js (behaviour unchanged, functions stay global).
 */

function Screens_concatenate(responseObj, key) {
    if (!ScreenObj[key]) return;
    ScreenObj[key].concatenate(responseObj);
}

function Screens_createRow(key) {
    if (!ScreenObj[key]) return null;
    var div = document.createElement('div');
    if (ScreenObj[key].rowClass) div.className = ScreenObj[key].rowClass;
    div.id = ScreenObj[key].ids[6] + ScreenObj[key].row_id;
    div.innerHTML = ScreenObj[key].tempHtml.join('');

    return div;
}

function Screens_createCellChannel(id, idArray, valuesArray, key) {
    if (!ScreenObj[key]) return;
    ScreenObj[key].DataObj[id] = valuesArray;

    return (
        '<div id="' +
        idArray[3] +
        id +
        '" class="' +
        ScreenObj[key].thumbclass +
        '"><div id="' +
        idArray[0] +
        id +
        '" class="stream_thumbnail_channel" ><div class="stream_thumbnail_channel_img"><img id="' +
        idArray[1] +
        id +
        '" alt="" class="stream_img_channels" src="' +
        valuesArray[2] +
        '" onerror="this.onerror=null;this.src=\'' +
        ScreenObj[key].img_404 +
        '\';"></div>' +
        '<div class="stream_thumbnail_channel_text_holder">' +
        '<div id="' +
        idArray[2] +
        id +
        '" class="stream_info_channel_name">' +
        (valuesArray[5] ? '<i class="icon-circle channel_live_icon strokedeline" style="color: red;"></i>' : '') +
        valuesArray[3] +
        (valuesArray[4]
            ? STR_SPACE_HTML +
              STR_SPACE_HTML +
              '</div><div class="stream_info_channel_partner_icon"><img style="width: 2ch;" alt="" src="' +
              IMG_PARTNER +
              '">'
            : '') +
        '</div></div></div></div>'
    );
}

function Screens_createCellGame(id, idArray, valuesArray, key) {
    if (!ScreenObj[key]) return;
    ScreenObj[key].DataObj[id] = valuesArray;

    return (
        '<div id="' +
        idArray[3] +
        id +
        '" class="' +
        ScreenObj[key].thumbclass +
        '"><div id="' +
        idArray[0] +
        id +
        '" class="stream_thumbnail_game"><div class="stream_thumbnail_live_game"><img id="' +
        idArray[1] +
        id +
        '" class="stream_img" alt="" src="' +
        valuesArray[0] +
        '" onerror="this.onerror=null;this.src=\'' +
        ScreenObj[key].img_404 +
        '\';"></div><div class="stream_thumbnail_game_text_holder"><div class="stream_text_holder"><div id="' +
        idArray[2] +
        id +
        '" class="stream_info_game_name">' +
        valuesArray[1] +
        '</div>' +
        (valuesArray[2] !== '' ? '<div class="stream_info_live" style="width: 100%; display: inline-block;">' + valuesArray[2] + '</div>' : '') +
        '</div></div></div></div>'
    );
}

function Screens_createCellClip(id, idArray, valuesArray, key, Extra_when, Extra_until) {
    if (!ScreenObj[key]) return;
    var playing = valuesArray[3] && valuesArray[3] !== '' ? STR_PLAYING + valuesArray[3] : '';
    ScreenObj[key].DataObj[id] = valuesArray;

    return (
        '<div id="' +
        idArray[3] +
        id +
        '" class="' +
        ScreenObj[key].thumbclass +
        '"><div id="' +
        idArray[0] +
        id +
        '" class="stream_thumbnail_live"><div class="stream_thumbnail_live_img"><img id="' +
        idArray[1] +
        id +
        '" class="stream_img" alt="" src="' +
        valuesArray[15] +
        '" onerror="this.onerror=null;this.src=\'' +
        ScreenObj[key].img_404 +
        '\';"><div id="' +
        idArray[7] +
        id +
        '" class="vod_watched" style="width: ' +
        (Main_history_Watched_Obj[valuesArray[7]] ? Main_history_Watched_Obj[valuesArray[7]] : 0) +
        '%;"></div></div><div class="stream_thumbnail_live_text_holder"><div class="stream_text_holder"><div style="line-height: 1.6ch;"><div id="' +
        idArray[2] +
        id +
        '" class="stream_info_live_name" style="width: 61%; display: inline-block;">' +
        valuesArray[4] +
        '</div><div class="stream_info_live" style="width:38%; float: right; text-align: right; display: inline-block;">' +
        '<span id="' +
        idArray[8] +
        id +
        '">' +
        Play_timeS(valuesArray[1]) +
        '</span>' +
        STR_SPACE_HTML +
        '<span>' +
        valuesArray[11] +
        '</span></div></div><div class="' +
        (Extra_when ? 'stream_info_live_title_single_line' : 'stream_info_live_title') +
        '">' +
        valuesArray[10] +
        '</div>' +
        '<div class="stream_info_live">' +
        playing +
        '</div>' +
        '<div style="line-height: 1.3ch;"><div class="stream_info_live" style="width: auto; display: inline-block;">' +
        STR_CREATED_AT +
        valuesArray[16] +
        ',' +
        STR_SPACE_HTML +
        valuesArray[14] +
        Main_GetViewsStrings(valuesArray[13]) +
        '</div></div>' +
        (Extra_when
            ? '<div class="stream_info_live">' +
              STR_WATCHED +
              Main_videoCreatedAtWithHM(Extra_when) +
              STR_SPACE_HTML +
              STR_UNTIL +
              Play_timeS(Extra_until < valuesArray[1] ? Extra_until : valuesArray[1]) +
              '</div>'
            : '') +
        '</div></div></div></div></div>'
    );
}

function Screens_createCellVod(id, idArray, valuesArray, key, Extra_when, Extra_until) {
    if (!ScreenObj[key]) return;
    ScreenObj[key].DataObj[id] = valuesArray;

    return (
        '<div id="' +
        idArray[3] +
        id +
        '" class="' +
        ScreenObj[key].thumbclass +
        '"><div id="' +
        idArray[0] +
        id +
        '" class="stream_thumbnail_live"><div id="' +
        idArray[5] +
        id +
        '" class="stream_thumbnail_live_img" ' +
        (valuesArray[8] ? ' style="width: 100%; padding-bottom: 56.25%; background-size: 0 0; background-image: url(' + valuesArray[8] + ');"' : '') +
        '><img id="' +
        idArray[1] +
        id +
        '" class="stream_img" alt="" src="' +
        valuesArray[0] +
        '" onerror="this.onerror=null;this.src=\'' +
        ScreenObj[key].img_404 +
        '\';"><div id="' +
        idArray[7] +
        id +
        '" class="vod_watched" style="width: ' +
        (Main_history_Watched_Obj[valuesArray[7]] ? Main_history_Watched_Obj[valuesArray[7]] : 0) +
        '%;"></div></div><div class="stream_thumbnail_live_text_holder"><div class="stream_text_holder"><div style="line-height: 1.6ch;"><div id="' +
        idArray[2] +
        id +
        '" class="stream_info_live_name" style="width: 46%; display: inline-block;">' +
        valuesArray[1] +
        '</div><div class="stream_info_live" style="width:53%; float: right; text-align: right; display: inline-block;">' +
        '<span id="' +
        idArray[8] +
        id +
        '">' +
        Play_timeS(valuesArray[11]) +
        '</span>' +
        STR_SPACE_HTML +
        '<span>' +
        valuesArray[5] +
        '</span></div></div><div class="' +
        (Extra_when ? 'stream_info_live_title_single_line' : 'stream_info_live_title') +
        '">' +
        valuesArray[10] +
        '</div>' +
        '<div class="stream_info_live">' +
        (valuesArray[3] !== '' && valuesArray[3] !== null ? STR_STARTED + STR_PLAYING + valuesArray[3] : '') +
        '</div>' +
        '<div style="line-height: 1.3ch;"><div class="stream_info_live" style="width: auto; display: inline-block;">' +
        STR_STREAM_ON +
        valuesArray[2] +
        ',' +
        STR_SPACE_HTML +
        valuesArray[4] +
        Main_GetViewsStrings(valuesArray[13]) +
        '</div></div>' +
        (Extra_when
            ? '<div class="stream_info_live">' +
              STR_WATCHED +
              Main_videoCreatedAtWithHM(Extra_when) +
              STR_SPACE_HTML +
              STR_UNTIL +
              '<span id="' +
              idArray[9] +
              id +
              '" >' +
              Play_timeS(Extra_until) +
              '</span></div>'
            : '') +
        '</div></div></div></div>'
    );
}

function Screens_createCellLive(id, idArray, valuesArray, key, Extra_when, Extra_vodimg, force_VOD) {
    if (!valuesArray[1]) valuesArray[1] = valuesArray[6];

    var ishosting = valuesArray[16],
        image = force_VOD ? Extra_vodimg : valuesArray[0].replace('{width}x{height}', Main_VideoSize) + Main_randomImg,
        avatar = valuesArray[9] || '';

    ScreenObj[key].DataObj[id] = valuesArray;

    return (
        '<div id="' +
        idArray[3] +
        id +
        '" class="' +
        ScreenObj[key].thumbclass +
        '"><div id="' +
        idArray[0] +
        id +
        '" class="stream_thumbnail_live"><div class="stream_thumbnail_live_img"><img id="' +
        idArray[1] +
        id +
        '" class="stream_img" alt="" src="' +
        image +
        '" onerror="this.onerror=null;this.src=\'' +
        ScreenObj[key].img_404 +
        '\';" ><div class="viewer_badge"><span class="viewer_dot"></span><span>' +
        valuesArray[4] +
        '</span></div><div class="thumb_info_row">' +
        (avatar ? '<img class="thumb_avatar" alt="" src="' + avatar + '" onerror="this.style.display=\'none\'">' : '') +
        '<div class="thumb_text_info"><div class="thumb_streamer_name" id="' +
        idArray[2] +
        id +
        '">' +
        valuesArray[1] +
        '</div><div class="thumb_game_name">' +
        (valuesArray[2] !== '' ? valuesArray[2] : (valuesArray[3] !== '' ? valuesArray[3] : '')) +
        '</div></div></div></div>' +
        '<div style="display: none;" id="' +
        idArray[4] +
        id +
        '"><span id="' +
        idArray[9] +
        id +
        '" >' +
        STR_SINCE +
        valuesArray[11] +
        '</span><span id="' +
        idArray[10] +
        id +
        '" >' +
        STR_SPACE_HTML +
        STR_FOR +
        valuesArray[4] +
        STR_SPACE_HTML +
        Main_GetViewerStrings(valuesArray[13]) +
        '</span></div>' +
        '<div style="display: none;" id="' +
        idArray[11] +
        id +
        '" >' +
        Main_ReplaceLargeFont(twemoji.parse(valuesArray[2])) +
        '</div>' +
        '<div style="display: none;" id="' +
        idArray[12] +
        id +
        '" >' +
        (valuesArray[3] !== '' ? STR_PLAYING + valuesArray[3] : '') +
        '</div>' +
        '</div></div>'
    );
}

function Screens_addrowAnimated(y, y_plus, y_plus_offset, for_in, for_out, for_offset, eleRemovePos, down, key) {
    if (!ScreenObj[key]) return;
    Screens_ChangeFocusAnimationFinished = false;
    Screens_ChangeFocusAnimationFast = true;

    ScreenObj[key].Cells[y + y_plus].style.transform = 'translateY(' + y_plus_offset * ScreenObj[key].offsettop + 'em)';

    if (down) {
        ScreenObj[key].tableDoc.appendChild(ScreenObj[key].Cells[y + y_plus]);
    } else {
        ScreenObj[key].tableDoc.insertBefore(
            ScreenObj[key].Cells[y + y_plus],
            ScreenObj[key].tableDoc.childNodes[ScreenObj[key].HasSwitches ? 1 : 0]
        );
    }

    //Delay to make sure ScreenObj[key].Cells[y + y_plus] is added and it's position is ready
    Main_ready(function () {
        //First calculate the changes then set it
        var array = [],
            i = for_in,
            pos;

        for (i; i < for_out; i++) {
            pos = y + i;

            if (ScreenObj[key].Cells[pos]) {
                ScreenObj[key].Cells[pos].style.transition = '';

                array.push({
                    transform: 'translateY(' + ScreenObj[key].offsettop * (for_offset + i) + 'em)',
                    pos: pos
                });
            }
        }

        var len = array.length;
        i = 0;

        for (i; i < len; i++) {
            ScreenObj[key].Cells[array[i].pos].style.transform = array[i].transform;
        }

        Main_setTimeout(function () {
            Main_RemoveElement(ScreenObj[key].Cells[y + eleRemovePos]);

            Screens_ChangeFocusAnimationFinished = true;

            //Delay to make sure it happen after animation has ended
            Main_setTimeout(function () {
                Screens_LoadPreview(key);
            }, 25);
        }, Screens_ScrollAnimationTimeout);
    });
}

function Screens_addrowNotAnimated(y, y_plus, for_in, for_out, for_offset, eleRemovePos, down, key) {
    if (!ScreenObj[key]) return;
    if (down) ScreenObj[key].tableDoc.appendChild(ScreenObj[key].Cells[y + y_plus]);
    else
        ScreenObj[key].tableDoc.insertBefore(
            ScreenObj[key].Cells[y + y_plus],
            ScreenObj[key].tableDoc.childNodes[ScreenObj[key].HasSwitches ? 1 : 0]
        );

    for (var i = for_in; i < for_out; i++) {
        if (ScreenObj[key].Cells[y + i]) {
            ScreenObj[key].Cells[y + i].style.transition = 'none';
            ScreenObj[key].Cells[y + i].style.transform = 'translateY(' + (for_offset + i) * ScreenObj[key].offsettop + 'em)';
        }
    }

    Main_RemoveElement(ScreenObj[key].Cells[y + eleRemovePos]);

    Screens_LoadPreview(key);
}

function Screens_addrowChannel(forceScroll, y, key, forceAfterDelete) {
    if (!ScreenObj[key]) return;
    if (ScreenObj[key].currY < y) {
        // down

        if (y > 2) Screens_addrowChannelDown(y, key);
    } else if (ScreenObj[key].currY > y) {
        // Up

        if ((y > 1 && ScreenObj[key].Cells.length > y + 3) || forceAfterDelete) {
            if (Screens_ChangeFocusAnimationFinished && Screens_SettingDoAnimations && !Screens_ChangeFocusAnimationFast) {
                //If with animation

                Screens_addrowAnimated(
                    y,
                    -2, //y_plus
                    -2, //y_plus_offset
                    -2, //for_in
                    6, //for_out
                    2, //for_offset
                    3, //eleRemovePos
                    0, //down?
                    key
                );
            } else {
                Screens_addrowNotAnimated(
                    y,
                    -2, //y_plus
                    -2, //for_in
                    6, //for_out
                    2, //for_offset
                    3, //eleRemovePos
                    0, //down?
                    key
                );
            }
        }
    }

    ScreenObj[key].currY = ScreenObj[key].posY;
    Screens_addrowEnd(forceScroll, key);
}

function Screens_addrowChannelDown(y, key) {
    if (!ScreenObj[key]) return;
    if (ScreenObj[key].Cells[y + 2]) {
        if (Screens_ChangeFocusAnimationFinished && Screens_SettingDoAnimations && !Screens_ChangeFocusAnimationFast) {
            //If with animation

            Screens_addrowAnimated(
                y,
                2, //y_plus
                4, //y_plus_offset
                -2, //for_in
                5, //for_out
                2, //for_offset
                -3, //eleRemovePos
                1, //down?
                key
            );
        } else {
            Screens_addrowNotAnimated(
                y,
                2, //y_plus
                -2, //for_in
                5, //for_out
                2, //for_offset
                -3, //eleRemovePos
                1, //down?
                key
            );
        }
    } else if (ScreenObj[key].loadingData) {
        //Technically we will not get here because
        //Key down or right (ScreenObj[key].Cells.length - 1) >= (ScreenObj[key].posY + 3) will hold the screen
        //but this works, the issue is related to slow to load more content
        //Only happens if scroll too fast
        Main_setTimeout(function () {
            Screens_addrowChannelDown(y, key);
        }, 10);
    }
}

function Screens_addrow(forceScroll, y, key, forceAfterDelete) {
    if (!ScreenObj[key]) return;
    if (ScreenObj[key].currY < y) {
        // down
        Screens_addrowDown(y, key);
    } else if (ScreenObj[key].currY > y) {
        // Up - just ensure the row above is in the DOM
        if (y >= 0 && ScreenObj[key].Cells[y]) {
            var prevCell = ScreenObj[key].Cells[y];
            if (!prevCell.parentNode) {
                prevCell.style.transform = 'translateY(' + y * ScreenObj[key].offsettop + 'em)';
                ScreenObj[key].tableDoc.insertBefore(prevCell, ScreenObj[key].tableDoc.firstChild);
            }
        }
    } else Screens_LoadPreview(key);

    ScreenObj[key].currY = ScreenObj[key].posY;
    Screens_addrowEnd(forceScroll, key);
}

function Screens_addrowDown(y, key) {
    if (ScreenObj[key].Cells[y + 1]) {
        var nextCell = ScreenObj[key].Cells[y + 1];
        if (!nextCell.parentNode) {
            nextCell.style.transform = 'translateY(' + (y + 1) * ScreenObj[key].offsettop + 'em)';
            ScreenObj[key].tableDoc.appendChild(nextCell);
        }
    } else if (ScreenObj[key].loadingData) {
        Main_setTimeout(function () {
            Screens_addrowDown(y, key);
        }, 10);
    } else {
        Main_setTimeout(
            function () {
                Screens_LoadPreview(key);
            },
            y ? Screens_ScrollAnimationTimeout : 0
        );
    }
}

function Screens_addrowEnd(forceScroll, key) {
    if (!ScreenObj[key].Cells[ScreenObj[key].posY]) return;

    var id = ScreenObj[key].posY + '_' + ScreenObj[key].posX,
        data;

    Main_AddClass(ScreenObj[key].ids[0] + id, Main_classThumb);
    ScreenObj[key].focusPos = id;

    if (ScreenObj[key].screenType === 1 || ScreenObj[key].screenType === 2) {
        if (Screens_ObjNotNull(key)) {
            data = Screens_GetObj(key);

            if (Main_history_Watched_Obj[data[7]]) {
                Main_SetStyleById(ScreenObj[key].ids[7] + id, 'width', Main_history_Watched_Obj[data[7]] + '%');

                if (ScreenObj[key].screen === Main_HistoryVod) {
                    var index = Main_history_Exist('vod', data[7]);

                    if (index > -1) {
                        var ArrayPos = Main_values_History_data[AddUser_UsernameArray[0].id].vod[index];

                        if (ArrayPos.watched) {
                            Main_textContent(ScreenObj[key].ids[9] + id, Play_timeMs(ArrayPos.watched * 1000));
                        }
                    }
                }
            }
        }
    } else if (!ScreenObj[key].screenType && Screens_ObjNotNull(key)) {
        Screens_UpdateSince(key);
        ScreensObj_updateThumbInfo(key);
    }

    ScreenObj[key].addFocus(forceScroll, key);

    if (key === Main_values.Main_Go && !Settings_isVisible())
        Main_CounterDialog(ScreenObj[key].posX, ScreenObj[key].posY, ScreenObj[key].ColumnsCount, ScreenObj[key].itemsCount);

    if (ScreenObj[key].DataObj[id].event_name) {
        Main_EventBanner(ScreenObj[key].DataObj[id].event_name + '_viewed', ScreenObj[key].ScreenName, ScreenObj[key].DataObj[id].image);
    }
}

function Screens_ClearAnimation(key) {
    if (
        ScreenObj[key] &&
        ScreenObj[key].HasAnimateThumb &&
        ScreenObj[key].posY > -1 &&
        ScreenObj[key].itemsCount &&
        ScreenObj[key].DataObj[ScreenObj[key].posY + '_' + ScreenObj[key].posX] &&
        !ScreenObj[key].DataObj[ScreenObj[key].posY + '_' + ScreenObj[key].posX].image
    ) {
        Main_clearInterval(ScreenObj[key].AnimateThumbId);

        if (Screens_ObjNotNull(key) && ScreenObj[key].FirstRunEnd) {
            var elem = Main_getElementById(ScreenObj[key].ids[5] + ScreenObj[key].posY + '_' + ScreenObj[key].posX);
            if (elem) elem.style.backgroundSize = 0;

            Main_RemoveClass(ScreenObj[key].ids[1] + ScreenObj[key].posY + '_' + ScreenObj[key].posX, 'opacity_zero');
        }
    }
}

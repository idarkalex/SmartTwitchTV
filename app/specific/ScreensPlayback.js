/*
 * SmartTwitchTV - Playback time tracking and refresh timers
 * Split from Screens.js (behaviour unchanged, functions stay global).
 */

function Screens_SetLastRefresh(key) {
    if (
        Main_values.Main_Go === Main_Users ||
        Main_values.Main_Go === Main_ChannelContent ||
        Main_values.Main_Go === Main_Search ||
        Main_values.Main_Go === Main_addUser ||
        !ScreenObj[key]
    )
        return;

    Main_innerHTML(
        'label_last_refresh',
        STR_SPACE_HTML + '(' + STR_LAST_REFRESH + Play_timeDay(new Date().getTime() - ScreenObj[key].lastRefresh) + ')'
    );
}

function Screens_RefreshTimeout(key) {
    if (
        Main_values.Main_Go === Main_Users ||
        Main_values.Main_Go === Main_ChannelContent ||
        Main_values.Main_Go === Main_Search ||
        ScreenObj[key].screenType === 4 ||
        Main_values.Main_Go === Main_addUser ||
        !ScreenObj ||
        !Settings_Obj_default('auto_refresh_screen')
    )
        return false;

    return new Date().getTime() > ScreenObj[key].lastRefresh + Settings_GetAutoRefreshTimeout();
}

function Screens_UpdatePlaybackTimeStart(key) {
    if (!ScreenObj[key]) return;
    var id = ScreenObj[key].posY + '_' + ScreenObj[key].posX;
    Screens_UpdatePlaybackTime(key, id);
}

function Screens_UpdatePlaybackTime(key, id) {
    if (!ScreenObj[key]) return;
    var currentId = ScreenObj[key].posY + '_' + ScreenObj[key].posX;
    if (
        !Play_PreviewId ||
        Main_isStopped ||
        currentId !== id ||
        !Screens_IsInUse(key) ||
        !Screens_IsDivFocused(key) ||
        !ScreenObj[key].Cells[ScreenObj[key].posY] ||
        ScreenObj[key].DataObj[id].image
    ) {
        return;
    }

    if (Screens_ObjNotNull(key)) {
        if (ScreenObj[key].screenType === 1) {
            Screens_PlaybackTimeGetVodDuration(key);
        }

        var time = OSInterface_gettime() / 1000,
            data = Screens_GetObj(key),
            originalTime = Screens_PlaybackTimeGetOriginal(key, data);

        if (time || ScreenObj[key].screenType === 2) {
            Main_textContent(ScreenObj[key].ids[8] + id, Play_timeS(time) + ' | ' + Play_timeS(originalTime));
            var div = Main_getElementById(ScreenObj[key].ids[7] + id);

            if (!time) {
                //timeout so the css changes is effective
                div.style.transition = 'none';
                Main_setTimeout(function () {
                    div.style.width = (time / originalTime) * 100 + '%';
                }, 25);
            } else {
                if (Settings_Obj_default('app_animations')) {
                    div.style.transition = '';
                }

                div.style.width = (time / originalTime) * 100 + '%';
            }
        }
    }

    Screens_UpdatePlaybackTimeId = Main_setTimeout(
        function () {
            Screens_UpdatePlaybackTime(key, id);
        },
        1000,
        Screens_UpdatePlaybackTimeId
    );
}

function Screens_ResetPlaybackTime(key, id) {
    if (!Screens_ObjNotNull(key)) {
        return;
    }

    var data = Main_Slice(ScreenObj[key].DataObj[id].image ? [] : ScreenObj[key].DataObj[id]),
        originalTime = Play_timeS(Screens_PlaybackTimeGetOriginal(key, data));

    Main_textContent(ScreenObj[key].ids[8] + id, originalTime);
}

function Screens_PlaybackTimeGetOriginal(key, data) {
    return data[ScreenObj[key].screenType === 1 ? 11 : 1];
}

function Screens_PlaybackTimeSetVodDuration(obj_id, key, value) {
    if (!value || value < 0) {
        return;
    }

    ScreenObj[key].DataObj[obj_id][11] = value / 1000;
}

function Screens_PlaybackTimeGetVodDuration(key) {
    var obj_id = ScreenObj[key].posY + '_' + ScreenObj[key].posX;

    OSInterface_updateScreenDuration('Screens_PlaybackTimeSetVodDuration', key, obj_id);
}

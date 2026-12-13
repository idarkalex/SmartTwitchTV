/*
 * SmartTwitchTV - Game info, stream info and thumbnail labels
 * Split from ScreensObj.js (behaviour unchanged, functions stay global).
 */

function ScreensObj_UpdateGameInfo(PlayVodClip, key) {
    var theUrl = Main_helix_api + 'games?id=' + Main_values.Main_gameSelected_id;

    BaseXmlHttpGet(theUrl, ScreensObj_UpdateGameInfoSuccess, noop_fun, PlayVodClip, key, true);
}

function ScreensObj_FormatTopClipVod(data, type) {
    var i = 0,
        j,
        i_length = data.length,
        j_length,
        game_id,
        game_name,
        nodes_array,
        node,
        retArray = [];

    for (i; i < i_length; i++) {
        if (!data[i].node[type]) {
            continue;
        }

        game_id = data[i].node.id;
        game_name = data[i].node.name;
        nodes_array = data[i].node[type].edges;
        j_length = nodes_array.length;
        j = 0;

        for (j; j < j_length; j++) {
            node = nodes_array[j].node;
            node.game_id = game_id;
            node.game_name = game_name;
            retArray.push(node);
        }
    }

    retArray.sort(function (a, b) {
        return b.viewCount - a.viewCount;
    });

    return retArray;
}

function ScreensObj_UpdateGameInfoSuccess(response, PlayVodClip, key) {
    response = JSON.parse(response);
    if (response.data && response.data.length) {
        Main_values.Main_gameSelected = response.data[0].name;
    }

    if (PlayVodClip === 1) {
        ScreensObj_SetTopLable(Main_values.Main_gameSelected, STR_LIVE);
    } else if (PlayVodClip === 2) {
        ScreensObj_SetTopLable(
            Main_values.Main_gameSelected,
            (ScreenObj[key].highlight ? STR_HIGHLIGHTS : STR_VODS) + STR_SPACE_HTML + Main_Periods[ScreenObj[key].periodPos - 1]
        );
    } else if (PlayVodClip === 3) {
        ScreensObj_SetTopLable(Main_values.Main_gameSelected, STR_CLIPS + STR_SPACE_HTML + Main_Periods[ScreenObj[key].periodPos - 1]);
    }
}

function ScreensObj_CheckIsMature(cell) {
    return Settings_value.enable_mature.defaultValue || (!cell.is_mature && !cell.isMature);
}

function ScreensObj_updateThumbInfo(key) {
    if (ScreenObj[key].screenType !== 0 || !Screens_ObjNotNull(key)) {
        return;
    }

    var obj = Screens_GetObj(key);

    ScreensObj_getStreamInfo(
        obj[14],
        key,
        ScreenObj[key].posY + '',
        ScreenObj[key].posX + '',
        obj[7],
        null,
        null,
        ScreensObj_ThumbInfoUpdate,
        noop_fun
    );
}

function ScreensObj_ThumbInfoUpdate(obj, checkResult, check_1, check_2, check_3) {
    if (!obj.data.length) {
        return;
    }

    var tempData = ScreensObj_LiveCellArray(obj.data[0]);

    if (check_3 !== tempData[7]) {
        return;
    }

    var key = parseInt(checkResult);
    var id = check_1 + '_' + check_2;

    if (!ScreenObj[key].DataObj[id]) {
        return;
    }

    var data = Screens_GetObjId(id, key);

    if (data[13] !== tempData[13]) {
        Main_innerHTML(ScreenObj[key].ids[10] + id, STR_SPACE_HTML + STR_FOR + tempData[4] + STR_SPACE_HTML + Main_GetViewerStrings(tempData[13]));
    }
    if (data[2] !== tempData[2]) {
        Main_innerHTML(ScreenObj[key].ids[11] + id, Main_ReplaceLargeFont(twemoji.parse(tempData[2])));
    }
    if (data[3] !== tempData[3]) {
        Main_innerHTML(ScreenObj[key].ids[12] + id, tempData[3] !== '' ? STR_PLAYING + tempData[3] : '');
    }
    if (data[14] === tempData[14]) {
        ScreenObj[key].DataObj[id] = tempData;
    }
}

function ScreensObj_getStreamInfo(userId, checkResult, check_1, check_2, check_3, check_4, check_5, callBackSuccess, callBackError) {
    if (!userId) {
        return;
    }

    var theUrl = Main_helix_api + 'streams?user_id=' + userId;

    BaseXmlHttpGetFull(theUrl, true, checkResult, check_1, check_2, check_3, check_4, check_5, callBackSuccess, callBackError);
}

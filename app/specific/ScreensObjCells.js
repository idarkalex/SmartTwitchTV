/*
 * SmartTwitchTV - Cell arrays, preview animation and animated VOD thumbs
 * Split from ScreensObj.js (behaviour unchanged, functions stay global).
 */

function ScreensObj_LiveQueryCellArray(cell) {
    var game = cell.stream.game,
        broadcaster = cell.stream.broadcaster;

    return [
        cell.stream.previewImageURL, //0
        broadcaster ? broadcaster.displayName : '', //1
        cell.stream.title, //2
        game ? game.displayName : '', //3
        Main_formatNumber(cell.stream.viewersCount), //4
        broadcaster && broadcaster.language ? '[' + broadcaster.language.toUpperCase() + ']' : '', //5
        broadcaster ? broadcaster.login : '', //6
        cell.stream.id.toString(), //7 broadcast id
        Main_is_rerun(cell.stream.type), //8
        broadcaster ? broadcaster.profileImageURL : '', //9
        broadcaster && broadcaster.roles ? broadcaster.roles.isPartner : '', //10
        Play_streamLiveAt(cell.stream.createdAt), //11
        cell.stream.createdAt, //12
        cell.stream.viewersCount, //13
        broadcaster ? broadcaster.id : null, //14
        broadcaster ? broadcaster.language : '', //15
        null, //16
        null, //17
        game ? game.id : null //18
    ];
}

function ScreensObj_LiveCellArray(cell, logo, partner) {
    return [
        cell.thumbnail_url, //0
        cell.user_name, //1
        cell.title, //2
        cell.game_name, //3
        Main_formatNumber(cell.viewer_count), //4
        cell.language ? '[' + cell.language.toUpperCase() + ']' : '', //5
        cell.user_login, //6
        cell.id ? cell.id.toString() : '', //7 broadcast id
        Main_is_rerun(cell.type), //8
        logo ? logo : null, //9
        partner ? partner : null, //10
        Play_streamLiveAt(cell.started_at), //11
        cell.started_at, //12
        cell.viewer_count, //13
        cell.user_id, //14
        cell.language, //15
        null, //16
        null, //17
        cell.game_id //18
    ];
}

function ScreensObj_VodCellArray(cell, isQuery, game_id, game_name) {
    if (isQuery) {
        return [
            ScreensObj_VodGetPreview(cell.thumbnailURLs[0], cell.animatedPreviewURL), //0
            cell.creator ? cell.creator.displayName : '', //1
            Main_videoCreatedAt(cell.createdAt), //2
            cell.game_name ? cell.game_name : game_name, //3
            Main_formatNumber(cell.viewCount), //4
            cell.language ? '[' + cell.language.toUpperCase() + ']' : '', //5
            cell.creator ? cell.creator.login : '', //6
            cell.id, //7
            cell.animatedPreviewURL, //8
            cell.language, //9
            twemoji.parse(cell.title), //10
            Play_timeHMS(cell.duration), //11
            cell.createdAt, //12
            cell.viewCount, //13
            cell.creator ? cell.creator.id : '', //14
            cell.duration, //15
            cell.game_id ? cell.game_id : game_id //16
        ];
    }

    return [
        ScreensObj_VodGetPreview(cell.thumbnail_url, null), //0
        cell.user_name, //1
        Main_videoCreatedAt(cell.created_at), //2
        cell.game_name ? cell.game_name : game_name, //3
        Main_formatNumber(cell.view_count), //4
        cell.language ? '[' + cell.language.toUpperCase() + ']' : '', //5
        cell.user_login, //6
        cell.id, //7
        null, //8
        cell.language, //9
        twemoji.parse(cell.title), //10
        Play_timeHMS(cell.duration), //11
        cell.created_at, //12
        cell.view_count, //13
        cell.user_id, //14
        cell.duration, //15
        cell.game_id ? cell.game_id : game_id //16
    ];
}

function ScreensObj_ClipCellArray(cell, isQuery, game_name) {
    if (isQuery) {
        return [
            cell.slug, //0
            cell.durationSeconds, //1
            cell.broadcaster ? cell.broadcaster.id : '', //2
            cell.game_name ? cell.game_name : game_name, //3
            cell.broadcaster ? cell.broadcaster.displayName : '', //4
            null, //5
            cell.broadcaster ? cell.broadcaster.login : '', //6
            cell.id, //7
            cell.video ? cell.video.id : null, //8
            cell.videoOffsetSeconds, //9
            twemoji.parse(cell.title), //10
            '[' + cell.language.toUpperCase() + ']', //11
            cell.created_at, //12
            cell.viewCount, //13
            Main_formatNumber(cell.viewCount), //14
            cell.thumbnailURL ? cell.thumbnailURL.replace('/preview.jpg', '/preview-' + Main_VideoSize + '.jpg') : cell.thumbnailURL, //15
            Main_videoCreatedAt(cell.createdAt), //16
            cell.language, //17
            cell.game_id //18
        ];
    }

    return [
        cell.id, //0
        cell.duration, //1
        cell.broadcaster_id, //2
        game_name, //3
        cell.broadcaster_name, //6
        null, //5
        cell.broadcaster_name ? cell.broadcaster_name.toLowerCase() : cell.broadcaster_name, //6
        cell.id, //7
        cell.video_id ? cell.video_id : null, //8
        cell.vod !== null ? -1 : null, //9
        twemoji.parse(cell.title), //10
        cell.language ? '[' + cell.language.toUpperCase() + ']' : '', //11
        cell.created_at, //12
        cell.view_count, //13
        Main_formatNumber(cell.view_count), //14
        cell.thumbnail_url, //15
        Main_videoCreatedAt(cell.created_at), //16
        cell.language, //17
        cell.game_id //18
    ];
}

function ScreensObj_ChannelCellArray(cell, isQuery) {
    if (isQuery) {
        return [cell.login, cell.id, cell.profileImageURL, cell.displayName, cell.roles.isPartner, cell.stream];
    }

    return [cell.broadcaster_login, cell.id, cell.thumbnail_url, cell.display_name, null];
}

function ScreensObj_ClipGetPeriod(periodPos) {
    if (periodPos === 4) return '';

    var date = '',
        today = new Date(),
        newDate = today,
        day = today.getDate(),
        month = today.getMonth() + 1,
        year = today.getFullYear();

    if (day < 10) day = '0' + day;
    if (month < 10) month = '0' + month;
    var dayEnd = '&ended_at=' + year + '-' + month + '-' + day + 'T23:59:59Z';

    newDate.setDate(newDate.getDate() - Main_Periods_Helix[periodPos]);
    day = newDate.getDate();
    month = newDate.getMonth() + 1;
    year = newDate.getFullYear();

    if (day < 10) day = '0' + day;
    if (month < 10) month = '0' + month;

    date = '&started_at=' + year + '-' + month + '-' + day + 'T00:00:00Z';

    date += dayEnd;

    return date;
}

function ScreensObj_VodGetPreview(preview, animated_preview_url) {
    //When the live hasn't yet ended the img is a default gray one, but the final is alredy generated for some reason not used
    // if (!Main_IsOn_OSInterface) {
    //     if (!Main_A_includes_B(preview + '', '404_processing') && !Main_A_includes_B(preview + '', 'cf_vods')) {
    //         console.log('Revise vod links');
    //     }
    // }

    if (!preview) {
        return null;
    }

    return Main_A_includes_B(preview + '', '404_processing')
        ? ScreensObj_VodGetPreviewFromAnimated(animated_preview_url)
        : preview.replace('%{width}x%{height}', Main_VideoSize);
}

function ScreensObj_VodGetPreviewFromAnimated(animated_preview_url) {
    if (!animated_preview_url) {
        return null;
    }

    var animated_preview = animated_preview_url.split('/');

    return (
        'https://static-cdn.jtvnw.net/cf_vods/' +
        animated_preview[2].split('.')[0] +
        '/' +
        animated_preview[3] +
        '/thumb/thumb0-' +
        Main_VideoSize +
        '.jpg'
    );
}

function ScreensObj_AnimateThumbId(screen) {
    Main_clearInterval(screen.AnimateThumbId);

    if (!Settings_Obj_default('videos_animation') || Play_PreviewId || screen.posY < 0) {
        return;
    }

    var div = Main_getElementById(screen.ids[5] + screen.posY + '_' + screen.posX);

    if (!screen.DataObj[screen.posY + '_' + screen.posX][8]) {
        ScreensObj_getVodAnimatedUrl(screen);
    } else {
        // Only load the animation if it can be loaded
        // This prevent starting animating before it has loaded or animated a empty image
        screen.Vod_newImg.onload = function () {
            this.onload = null;
            Main_AddClass(screen.ids[1] + screen.posY + '_' + screen.posX, 'opacity_zero');
            div.style.backgroundSize = div.offsetWidth + 'px';
            var frame = 0;
            screen.AnimateThumbId = Main_setInterval(
                function () {
                    // 10 = quantity of frames in the preview img
                    div.style.backgroundPosition = '0px ' + (++frame % 10) * -div.offsetHeight + 'px';
                },
                650,
                screen.AnimateThumbId
            );
        };

        screen.Vod_newImg.src = div.style.backgroundImage.replace(/url\(['"]?(.*?)['"]?\)/i, '$1');
    }
}

function ScreensObj_getVodAnimatedUrl(screen) {
    FullxmlHttpGet(
        PlayClip_BaseUrl,
        Play_base_backup_headers_Array,
        ScreensObj_getVodAnimatedUrlResult,
        noop_fun,
        screen.screen,
        screen.screen,
        'POST', //Method, null for get
        ScreensObj_getVodAnimatedUrlPost.replace('%x', screen.DataObj[screen.posY + '_' + screen.posX][7])
    );
}

function ScreensObj_getVodAnimatedUrlResult(resultObj, key) {
    if (resultObj.status === 200) {
        var obj = JSON.parse(resultObj.responseText);

        if (Screens_ObjNotNull(key) && obj.data && obj.data.video && obj.data.video.animatedPreviewURL) {
            ScreenObj[key].DataObj[ScreenObj[key].posY + '_' + ScreenObj[key].posX][8] = obj.data.video.animatedPreviewURL;
            var div = Main_getElementById(ScreenObj[key].ids[5] + ScreenObj[key].posY + '_' + ScreenObj[key].posX);
            div.style.cssText =
                'width: 100%; padding-bottom: 56.25%; background-size: 0 0; background-image: url(' + obj.data.video.animatedPreviewURL + ');';
            ScreensObj_AnimateThumbId(ScreenObj[key]);
        }
    }
}

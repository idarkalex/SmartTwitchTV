/*
 * SmartTwitchTV - Quality list extraction, selection and display
 * Split from Play.js (behaviour unchanged, functions stay global).
 */

function Play_SetQuality() {
    Play_SetPlayQuality(Settings_Obj_values('default_quality').replace(STR_SOURCE, 'source'));

    PlayVod_quality = Play_data.quality;
    PlayVod_qualityPlaying = Play_data.quality;
}

function Play_SetPlayQuality(quality) {
    Play_data.quality = quality;

    Play_data.qualityPlaying = Play_data.quality;

    Play_data_base.quality = Play_data.quality;
    Play_data_base.qualityPlaying = Play_data.qualityPlaying;
}

function Play_qualityChanged() {
    Play_data.qualityIndex = 1;

    for (var i = 0; i < Play_getQualitiesCount(); i++) {
        if (Play_data.qualities[i].id === Play_data.quality) {
            Play_data.qualityIndex = i;
            break;
        } else if (Main_A_includes_B(Play_data.qualities[i].id, Play_data.quality)) {
            //make shore to set a value before break out
            Play_data.qualityIndex = i;
        }
    }

    Play_SetPlayQuality(Play_data.qualities[Play_data.qualityIndex].id);

    Play_SetHtmlQuality(Play_info_quality);

    if (Main_IsOn_OSInterface) {
        OSInterface_SetQuality(Play_data.qualities[Play_data.qualityIndex].position);
    } else {
        Play_onPlayer();
    }
    //Play_PannelEndStart(1);
}

function Play_getQualities(Who_Called, skipchange) {
    if (!Main_IsOn_OSInterface) return;

    var baseQualities = OSInterface_getQualities();

    var result;

    if (baseQualities) {
        Play_getQualitiesFail = false;
        result = JSON.parse(baseQualities);

        var i = 0,
            len = result.length;

        //add the position to the obj, as we may change the order and need the position to use in Play_controls[Play_controlsQuality]
        for (i; i < len; i++) {
            result[i].position = i - 1;
        }

        //sort by resolution
        result.sort(function (a, b) {
            if (!a || !b) {
                return 0;
            }
            return parseInt(b.id.split('p')[0]) - parseInt(a.id.split('p')[0]);
        });

        if (result.length > 1) {
            result[1].id += ' | source';
        }

        if (Who_Called === 1) {
            Play_data.qualities = result;

            if (!skipchange && !PlayExtra_PicturePicture && !Play_MultiEnable) {
                if (!Main_A_includes_B(Play_data.quality, 'Auto')) {
                    Play_qualityChanged();
                }
            }

            if (Play_data.playlist) {
                Play_SetExternalQualities(Play_extractQualities(Play_data.playlist), 0, Play_data.data[1]);
                Main_Log('Play_data.playlist\n' + Play_data.playlist);
            }

            Play_qualityReset();
        } else {
            PlayVod_qualities = result;

            if (!skipchange) {
                if (!Main_A_includes_B(PlayVod_quality, 'Auto')) PlayVod_qualityChanged();
            }

            if (PlayVod_playlist) {
                Play_SetExternalQualities(Play_extractQualities(PlayVod_playlist), 0);
                Main_Log('PlayVod_playlist\n' + PlayVod_playlist);
            }
            PlayVod_qualityReset();
        }
    } else {
        Play_getQualitiesFail = true;
    }
}

function Play_SetExternalQualities(array, startPos, name) {
    var i;

    Play_controls[Play_controlsExternal].values = [];
    Play_ExternalUrls = [];

    for (i = array.length - 1; i >= startPos; i--) {
        Play_ExternalUrls.push(array[i].url);
        Play_controls[Play_controlsExternal].values.push(array[i].id);
    }

    Play_controls[Play_controlsExternal].defaultValue = Play_controls[Play_controlsExternal].values.length - 1;
    Play_controls[Play_controlsExternal].setLabel();

    Main_innerHTML('controls_text_title_' + Play_controlsExternal, STR_OPEN_EXTERNAL_PLAYER + (name ? STR_SPACE_HTML + '(' + name + ')' : ''));

    Main_Log('Play_SetExternalQualities ' + JSON.stringify(array) + ' name ' + name);
}

function Play_FixQualities(input) {
    var qualities = Play_extractQualities(input);

    if (qualities.length && qualities[0].truebitrate) {
        input = input.replace(qualities[0].bitrate, qualities[0].truebitrate);
    }

    return input;
}

function Play_extractQualities(input) {
    var result = [],
        addedResolution = {},
        marray,
        marray2,
        Regexp = /#EXT-X-MEDIA:(.)*\n#EXT-X-STREAM-INF:(.)*\n(.)*/g,
        Regexp2 = /NAME="(.+?)".*BANDWIDTH=(\d+).*CODECS="(.+?)".*FRAME-RATE=(\d+).*(http(.*))/g,
        id,
        res,
        frame;

    while ((marray = Regexp.exec(input))) {
        while ((marray2 = Regexp2.exec(marray[0].replace(/(\r\n|\n|\r)/gm, '')))) {
            id = marray2[1];

            if (!result.length) {
                //Live stream may have source word in it
                if (Main_A_includes_B(marray2[1], 'ource')) {
                    marray2[1] = marray2[1].replace('(', '| ').replace(')', '').replace('source', STR_SOURCE);
                }
            }

            //Prevent duplicated resolution 720p60 source and 720p60
            if (!addedResolution[id]) {
                res = parseInt(id.split('p')[0]);
                frame = Math.ceil(parseInt(marray2[4]) / 10) * 10;

                result.push({
                    id: res + 'p' + frame,
                    url: marray2[5],
                    bitrate: parseInt(marray2[2]),
                    resolution: res,
                    band: Play_extractBand(marray2[2]),
                    codec: Play_extractCodec(marray2[3]),
                    frame: frame
                });

                addedResolution[id] = 1;
            }
        }
    }

    //sort base on resolution as it may not come sorted
    result.sort(function (a, b) {
        if (!a || !b) {
            return 0;
        }
        return b.resolution - a.resolution;
    });

    //some vods don't have the source option
    if (result && result[0] && !Main_A_includes_B(result[0].id, 'ource')) {
        result[0].id += ' | ' + STR_SOURCE;
    }

    var i = 0,
        len = result.length;

    //remove not needed info from ID
    for (i; i < len; i++) {
        result[i].id = result[i].id.replace('av1', '');
        result[i].id = result[i].id + result[i].band + result[i].codec;
    }

    //Some stream have the wrong bitrate set what causes issue when selecting the best quality on auto playback
    if (result && result.length > 1 && result[0].bitrate < result[1].bitrate) {
        result[0].truebitrate = result[0].bitrate + result[1].bitrate;
    }

    return result;
}

function Play_extractBand(input) {
    input = parseInt(input);
    return input > 0 ? ' | ' + parseFloat(input / 1000000).toFixed(2) + 'Mbps' : '';
}

function Play_extractCodec(input) {
    if (Main_A_includes_B(input, 'avc')) return ' | AVC';
    else if (Main_A_includes_B(input, 'vp9')) return ' | VP9';
    else if (Main_A_includes_B(input, 'hvc') || Main_A_includes_B(input, 'hev')) return ' | HEVC';
    else if (Main_A_includes_B(input, 'av01')) return ' | AV1';
    else if (Main_A_includes_B(input, 'mp4')) return ' | MP4';

    return '';
}

function Play_onPlayer() {
    //Main_Log('Play_onPlayer');

    if (Main_IsOn_OSInterface && Play_isOn) {
        if (Play_SkipStartAuto) {
            OSInterface_FixViewPosition(0, 1);
        } else {
            OSInterface_StartAuto(Play_data.AutoUrl, Play_data.playlist, 1, 0, 0);
        }
    }

    if (Play_ChatEnable && !Play_isChatShown()) {
        Play_showChat();
    }

    Play_SetFullScreen(Play_isFullScreen);
    Play_Playing = true;
    Play_SkipStartAuto = false;

    Play_SetControlsVisibilityPlayer(1);
}

function Play_SetHtmlQuality(element) {
    var result = PlayUtils.setHtmlQuality(Play_data.qualities, Play_data.qualityIndex, element, Play_info_quality);
    if (!result) return;

    Play_data.quality = result.quality;
    Play_data_base.quality = result.quality;
    Main_innerHTMLWithEle(element, result.display);
}

function Play_PlayerCheck(mwhocall, errorCode) {
    // Called only by JAVA
    if (mwhocall === 1) {
        Play_SetPlayQuality('Auto');

        OSInterface_SetQuality(-1);
        OSInterface_RestartPlayer(1, 0, 0);
        Play_qualityDisplay(Play_getQualitiesCount, 0, Play_SetHtmlQuality, Play_controls[Play_controlsQuality]);
        Play_showWarningMiddleDialog(STR_PLAYER_LAG + Play_GetErrorCode(errorCode), 2000);
    } else if (mwhocall === 2) {
        PlayVod_quality = 'Auto';
        PlayVod_qualityPlaying = PlayVod_quality;
        OSInterface_SetQuality(-1);
        OSInterface_RestartPlayer(2, OSInterface_gettime(), 0);
        Play_qualityDisplay(PlayVod_getQualitiesCount, 0, PlayVod_SetHtmlQuality, Play_controls[Play_controlsQuality]);
        Play_showWarningMiddleDialog(STR_PLAYER_LAG + Play_GetErrorCode(errorCode), 2000);
    } else if (mwhocall === 3) {
        if (!navigator.onLine) Play_EndStart(false, mwhocall);
        else if (PlayClip_qualityIndex < PlayClip_getQualitiesCount() - 1) {
            PlayClip_qualityIndex++;
            Play_qualityDisplay(PlayClip_getQualitiesCount, PlayClip_qualityIndex, PlayClip_SetHtmlQuality, Play_controls[Play_controlsQuality]);
            PlayClip_qualityChanged();

            Play_showWarningMiddleDialog(STR_PLAYER_SOURCE + Play_GetErrorCode(errorCode), 2000);
        } else Play_EndStart(false, 3);
    }
}

function Play_qualityReset() {
    Play_data.quality = Play_data.qualityPlaying;
    Play_data_base.quality = Play_data.quality;
    Play_qualityIndexReset();
    Play_qualityDisplay(Play_getQualitiesCount, Play_data.qualityIndex, Play_SetHtmlQuality, Play_controls[Play_controlsQuality]);

    if (!Main_A_includes_B(Play_data.qualityPlaying, 'Auto')) Play_SetHtmlQuality(Play_info_quality);
}

function Play_getMbps(value) {
    value = (parseInt(value) / 1000000).toFixed(2);

    return parseInt(value) < 10 ? STR_SPACE_HTML + STR_SPACE_HTML + value : value;
}

function Play_ShowVideoQuality(who_called, value) {
    if (!value) {
        if (!who_called) {
            Play_SetHtmlQuality(Play_info_quality);
        } else {
            PlayVod_SetHtmlQuality(Play_info_quality);
        }
    } else {
        Main_innerHTML('stream_quality', value);
    }
}

function Play_getQualitiesCount() {
    return Play_data.qualities.length;
}

function Play_qualityDisplay(getQualitiesCount, qualityIndex, callback, obj) {
    var doc_up = obj.doc_up,
        doc_down = obj.doc_down,
        total = getQualitiesCount();

    if (total === 1) {
        doc_up.classList.add('hide');
        doc_down.classList.add('hide');
    } else if (!qualityIndex) {
        doc_up.classList.remove('hide');
        doc_down.classList.remove('hide');

        doc_up.style.opacity = '0.2';
        doc_down.style.opacity = '1';
    } else if (qualityIndex === total - 1) {
        doc_up.classList.remove('hide');
        doc_down.classList.remove('hide');

        doc_up.style.opacity = '1';
        doc_down.style.opacity = '0.2';
    } else {
        doc_up.classList.remove('hide');
        doc_down.classList.remove('hide');

        doc_up.style.opacity = '1';
        doc_down.style.opacity = '1';
    }

    callback(obj.doc_name);
}

function Play_qualityIndexReset() {
    if (PlayExtra_PicturePicture || Play_MultiEnable) return;

    Play_data.qualityIndex = PlayUtils.qualityIndexReset(Play_data.qualities, Play_data.quality, Play_getQualitiesCount);

    if (Play_data.qualities[Play_data.qualityIndex]) {
        Play_qualityTitleReset(Play_data.qualities[Play_data.qualityIndex].id);
    }
}

function Play_qualityTitleReset(title) {
    Main_textContent('controls_text_title_' + Play_controlsQuality, STR_QUALITY + ' - ' + title);
}

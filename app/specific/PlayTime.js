/*
 * SmartTwitchTV - Time formatting helpers and live/watching time
 * Split from Play.js (behaviour unchanged, functions stay global).
 */

function Play_timeS(time) {
    var seconds, minutes, hours;
    time = Math.round(Math.max(0, time));

    seconds = Play_lessthanten(parseInt(time) % 60);

    time = Math.floor(time / 60);
    minutes = Play_lessthanten(time % 60);

    time = Math.floor(time / 60);
    hours = Play_lessthanten(time);

    //final time 00:00 or 00:00:00
    return !time ? minutes + ':' + seconds : hours + ':' + minutes + ':' + seconds;
}

function Play_timeMs(time) {
    return Play_timeS(parseInt(time / 1000));
}

function Play_streamLiveAt(time) {
    //time in '2017-10-27T13:27:27Z'
    return Play_timeMs(Main_date_Ms - new Date(time).getTime());
}

function Play_streamLiveAtWitDate(dateNow, time) {
    //time in '2017-10-27T13:27:27Z'
    return Play_timeMs(dateNow - new Date(time).getTime());
}

function Play_MinFromSec(seconds) {
    var min = Math.floor(seconds / 60);
    var sec = seconds % 60;
    return min + ':' + Play_lessthanten(sec);
}

function Play_didSignChange(prev, current) {
    return prev * current < 0;
}

function Play_timeDay(time) {
    var minutes, hours, days;

    time = Math.floor(parseInt(time / 1000) / 60);
    minutes = time % 60;

    time = Math.floor(time / 60);
    hours = time % 24;

    days = Math.floor(time / 24);

    //final time 0m or 23h 59m or 1d 23h 59m
    return (days ? days + 'd ' : '') + (hours ? hours + 'h ' : '') + minutes + 'm';
}

function Play_RefreshWatchingTime() {
    var dateNow = new Date().getTime();

    if (Play_MultiEnable) {
        var extraText = Play_Multi_MainBig ? 'big' : 'small',
            i;

        for (i = 0; i < 4; i++) {
            if (Play_MultiArray[i].data.length > 0) {
                Main_textContentWithEle(
                    Play_infoMultiWatchingTime[i][extraText],
                    STR_WATCHING + Play_timeMs(dateNow - Play_MultiArray[i].watching_time)
                );
                Main_textContentWithEle(
                    Play_infoMultiLiveTime[i][extraText],
                    Play_GetLiveTime(dateNow, Play_MultiArray[i].data[12], Play_MultiArray[i].watching_time)
                );
            } else {
                Main_innerHTMLWithEle(Play_infoMultiWatchingTime[i][extraText], STR_SPACE_HTML);
                Main_innerHTMLWithEle(Play_infoMultiLiveTime[i][extraText], STR_SPACE_HTML);
            }
        }
    } else if (PlayExtra_PicturePicture) {
        Main_textContentWithEle(Play_infoPPWatchingTime[0], STR_WATCHING + Play_timeMs(dateNow - Play_data.watching_time));
        Main_textContentWithEle(Play_infoPPLiveTime[0], Play_GetLiveTime(dateNow, Play_data.data[12], Play_data.watching_time));

        Main_textContentWithEle(Play_infoPPWatchingTime[1], STR_WATCHING + Play_timeMs(dateNow - PlayExtra_data.watching_time));
        Main_textContentWithEle(Play_infoPPLiveTime[1], Play_GetLiveTime(dateNow, PlayExtra_data.data[12], Play_data.watching_time));
    } else if (Play_StayDialogVisible()) {
        Main_textContentWithEle(Play_infoLiveTime, STR_WAITING + Play_timeMs(dateNow - Play_data.watching_time));
        Main_textContentWithEle(Play_infoWatchingTime, '');
        Main_textContent('stream_live_viewers', '');

        return;
    } else {
        Main_textContentWithEle(Play_infoWatchingTime, ', ' + STR_WATCHING + Play_timeMs(dateNow - Play_data.watching_time));
        Main_textContentWithEle(Play_infoLiveTime, Play_GetLiveTime(dateNow, Play_data.data[12], Play_data.watching_time));
    }
}

//Server time info may be wrong resulting in too big time
function Play_GetLiveTime(dateNow, Time, watching_time) {
    return STR_SINCE + Play_streamLiveAtWitDate(dateNow, Time && parseInt(Time) ? Time : watching_time);
}

/*
 * SmartTwitchTV - Watch history and background workers
 * Split from Main.js (behaviour unchanged, functions stay global).
 */

function Main_Set_history(type, Data, skipUpdateDate) {
    if (
        !AddUser_IsUserSet() ||
        !Data ||
        !Data[0] || //Check is user is set, and data is valid
        (type === 'live' && ScreenObj[Main_HistoryLive].histPosX[1]) || //Check if the history for this type is enable
        (type === 'vod' && ScreenObj[Main_HistoryVod].histPosX[1]) ||
        (type === 'clip' && ScreenObj[Main_HistoryClip].histPosX[1])
    ) {
        return;
    }

    var ArrayPos = Main_history_GetById(type, Data[7]);
    Main_history_Clean_deleted(type, Data[7]);

    if (ArrayPos) {
        ArrayPos.data = Main_Slice(Data);
        ArrayPos.date = !skipUpdateDate ? new Date().getTime() : ArrayPos.date;
        ArrayPos.game = Data[3];
        ArrayPos.views = Data[13];
    } else {
        //Limit size to 2000
        if (Main_values_History_data[AddUser_UsernameArray[0].id][type].length > 1999) {
            //Sort by oldest first to delete the oldest
            Main_values_History_data[AddUser_UsernameArray[0].id][type].sort(function (a, b) {
                return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
            });

            if (type === 'vod' || type === 'clip') {
                Main_history_Watched_Obj[Main_values_History_data[AddUser_UsernameArray[0].id][type][0].data[7]] = 0;
            }

            Main_values_History_data[AddUser_UsernameArray[0].id][type].shift();
        }

        Main_values_History_data[AddUser_UsernameArray[0].id][type].push({
            data: Main_Slice(Data),
            date: new Date().getTime(),
            name: Data[6] ? Data[6].toLowerCase() : '',
            game: Data[3],
            id: Data[7],
            views: Data[13],
            created_at: new Date(Data[12]).getTime(),
            watched: 0
        });

        if (type === 'live') {
            //Sort live by id this allows to always show the newst first even by sorting by othrs tipe
            //this allows to get with are alredy VOD easier when there is more then one broadcast for the same streamer
            Main_values_History_data[AddUser_UsernameArray[0].id][type].sort(function (a, b) {
                return a.id > b.id ? -1 : a.id < b.id ? 1 : 0;
            });
        }
    }

    Main_setHistoryItem();
}

function Main_history_SetVod_Watched() {
    if (!AddUser_UserIsSet()) {
        return;
    }

    Main_history_Watched_Obj = {};

    var array = Main_values_History_data[AddUser_UsernameArray[0].id].vod,
        i = 0,
        len = array.length;

    for (i; i < len; i++) {
        Main_history_Watched_Obj[array[i].data[7]] = (array[i].watched / array[i].data[11]) * 100;
    }

    array = Main_values_History_data[AddUser_UsernameArray[0].id].clip;
    i = 0;
    len = array.length;

    for (i; i < len; i++) {
        Main_history_Watched_Obj[array[i].data[7]] = (array[i].watched / array[i].data[1]) * 100;
    }
}

function Main_history_Exist(type, id) {
    var index = 0,
        len = Main_values_History_data[AddUser_UsernameArray[0].id][type].length;

    id = id.toString();

    for (index; index < len; index++) {
        if (Main_values_History_data[AddUser_UsernameArray[0].id][type][index].id.toString() === id) {
            return index;
        }
    }

    return -1;
}

function Main_history_Clean_deleted(type, id) {
    Screens_checkDeleteObj();

    id = id.toString();

    delete Main_values_History_data[AddUser_UsernameArray[0].id].deleted[type][id];
}

function Main_history_GetById(type, id) {
    var index = 0,
        len = Main_values_History_data[AddUser_UsernameArray[0].id][type].length,
        arrayPos;

    id = id.toString();

    for (index; index < len; index++) {
        arrayPos = Main_values_History_data[AddUser_UsernameArray[0].id][type][index];

        if (arrayPos.id.toString() === id) {
            return arrayPos;
        }
    }

    return null;
}

function Main_history_Find_Vod_In_Live(id) {
    var index = 0,
        len = Main_values_History_data[AddUser_UsernameArray[0].id].live.length;

    for (index; index < len; index++) {
        if (
            Main_values_History_data[AddUser_UsernameArray[0].id].live[index].forceVod &&
            Main_values_History_data[AddUser_UsernameArray[0].id].live[index].vodid === id
        ) {
            return index;
        }
    }

    return -1;
}

function Main_history_UpdateLiveVod(id, vod, vodimg) {
    if (!AddUser_IsUserSet() || ScreenObj[Main_HistoryLive].histPosX[1]) return;

    var index = Main_history_Exist('live', id.toString());

    if (index > -1) {
        Main_values_History_data[AddUser_UsernameArray[0].id].live[index].vodid = vod;
        Main_values_History_data[AddUser_UsernameArray[0].id].live[index].vodimg = vodimg;

        Main_setHistoryItem();
    }
}

function Main_history_UpdateVodClip(id, time, type) {
    if (
        !AddUser_IsUserSet() ||
        (type === 'vod' && ScreenObj[Main_HistoryVod].histPosX[1]) ||
        (type === 'clip' && ScreenObj[Main_HistoryClip].histPosX[1])
    )
        return;

    var index = Main_history_Exist(type, id);

    if (index > -1) {
        var ArrayPos = Main_values_History_data[AddUser_UsernameArray[0].id][type][index];

        Main_values_History_data[AddUser_UsernameArray[0].id][type][index].date = new Date().getTime();
        Main_values_History_data[AddUser_UsernameArray[0].id][type][index].watched = time;

        var isVod = type === 'vod';
        Main_history_Watched_Obj[ArrayPos.data[7]] = (time / (isVod ? ArrayPos.data[11] : ArrayPos.data[1])) * 100;

        //If this is live that becomes a VOD update the until to avoid confusion if playing it from live history
        if (isVod) {
            Main_history_UpdateLiveVodDate(time, ArrayPos.data[7]);
        }

        Main_setHistoryItem();
    }
}

function Main_history_UpdateLiveVodDate(time, Vod_Id) {
    var index = Main_history_Exist_By_VOD_Id(Vod_Id);

    if (index > -1) {
        var ArrayPos = Main_values_History_data[AddUser_UsernameArray[0].id].live[index];

        time = time * 1000;
        var mDate = time + new Date(ArrayPos.data[12]).getTime();
        Main_values_History_data[AddUser_UsernameArray[0].id].live[index].date = mDate;

        Screens_UpdateLiveHistoryUntil(Vod_Id, time);
    }
}

function Main_history_Exist_By_VOD_Id(id) {
    var index = 0,
        len = Main_values_History_data[AddUser_UsernameArray[0].id].live.length;

    id = id.toString();

    for (index; index < len; index++) {
        if (
            Main_values_History_data[AddUser_UsernameArray[0].id].live[index] &&
            Main_values_History_data[AddUser_UsernameArray[0].id].live[index].vodid &&
            Main_values_History_data[AddUser_UsernameArray[0].id].live[index].vodid.toString() === id
        ) {
            return index;
        }
    }

    return -1;
}

function Main_Restore_history(skipDrive) {
    Main_values_History_data = Screens_assign(Main_values_History_data, Main_getItemJson(Main_values_History_data_ItemName, {}));

    Main_HistoryClean();

    Main_history_SetVod_Watched();
    Main_UpdateBlockedHomeScreen();

    if (!skipDrive) {
        GDriveRestore();
    }
}

function Main_HistoryClean() {
    var obj = Main_values_History_data;
    var limit = 1000;

    for (var key in obj) {
        if (obj.hasOwnProperty(key) && obj[key].deleted) {
            for (var innerKey in obj[key].deleted) {
                Main_trimObject(obj[key].deleted[innerKey], limit);
            }
        }
    }
}

function Main_History_Sort(array, msort, direction) {
    if (direction) {
        //a-z
        array.sort(function (a, b) {
            return a[msort] < b[msort] ? -1 : a[msort] > b[msort] ? 1 : 0;
        });
    } else {
        //z-a
        array.sort(function (a, b) {
            return a[msort] > b[msort] ? -1 : a[msort] < b[msort] ? 1 : 0;
        });
    }
}

function Main_setHistoryItem(time) {
    Main_setHistoryItemId = Main_setTimeout(Main_SaveHistoryItem, time ? time : 1000, Main_setHistoryItemId);
}

function Main_SaveHistoryItem() {
    var string = JSON.stringify(Main_values_History_data);
    Main_setItem(Main_values_History_data_ItemName, string);

    Main_UpdateBlockedHomeScreen();
}

function Main_SetWorker() {
    var blobURL = URL.createObjectURL(
        new Blob(
            [
                '(',

                function () {
                    this.addEventListener('message', function (event) {
                        var xmlHttp = new XMLHttpRequest();
                        xmlHttp.responseType = 'blob';
                        xmlHttp.open('GET', event.data, true);
                        xmlHttp.timeout = 30000;
                        xmlHttp.send();
                    });
                }.toString(),

                ')()'
            ],
            {type: 'application/javascript'}
        )
    );

    Main_ImageLoaderWorker = new Worker(blobURL);
}

function Main_SetHistoryworker() {
    var blobURL = URL.createObjectURL(
        new Blob(
            [
                '(',

                function () {
                    this.addEventListener('message', function (event) {
                        var theUrl, onload;

                        if (event.data.type === 1) {
                            //Live check if is a vod

                            theUrl = 'https://api.twitch.tv/helix/streams?user_id=' + event.data.obj.data[14];

                            onload = function (obj) {
                                if (obj.status === 200) {
                                    var response = JSON.parse(obj.responseText);

                                    if (response.data && response.data.length) {
                                        if (obj.mData.obj.data[7].toString() !== response.data[0].id.toString()) {
                                            this.postMessage({
                                                data: obj.mData.obj.data[7],
                                                ended: true,
                                                type: event.data.type
                                            });
                                        } else {
                                            this.postMessage({
                                                data: response.data[0],
                                                ended: false,
                                                type: event.data.type
                                            });
                                        }
                                    } else {
                                        this.postMessage({
                                            data: obj.mData.obj.data[7],
                                            ended: true,
                                            type: event.data.type
                                        });
                                    }
                                }
                            };
                        } else if (event.data.type === 'live' || event.data.type === 'vod') {
                            //Live that is not a VOD or VOD
                            var isLiveVod = event.data.type === 'live';

                            theUrl = 'https://api.twitch.tv/helix/videos?id=' + (isLiveVod ? event.data.obj.vodid : event.data.obj.data[7]);

                            onload = function (obj) {
                                if (obj.status !== 200) {
                                    var message = JSON.parse(obj.responseText).message;

                                    //VOD was deleted
                                    if (message && typeof message === 'string') {
                                        message = message.toLowerCase();

                                        if (message.indexOf('not found') > -1 && message.indexOf(obj.mData.obj.data[7] > -1)) {
                                            this.postMessage({
                                                data: obj.mData.obj.data[7],
                                                type: obj.mData.type,
                                                delete: true
                                            });
                                        }
                                    }
                                } else if (isLiveVod) {
                                    //Update vod image
                                    this.postMessage({
                                        data: obj.mData.obj.data[7],
                                        type: obj.mData.type,
                                        updateobj: JSON.parse(obj.responseText),
                                        delete: false
                                    });
                                } else {
                                    var response = JSON.parse(obj.responseText);

                                    if (response.data && !response.data[0]) {
                                        this.postMessage({
                                            data: obj.mData.obj.data[7],
                                            type: obj.mData.type,
                                            delete: true
                                        });
                                    }
                                }
                            };
                        } else if (event.data.type === 'clip') {
                            //Clip

                            theUrl = 'https://api.twitch.tv/helix/clips?id=' + event.data.obj.data[0];

                            onload = function (obj) {
                                if (obj.status === 200) {
                                    var data = JSON.parse(obj.responseText).data;

                                    //Clip was deleted
                                    if (!data.length) {
                                        this.postMessage({
                                            data: obj.mData.obj.data[7],
                                            type: obj.mData.type,
                                            delete: true
                                        });
                                    }
                                }
                            };
                        }

                        setTimeout(
                            function () {
                                var xmlHttp = new XMLHttpRequest();

                                xmlHttp.mData = event.data;

                                xmlHttp.open('GET', theUrl, true);
                                xmlHttp.timeout = 30000;

                                if (event.data.header) {
                                    for (var i = 0; i < event.data.header.length; i++) {
                                        xmlHttp.setRequestHeader(event.data.header[i][0], event.data.header[i][1]);
                                    }
                                } else {
                                    xmlHttp.setRequestHeader('Client-ID', '5seja5ptej058mxqy7gh5tcudjqtm9');
                                    xmlHttp.setRequestHeader('Accept', 'application/vnd.twitchtv.v5+json');
                                }

                                xmlHttp.onreadystatechange = function () {
                                    if (this.readyState === 4) onload(this);
                                };

                                xmlHttp.send(null);
                            },
                            event.data.delay ? event.data.delay * 50 : 0
                        );
                    });
                }.toString(),

                ')()'
            ],
            {type: 'application/javascript'}
        )
    );

    BradcastCheckerWorker = new Worker(blobURL);

    BradcastCheckerWorker.addEventListener('message', function (event) {
        //Minor delay to not block Main tread when the workers return values
        Main_setTimeout(function () {
            var index;

            if (event.data.type === 1) {
                //live that is now a valid vod

                if (event.data.ended) {
                    index = Main_history_Exist('live', event.data.data);

                    if (index > -1) {
                        if (Main_values_History_data[AddUser_UsernameArray[0].id].live[index].vodid) {
                            Main_values_History_data[AddUser_UsernameArray[0].id].live[index].forceVod = true;

                            Main_StartHistoryworkerBradcast(
                                Main_values_History_data[AddUser_UsernameArray[0].id].live[index],
                                'live',
                                AddUser_UserHasToken() ? Main_Bearer_User_Headers : Main_Bearer_Headers
                            );
                        } else {
                            //delete the live entry as it doesn't have a VOD
                            Screens_deleteFromHistory('live', Main_values_History_data[AddUser_UsernameArray[0].id].live, index, 1);
                        }
                    }
                } else {
                    Main_Set_history('live', ScreensObj_LiveCellArray(event.data.data), true);
                }
            } else if (event.data.type === 'live') {
                var vodInfo = event.data.updateobj && event.data.updateobj.data ? event.data.updateobj.data[0] : null;

                if (!vodInfo || event.data.delete) {
                    index = Main_history_Exist(event.data.type, event.data.data);

                    if (index > -1) {
                        //delete the live that is now a vod entry as it no longer exist
                        Screens_deleteFromHistory(event.data.type, Main_values_History_data[AddUser_UsernameArray[0].id][event.data.type], index, 1);
                    }
                } else {
                    if (vodInfo && vodInfo.thumbnail_url && vodInfo.thumbnail_url !== '') {
                        Main_history_UpdateLiveVod(event.data.data, vodInfo.id, vodInfo.thumbnail_url.replace('%{width}x%{height}', Main_VideoSize));
                    }
                }
            } else if ((event.data.type === 'vod' || event.data.type === 'clip') && event.data.delete) {
                index = Main_history_Exist(event.data.type, event.data.data);

                if (index > -1) {
                    //delete the entry as its content no longer exist

                    Screens_deleteFromHistory(event.data.type, Main_values_History_data[AddUser_UsernameArray[0].id][event.data.type], index, 1);
                }
            }
            Main_setHistoryItem(10000);
        }, 10);
    });
}

//Check if a live in history has become a VOD
function Main_StartHistoryworker() {
    if (!AddUser_IsUserSet() || !BradcastCheckerWorker) {
        return;
    }

    var array = Main_values_History_data[AddUser_UsernameArray[0].id].live,
        i = array.length,
        header;

    if (AddUser_UserHasToken()) {
        header = Main_Bearer_User_Headers;
    } else {
        header = Main_Bearer_Headers;
    }

    while (i--) {
        if (array[i] && !array[i].forceVod) {
            if (array[i].data[14] && array[i].data[14] !== '') {
                Main_StartHistoryworkerBradcast(array[i], 1, header);
            } else {
                Screens_deleteFromHistory('live', array, i, 1);
            }
        }
    }
}

function Main_StartHistoryworkerBradcast(obj, type, header) {
    BradcastCheckerWorker.postMessage({
        obj: obj,
        type: type,
        header: header
    });
}

//Check if a VOD in history has ben deleted
function Main_RunVODWorker() {
    if (ScreenObj[Main_HistoryVod].histPosX[3] || Main_isStopped || !AddUser_IsUserSet() || Boolean(!BradcastCheckerWorker)) return;

    var array = Main_values_History_data[AddUser_UsernameArray[0].id].vod,
        len = array.length,
        i = len - 1,
        header;

    if (AddUser_UserHasToken()) {
        header = Main_Bearer_User_Headers;
    } else {
        header = Main_Bearer_Headers;
    }

    for (i; i >= 0; i--) {
        //TODO remove this workaround after some updates
        if (array[i].data[2] && typeof array[i].data[2] === 'string') {
            array[i].data[2] = array[i].data[2].replace('Streamed', '');
        }

        if (array[i].data[4] && typeof array[i].data[4] === 'string') {
            array[i].data[4] = array[i].data[4].replace('Views', '');
        }

        BradcastCheckerWorker.postMessage({
            obj: array[i],
            type: 'vod',
            delay: i,
            header: header
        });
    }

    Main_setTimeout(Main_RunLiveVODWorker, 60000);
}

//Check if a Live that is now VOD in Live history has ben deleted
function Main_RunLiveVODWorker() {
    if (ScreenObj[Main_HistoryLive].histPosX[3] || Main_isStopped || !AddUser_IsUserSet() || !BradcastCheckerWorker) return;

    var array = Main_values_History_data[AddUser_UsernameArray[0].id].live,
        len = array.length,
        i = len - 1,
        header;

    if (AddUser_UserHasToken()) {
        header = Main_Bearer_User_Headers;
    } else {
        header = Main_Bearer_Headers;
    }

    for (i; i >= 0; i--) {
        //TODO remove this workaround after some updates
        array[i].data[11] = array[i].data[11].replace('Since', '');
        array[i].data[4] = array[i].data[4].replace('Viewers', '');

        if (array[i].forceVod) {
            if (array[i].vodid) {
                BradcastCheckerWorker.postMessage({
                    obj: array[i],
                    type: 'live',
                    delay: i,
                    header: header
                });
            } else {
                //delete the live entry as it doesn't have a VOD
                Screens_deleteFromHistory('live', Main_values_History_data[AddUser_UsernameArray[0].id].live, i, 1);
            }
        }
    }
}

//Check if a CLIP in history has ben deleted
function Main_RunClipWorker() {
    if (ScreenObj[Main_HistoryClip].histPosX[3] || Main_isStopped || !AddUser_IsUserSet() || !BradcastCheckerWorker) return;

    var array = Main_values_History_data[AddUser_UsernameArray[0].id].clip;

    var len = array.length,
        i = len - 1,
        header;

    if (AddUser_UserHasToken()) {
        header = Main_Bearer_User_Headers;
    } else {
        header = Main_Bearer_Headers;
    }

    for (i; i >= 0; i--) {
        //TODO remove this workaround after some updates
        array[i].data[16] = array[i].data[16].replace('Created', '');
        array[i].data[14] = array[i].data[14].replace('Views', '');

        BradcastCheckerWorker.postMessage({
            obj: array[i],
            type: 'clip',
            delay: i,
            header: header
        });
    }
}

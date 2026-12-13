/*
 * SmartTwitchTV - XML HTTP helpers and header setup
 * Split from Main.js (behaviour unchanged, functions stay global).
 */

function processCode(pageUrl) {
    //Main_Log("processCode");
    var code = '';
    code = pageUrl.match(/code=(\w+)/);
    if (code) {
        code = code[1];
        CheckPage('?code=' + code);
        //Main_Log('if code ' + code);
        Main_newUsercode = code;
    } else {
        //Main_Log('else code ' + code);
        CheckPage('');
        Main_newUsercode = 0;
    }
}

//Redirect to assets if running from it
function CheckPage(pageUrlCode) {
    if (Main_IsOn_OSInterface) {
        var PageUrl = OSInterface_mPageUrl();
        if (PageUrl) {
            if (!Main_A_includes_B(window.location.href, 'asset') && Main_A_includes_B(PageUrl, 'asset')) {
                OSInterface_mloadUrl(PageUrl + pageUrlCode);
                return;
            }
        }
    }
}

function BaseXmlHttpGet(theUrl, callbackSuccess, calbackError, key, checkResult, UseHeaders) {
    var headers;

    if (UseHeaders) {
        if (AddUser_UserHasToken()) {
            Main_Bearer_User_Headers[1][1] = Bearer + AddUser_UsernameArray[0].access_token;

            headers = Main_Bearer_User_Headers;
        } else {
            headers = Main_Bearer_Headers;
        }
    }

    if (Main_IsOn_OSInterface) {
        OSInterface_BaseXmlHttpGet(
            theUrl,
            DefaultHttpGetTimeout,
            null,
            null,
            UseHeaders ? JSON.stringify(headers) : null,
            'Main_CheckBasexmlHttpGet',
            checkResult,
            key,
            callbackSuccess.name,
            calbackError.name
        );
    } else {
        var xmlHttp = new XMLHttpRequest(),
            i = 0;

        xmlHttp.open('GET', theUrl, true);
        xmlHttp.timeout = DefaultHttpGetTimeout;

        if (UseHeaders) {
            for (i; i < headers.length; i++) {
                xmlHttp.setRequestHeader(headers[i][0], headers[i][1]);
            }
        }

        xmlHttp.onreadystatechange = function () {
            if (this.readyState === 4) {
                Main_BasexmlHttpStatus(this, key, callbackSuccess, calbackError, checkResult);
            }
        };

        xmlHttp.send(null);
    }
}

function Main_CheckBasexmlHttpGet(result, key, callbackSuccess, calbackError, checkResult) {
    Main_BasexmlHttpStatus(
        JSON.parse(result),
        key,
        eval(callbackSuccess), // jshint ignore:line
        eval(calbackError), // jshint ignore:line
        checkResult
    );
}

function Main_BasexmlHttpStatus(obj, key, callbackSuccess, calbackError, checkResult) {
    if (obj.status === 200) {
        callbackSuccess(obj.responseText, key, checkResult); // jshint ignore:line

        return;
    } else if (obj.status === 401 || obj.status === 403) {
        //token expired

        if (AddUser_UserHasToken()) {
            AddCode_validateToken(0);
        } else {
            AddCode_AppToken();
        }
    }

    calbackError(key, checkResult, obj); // jshint ignore:line
}

function Main_GetHeader(HeaderQuatity, access_token) {
    if (HeaderQuatity) {
        var array = [];
        if (access_token) Main_Headers[2][1] = access_token;

        for (var i = 0; i < HeaderQuatity; i++) array.push([Main_Headers[i][0], Main_Headers[i][1]]);

        return array;
    } else return [];
}

function HttpGetSetMainHeader() {
    Main_Bearer_Headers = [
        [clientIdHeader, AddCode_clientId],
        [Bearer_Header, Bearer + AddCode_main_token]
    ];
}

function HttpGetSetUserHeader() {
    Main_Bearer_User_Headers = [[clientIdHeader, AddCode_backup_client_id]];
    Main_OAuth_User_Headers = [[clientIdHeader, AddCode_backup_client_id]];
    var header = [[clientIdHeader, AddCode_backup_client_id]];

    if (AddUser_UserIsSet()) {
        Main_Bearer_User_Headers.push([Bearer_Header, Bearer + AddUser_UsernameArray[0].access_token]);
        Main_OAuth_User_Headers.push([Bearer_Header, Main_OAuth + AddUser_UsernameArray[0].access_token]);
        header.push([Bearer_Header, Main_OAuth + AddUser_UsernameArray[0].access_token]);
    }

    Play_Headers = JSON.stringify(header);
    Play_Headers_Anonymous = JSON.stringify([[clientIdHeader, AddCode_backup_client_id]]); // no OAuth = anonymous token = fewer ads
}

function FullxmlHttpGet(theUrl, Headers, callbackSuccess, calbackError, key, checkResult, Method, postMessage) {
    if (Main_IsOn_OSInterface) {
        OSInterface_BaseXmlHttpGet(
            theUrl,
            DefaultHttpGetTimeout,
            postMessage,
            Method ? Method : null,
            Headers ? JSON.stringify(Headers) : null,
            'Main_CheckFullxmlHttpGet',
            checkResult,
            key,
            callbackSuccess.name,
            calbackError.name
        );
    } else {
        var xmlHttp = new XMLHttpRequest();

        xmlHttp.open(Method ? Method : 'GET', theUrl, true);
        xmlHttp.timeout = DefaultHttpGetTimeout;

        if (Headers) {
            var i = 0,
                len = Headers.length;

            for (i; i < len; i++) xmlHttp.setRequestHeader(Headers[i][0], Headers[i][1]);
        }

        xmlHttp.onreadystatechange = function () {
            if (this.readyState === 4) {
                callbackSuccess(this, key, checkResult);
            }
        };

        xmlHttp.send(postMessage ? postMessage : null);
    }
}

function Main_CheckFullxmlHttpGet(result, key, callbackSuccess, callBackError, checkResult) {
    // prettier-ignore
    eval(callbackSuccess)(// jshint ignore:line
        JSON.parse(result),
        key,
        checkResult
        //eval(callBackError)// jshint ignore:line
    );
}

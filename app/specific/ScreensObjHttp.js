/*
 * SmartTwitchTV - Full XML HTTP request helper
 * Split from ScreensObj.js (behaviour unchanged, functions stay global).
 */

function BaseXmlHttpGetFull(
    theUrl,
    UseHeaders,
    checkResult,
    check_1,
    check_2,
    check_3,
    check_4,
    check_5,
    callBackSuccess,
    callBackError,
    postMessage,
    Method
) {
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
        OSInterface_XmlHttpGetFull(
            theUrl, //String urlString
            DefaultHttpGetTimeout, //int timeout
            postMessage ? postMessage : null, // String postMessage
            Method ? Method : null, //String Method
            UseHeaders ? JSON.stringify(headers) : null, //String JsonHeadersArray
            'BaseXmlHttpGetFull_Process', //String callback
            checkResult, //long checkResult
            check_1, //String check_1
            check_2, //String check_2
            check_3, // String check_3
            check_4, // reserved for token result String check_4
            check_5, // String check_5
            callBackSuccess.name, //String callBackSuccess
            callBackError.name //String callBackError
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
                BaseXmlHttpGetFull_Process_End(this, checkResult, check_1, check_2, check_3, check_4, check_5, callBackSuccess, callBackError);
            }
        };

        xmlHttp.send(null);
    }
}

function BaseXmlHttpGetFull_Process(result, checkResult, check_1, check_2, check_3, check_4, check_5, callBackSuccess, callBackError) {
    BaseXmlHttpGetFull_Process_End(
        JSON.parse(result),
        checkResult,
        check_1,
        check_2,
        check_3,
        check_4,
        check_5,
        callBackSuccess, // jshint ignore:line
        callBackError // jshint ignore:line
    );
}

function BaseXmlHttpGetFull_Process_End(response, checkResult, check_1, check_2, check_3, check_4, check_5, callBackSuccess, callBackError) {
    if (response.status === 200) {
        // prettier-ignore
        eval(callBackSuccess)( // jshint ignore:line
            JSON.parse(response.responseText), checkResult, check_1, check_2, check_3, check_4, check_5
        );

        return;
    } else if (response.status === 401 || response.status === 403) {
        //token expired

        if (AddUser_UserHasToken()) {
            AddCode_validateToken(0);
        } else {
            AddCode_AppToken();
        }
    }
    // prettier-ignore
    eval(callBackError)( // jshint ignore:line
        check_1, checkResult, response
    );
}

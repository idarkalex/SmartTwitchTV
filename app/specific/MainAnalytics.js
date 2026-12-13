/*
 * SmartTwitchTV - Firebase/dataLayer analytics events
 * Split from Main.js (behaviour unchanged, functions stay global).
 */

function gtag() {
    dataLayer.push(arguments);
}

function Main_Startfirebase() {
    var firebaseConfig = {
        apiKey: 'AIzaSyAr2tuLGB5lvredaqU2KWW4p8Yg7sudbzI',
        authDomain: 'smarttv-twitch-web-android.firebaseapp.com',
        databaseURL: 'https://smarttv-twitch-web-android.firebaseio.com',
        projectId: 'smarttv-twitch-web-android',
        storageBucket: 'smarttv-twitch-web-android.appspot.com',
        messagingSenderId: '871032203366',
        appId: '1:871032203366:web:922c0cf93432bbe1e7a5a7',
        measurementId: 'G-8YQ2JGNYDP'
    };

    try {
        if (!Main_A_includes_B(window.location.href, 'code')) {
            firebase.initializeApp(firebaseConfig);
            firebase.analytics();

            gtag('js', new Date());
        } else skipfirebase = true;
    } catch (e) {
        console.log('Main_Startfirebase e ' + e);
        skipfirebase = true;
    }
}

function Main_EventScreen(screen) {
    Main_EventShowScreen('screen_view', screen);
}

function Main_EventAgame(game) {
    Main_EventShowScreen('game_view', game);
}

function Main_EventBanner(type, screen, image) {
    if (skipfirebase) return;

    try {
        var image_array = image.split('/'),
            len = image_array.length;

        gtag('event', type, {
            screen: screen,
            image: image_array[len - 1]
        });
    } catch (e) {
        console.log('Main_EventBanner e ' + e);
    }
}

function Main_EventShowScreen(type, name) {
    if (skipfirebase) return;

    try {
        gtag('event', type, {
            name: name,
            lang: Languages_Selected
        });
    } catch (e) {
        console.log('Main_EventShowScreen e ' + e);
    }
}

function Main_EventBlocked(type, name) {
    Main_ready(function () {
        if (skipfirebase) return;

        try {
            gtag('event', type, {
                name: name
            });
        } catch (e) {
            console.log('Main_EventProxy e ' + e);
        }
    });
}

function Main_EventProxy(success) {
    Main_ready(function () {
        if (skipfirebase) return;

        try {
            gtag('event', 'proxy_status', {
                name: proxyType,
                result: success ? 'Success' : 'Fail'
            });
        } catch (e) {
            console.log('Main_EventProxy e ' + e);
        }
    });
}

function Main_EventToken(status, responseText) {
    Main_ready(function () {
        if (skipfirebase) return;

        try {
            gtag('event', 'token_status', {
                status: status,
                responseText: responseText
            });
        } catch (e) {
            console.log('Main_EventProxy e ' + e);
        }
    });
}

function Main_EventPlay(type, name, game, lang, screen, mode) {
    Main_ready(function () {
        if (skipfirebase) return;

        try {
            gtag('event', type, {
                name: name,
                lang: lang ? lang.toUpperCase() : UNKNOWN,
                game: game ? game : UNKNOWN,
                screen: screen ? screen : UNKNOWN,
                mode: mode ? mode : 'NORMAL',
                proxy: proxyType
            });
        } catch (e) {
            console.log('Main_EventPlay e ' + e);
        }
    });
}

function Main_EventPreview(type, name, game, lang, screen) {
    Main_ready(function () {
        if (skipfirebase) return;

        try {
            gtag('event', type, {
                name: name,
                lang: lang ? lang.toUpperCase() : UNKNOWN,
                game: game ? game : UNKNOWN,
                screen: screen ? screen : UNKNOWN,
                proxy: proxyType
            });
        } catch (e) {
            console.log('Main_EventPreview e ' + e);
        }
    });
}

function Main_EventVersion(apk, web, webview, device, sdk, manufacturer) {
    Main_ready(function () {
        if (skipfirebase) return;

        try {
            //Delay the event if it is call too sone will not work
            Main_setTimeout(function () {
                gtag('event', 'app_version', {
                    apk_version: apk,
                    web_version: web,
                    webview_version: webview,
                    device_model: device,
                    sdk: sdk,
                    manufacturer: manufacturer,
                    device_type: Main_isTV ? 'TV' : 'Other'
                });
            }, 15000);

            //The app will send this when the token is added just save a reference to use later
            if (Main_getItemInt('New_User_Token_Added', 0)) {
                Main_setItem('New_User_Token_Added', 0);
                Main_Eventsimple('New_User_Token_Added');
            }
        } catch (e) {
            console.log('Main_EventVersion e ' + e);
        }
    });
}

function Main_EventChannelRefresh(screen) {
    Main_EventChannel({
        screen: screen,
        type: 'REFRESH'
    });
}

function Main_EventChannel(obj) {
    Main_ready(function () {
        if (skipfirebase) return;

        try {
            if (!obj || !obj.type || !obj.screen) return;

            gtag('event', 'channel', {
                type: obj.type,
                screen: Main_EventGetChannelScreen(obj)
            });
        } catch (e) {
            console.log('Main_EventChannel e ' + e);
        }
    });
}

function Main_EventDEEPLINK(type, value) {
    Main_ready(function () {
        if (skipfirebase) return;

        try {
            gtag('event', 'deeplink', {
                type: type,
                value: value
            });
        } catch (e) {
            console.log('Main_EventChannel e ' + e);
        }
    });
}

function Main_EventGetChannelScreen(obj) {
    return obj.screen && Main_EventChannelScreens[obj.screen] ? Main_EventChannelScreens[obj.screen] : Main_EventChannelScreens[0];
}

function Main_Eventsimple(event, obj) {
    Main_ready(function () {
        if (skipfirebase) return;

        try {
            gtag('event', event, obj ? obj : {app_name: 'sttv'});
        } catch (e) {
            console.log('Main_Eventsimple event ' + event + ' e ' + e);
        }
    });
}

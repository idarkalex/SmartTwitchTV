/*
 * SmartTwitchTV - Proxy configuration helpers
 * Split from Settings.js (behaviour unchanged, functions stay global).
 */

function Settings_set_all_proxy(current) {
    var currentEnable = Settings_Obj_default(current) === 1,
        enabledProxy = '',
        i = 0,
        len = proxyArray.length;

    if (currentEnable) {
        Settings_proxy_set_current(current);
        Main_Log('Proxy: set_all_proxy current=' + current + ' url=' + proxy_url + ' has_token=' + proxy_has_token + ' has_parameter=' + proxy_has_parameter);

        for (i; i < len; i++) {
            if (proxyArray[i] !== current && Settings_Obj_default(proxyArray[i]) === 1) {
                Settings_DialogRightLeftAfter(proxyArray[i], -1, true);
            }
        }
    }

    for (i = 0; i < len; i++) {
        if (Settings_Obj_default(proxyArray[i]) === 1) {
            enabledProxy = proxyArray[i];
            break;
        }
    }

    use_proxy = enabledProxy !== '';
    if (use_proxy) {
        Settings_proxy_set_current(enabledProxy);
    } else {
        Play_AdFilterBase = '';
        proxy_url = '';
        proxy_headers = null;
        proxy_has_parameter = false;
        proxy_has_token = false;
        proxy_is_forward_proxy = false;
    }

    Main_Log('Proxy: set_all_proxy enabled=' + use_proxy + ' proxy=' + enabledProxy);
    Settings_proxy_set_Type();
    if (use_proxy && proxy_is_forward_proxy) {
        OSInterface_SetProxyUrl(proxy_url);
    } else {
        OSInterface_SetProxyUrl('');
    }
    Settings_proxy_set_ad_filter_base();
}

function Settings_proxy_set_ad_filter_base() {
    Play_AdFilterBase = '';
    if (!use_proxy || !proxy_is_forward_proxy || !Play_AdFilterEnabled || !proxy_url) return;

    var proxyMatch = proxy_url.match(/^(https?):\/\/([^\/:?#]+)/);
    if (!proxyMatch) {
        Main_Log('AdFilter: failed to parse proxy_url: ' + proxy_url);
        return;
    }

    Play_AdFilterBase = proxyMatch[1] + '://' + proxyMatch[2] + ':8120';
    Main_Log('AdFilter: base URL set to ' + Play_AdFilterBase);
}

function Settings_proxy_set_start() {
    var i = 0,
        len = proxyArray.length,
        enabledProxy = '';
    use_proxy = false;
    Play_AdFilterBase = '';
    proxy_url = '';
    proxy_headers = null;
    proxy_has_parameter = false;
    proxy_has_token = false;
    proxy_is_forward_proxy = false;
    for (i; i < len; i++) {
        if (Settings_Obj_default(proxyArray[i]) === 1) {
            enabledProxy = proxyArray[i];
            break;
        }
    }
    if (enabledProxy) {
        use_proxy = true;
        Settings_proxy_set_current(enabledProxy);
        Main_Log('Proxy: init proxy=' + enabledProxy + ' url=' + proxy_url + ' has_token=' + proxy_has_token + ' has_parameter=' + proxy_has_parameter + ' timeout=' + proxy_timeout);
    }
    Settings_proxy_set_Type();
    if (use_proxy && proxy_is_forward_proxy) {
        OSInterface_SetProxyUrl(proxy_url);
    } else {
        OSInterface_SetProxyUrl('');
    }
    Settings_proxy_set_ad_filter_base();
    Main_Log('Proxy: use_proxy=' + use_proxy + ' proxyType=' + proxyType);
}

function Settings_proxy_set_Type() {
    proxyType = proxyArrayFull[Settings_get_enabled_Proxy()];
}

function Settings_proxy_set_current(current) {
    if (current === 'T1080') {
        proxy_url = T1080_proxy;
        proxy_headers = null;
        proxy_has_parameter = true;
        proxy_has_token = true;
        proxy_is_forward_proxy = true;
    } else if (current === 'k_twitch') {
        proxy_url = ktwitch_proxy;
        proxy_headers = null;
        proxy_has_parameter = true;
        proxy_has_token = true;
        proxy_is_forward_proxy = false;
    } else if (current === 'custom_proxy') {
        proxy_url = Main_getItemJson('custom_proxy_url', '');
        proxy_headers = null;
        proxy_has_parameter = Settings_Obj_default('custom_proxy_has_parameter') === 1;
        proxy_has_token = Settings_Obj_default('custom_proxy_has_token') === 1;
        proxy_is_forward_proxy = false;
    } else {
        proxy_url = Play_live_ttv_lol_links;
        proxy_headers = ttv_lol_headers;
        proxy_has_parameter = true;
        proxy_has_token = false;
        proxy_is_forward_proxy = false;
    }
}

function Settings_set_proxy_timeout() {
    proxy_timeout = Settings_Obj_values('proxy_timeout') * 1000;
}

function Settings_get_enabled_Proxy() {
    if (Settings_Obj_default('k_twitch') === 1) {
        return 0;
    }
    if (Settings_Obj_default('ttv_lolProxy') === 1) {
        return 1;
    }
    if (Settings_Obj_default('T1080') === 1) {
        return 2;
    }
    if (Settings_Obj_default('custom_proxy') === 1) {
        return 3;
    }

    return 4;
}

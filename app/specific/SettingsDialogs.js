/*
 * SmartTwitchTV - Settings dialogs (proxy URL, codecs, UI, chat, warnings)
 * Split from Settings.js (behaviour unchanged, functions stay global).
 */

function Settings_DialogShowProxy(click) {
    var array_no_yes = [STR_NO, STR_YES];
    Settings_value.ttv_lolProxy.values = array_no_yes;
    Settings_value.k_twitch.values = array_no_yes;
    Settings_value.T1080.values = array_no_yes;
    Settings_value.custom_proxy.values = array_no_yes;
    Settings_value.custom_proxy_has_token.values = array_no_yes;
    Settings_value.custom_proxy_has_parameter.values = array_no_yes;

    var custom_url_display = Main_getItemJson('custom_proxy_url', '') || '(not set)';

    var obj = {
        T1080: {
            defaultValue: Settings_value.T1080.defaultValue,
            values: Settings_value.T1080.values,
            title: STR_T1080,
            summary: STR_T1080_SUMMARY
        },
        ttv_lolProxy: {
            defaultValue: Settings_value.ttv_lolProxy.defaultValue,
            values: Settings_value.ttv_lolProxy.values,
            title: STR_TTV_LOL,
            summary: STR_TTV_LOL_SUMMARY
        },
        k_twitch: {
            defaultValue: Settings_value.k_twitch.defaultValue,
            values: Settings_value.k_twitch.values,
            title: STR_K_TWITCH,
            summary: STR_K_TWITCH_SUMMARY
        },
        custom_proxy: {
            defaultValue: Settings_value.custom_proxy.defaultValue,
            values: Settings_value.custom_proxy.values,
            title: STR_CUSTOM_PROXY + ' (' + custom_url_display + ')',
            summary: STR_CUSTOM_PROXY_SUMMARY
        },
        custom_proxy_has_token: {
            defaultValue: Settings_value.custom_proxy_has_token.defaultValue,
            values: Settings_value.custom_proxy_has_token.values,
            title: STR_CUSTOM_PROXY_HAS_TOKEN,
            summary: STR_CUSTOM_PROXY_HAS_TOKEN_SUMMARY
        },
        custom_proxy_has_parameter: {
            defaultValue: Settings_value.custom_proxy_has_parameter.defaultValue,
            values: Settings_value.custom_proxy_has_parameter.values,
            title: STR_CUSTOM_PROXY_HAS_PARAMETER,
            summary: STR_CUSTOM_PROXY_HAS_PARAMETER_SUMMARY
        },
        proxy_timeout: {
            defaultValue: Settings_value.proxy_timeout.defaultValue,
            values: Settings_value.proxy_timeout.values,
            title: STR_PROXY_TIMEOUT,
            summary: STR_PROXY_TIMEOUT_SUMMARY
        }
    };

    Settings_DialogShow(obj, PROXY_SETTINGS + STR_BR + PROXY_SETTINGS_SUMMARY + STR_BR + STR_BR + STR_CUSTOM_PROXY_URL + ': ' + custom_url_display, click);
}

function Settings_CustomProxyShowURLDialog() {
    var currentUrl = Main_getItemJson('custom_proxy_url', '');

    Main_innerHTML('proxy_url_title', STR_CUSTOM_PROXY_URL);
    Main_getElementById('proxy_url_input').value = currentUrl;
    Main_innerHTML('proxy_url_help', STR_CUSTOM_PROXY_URL_PROMPT + '<br><br>' + STR_ENTER + ' = OK  |  ' + STR_CANCEL);

    Main_removeEventListener('keydown', Settings_DialoghandleKeyDown);
    Main_removeEventListener('keydown', Settings_handleKeyDown);
    Main_addEventListener('keydown', Settings_ProxyUrlDialogHandleKey);

    Main_ShowElement('dialog_proxy_url');

    Settings_ProxyUrlDialogInputId = Main_setTimeout(function () {
        Main_getElementById('proxy_url_input').focus();
    }, 300, Settings_ProxyUrlDialogInputId);
}

function Settings_ProxyUrlDialogHandleKey(event) {
    switch (event.keyCode) {
        case KEY_ENTER:
            var newUrl = Main_getElementById('proxy_url_input').value;
            Main_setItem('custom_proxy_url', JSON.stringify(newUrl));
            Settings_CustomProxyUrlDialogClose();
            Settings_DialogShowProxy(true);
            break;
        case KEY_RETURN:
        case KEY_KEYBOARD_BACKSPACE:
            Settings_CustomProxyUrlDialogClose();
            Settings_DialogShowProxy(true);
            break;
    }
}

function Settings_CustomProxyUrlDialogClose() {
    Main_clearTimeout(Settings_ProxyUrlDialogInputId);
    Main_removeEventListener('keydown', Settings_ProxyUrlDialogHandleKey);
    Main_getElementById('proxy_url_input').blur();
    Main_HideElement('dialog_proxy_url');
}

function Settings_DialogShowExtraCodecs(click) {
    var dis_ena = [STR_DISABLED, STR_ENABLED];
    Settings_value.av1_codec.values = dis_ena;
    Settings_value.hevc_codec.values = dis_ena;

    var obj = {
        hevc_codec: {
            defaultValue: Settings_value.hevc_codec.defaultValue,
            values: Settings_value.hevc_codec.values,
            title: STR_SPACE_HTML + STR_SPACE_HTML + STR_SPACE_HTML + STR_SPACE_HTML + STR_PLAYER_CODEC_HEVC
        },

        av1_codec: {
            defaultValue: Settings_value.av1_codec.defaultValue,
            values: Settings_value.av1_codec.values,
            title: STR_SPACE_HTML + STR_SPACE_HTML + STR_SPACE_HTML + STR_SPACE_HTML + STR_PLAYER_CODEC_AV1
        }
    };

    var red = '#ec0000',
        green = '#00c900';

    Settings_DialogShow(
        obj,
        STR_DIV_TITLE +
            STR_PLAYER_EXTRA_CODEC +
            '</div>' +
            STR_BR +
            STR_PLAYER_EXTRA_CODEC_SUMMARY +
            STR_BR +
            STR_BR +
            STR_PLAYER_EXTRA_CODEC_SUMMARY1 +
            STR_BR +
            STR_BR +
            STR_PLAYER_EXTRA_CODEC_SUMMARY_EXTRA +
            STR_BR +
            STR_BR +
            STR_PLAYER_EXTRA_CODEC_SUMMARY_EXTRA3 +
            STR_BR +
            STR_BR +
            STR_PLAYER_EXTRA_CODEC_SUMMARY_EXTRA2 +
            STR_BR +
            STR_BR +
            '<div class="about_text_title" ' +
            '<span style="color: ' +
            (Settings_HEVCSupported ? green : red) +
            ';"> HEVC -' +
            STR_SPACE_HTML +
            (Settings_HEVCSupported ? STR_PLAYER_CODEC_SUPPORTED : STR_PLAYER_CODEC_NOT_SUPPORTED) +
            STR_BR +
            STR_BR +
            '</span><span style="color: ' +
            (Settings_AV1Supported ? green : red) +
            ';"> AV1 -' +
            STR_SPACE_HTML +
            (Settings_AV1Supported ? STR_PLAYER_CODEC_SUPPORTED : STR_PLAYER_CODEC_NOT_SUPPORTED) +
            '</span></div>',
        click
    );
}

function Settings_DialogShowBitrate(click) {
    Settings_value.res_max.values[0] = STR_PLAYER_BITRATE_UNLIMITED;
    Settings_value.res_min.values[0] = STR_PLAYER_BITRATE_UNLIMITED;

    Settings_value.bitrate_main.values[0] = STR_PLAYER_BITRATE_UNLIMITED;
    Settings_value.bitrate_min.values[0] = STR_PLAYER_BITRATE_UNLIMITED;

    var obj = {
        res_max: {
            defaultValue: Settings_value.res_max.defaultValue,
            values: Settings_value.res_max.values,
            title: STR_PLAYER_RES_MAIN,
            summary: null
        },
        res_min: {
            defaultValue: Settings_value.res_min.defaultValue,
            values: Settings_value.res_min.values,
            title: STR_PLAYER_RES_SMALL,
            summary: null
        },
        bitrate_main: {
            defaultValue: Settings_value.bitrate_main.defaultValue,
            values: Settings_value.bitrate_main.values,
            title: STR_PLAYER_BITRATE_MAIN,
            summary: null
        },
        bitrate_min: {
            defaultValue: Settings_value.bitrate_min.defaultValue,
            values: Settings_value.bitrate_min.values,
            title: STR_PLAYER_BITRATE_SMALL,
            summary: null
        }
    };

    Settings_DialogShow(
        obj,
        STR_PLAYER_BITRATE + STR_BR + STR_BR + STR_PLAYER_BITRATE_SUMMARY + STR_BR + STR_BR + STR_PLAYER_BITRATE_SUMMARY_ETC,
        click
    );
}

function Settings_vod_seek(click) {
    var obj = {
        vod_seek_min: {
            defaultValue: Settings_value.vod_seek_min.defaultValue,
            values: Settings_value.vod_seek_min.values,
            title: STR_VOD_SEEK_MIN,
            summary: null
        },
        vod_seek_max: {
            defaultValue: Settings_value.vod_seek_max.defaultValue,
            values: Settings_value.vod_seek_max.values,
            title: STR_VOD_SEEK_MAX,
            summary: null
        },
        vod_seek_time: {
            defaultValue: Settings_value.vod_seek_time.defaultValue,
            values: Settings_value.vod_seek_time.values,
            title: STR_VOD_SEEK_TIME,
            summary: null
        }
    };

    Settings_DialogShow(obj, STR_VOD_SEEK + STR_BR + STR_BR + STR_VOD_SEEK_SUMMARY, click);
}

function Settings_DialogShowSmallPayer(click) {
    var array_no_yes = [STR_NO, STR_YES];
    Settings_value.show_feed_player.values = array_no_yes;
    Settings_value.disable_feed_player_multi.values = array_no_yes;
    Settings_value.show_side_player.values = array_no_yes;
    Settings_value.show_live_player.values = array_no_yes;
    Settings_value.show_vod_player.values = array_no_yes;
    Settings_value.show_clip_player.values = array_no_yes;
    Settings_value.auto_clip_preview.values = array_no_yes;

    Settings_value.preview_screen_sizes.values = STR_PREVIEW_SIZE_SCREEN_ARRAY;
    Settings_value.preview_sizes.values = STR_PREVIEW_SIZE_ARRAY;

    var obj = {
        show_feed_player: {
            defaultValue: Settings_value.show_feed_player.defaultValue,
            values: Settings_value.show_feed_player.values,
            title: STR_SHOW_FEED_PLAYER,
            summary: STR_SHOW_FEED_PLAYER_SUMMARY
        },
        show_side_player: {
            defaultValue: Settings_value.show_side_player.defaultValue,
            values: Settings_value.show_side_player.values,
            title: STR_SHOW_SIDE_PLAYER,
            summary: null
        },
        show_live_player: {
            defaultValue: Settings_value.show_live_player.defaultValue,
            values: Settings_value.show_live_player.values,
            title: STR_SHOW_LIVE_PLAYER,
            summary: null
        },
        show_vod_player: {
            defaultValue: Settings_value.show_vod_player.defaultValue,
            values: Settings_value.show_vod_player.values,
            title: STR_SHOW_VOD_PLAYER,
            summary: null
        },
        show_clip_player: {
            defaultValue: Settings_value.show_clip_player.defaultValue,
            values: Settings_value.show_clip_player.values,
            title: STR_SHOW_CLIP_PLAYER,
            summary: null
        },
        preview_screen_sizes: {
            defaultValue: Settings_value.preview_screen_sizes.defaultValue,
            values: Settings_value.preview_screen_sizes.values,
            title: STR_PREVIEW_SIZE_SCREEN,
            summary: STR_PREVIEW_SIZE_SCREEN_SUMMARY
        },
        preview_sizes: {
            defaultValue: Settings_value.preview_sizes.defaultValue,
            values: Settings_value.preview_sizes.values,
            title: STR_PREVIEW_SIZE,
            summary: STR_PREVIEW_SIZE_SUMMARY
        },
        screen_preview_volume: {
            defaultValue: Settings_value.screen_preview_volume.defaultValue,
            values: Settings_value.screen_preview_volume.values,
            title: STR_PREVIEW_VOLUME_SCREEN,
            summary: STR_PREVIEW_VOLUME_SCREEN_SUMMARY
        },
        preview_volume_new: {
            defaultValue: Settings_value.preview_volume_new.defaultValue,
            values: Settings_value.preview_volume_new.values,
            title: STR_PREVIEW_VOLUME,
            summary: STR_PREVIEW_VOLUME_SUMMARY
        },
        preview_others_volume_new: {
            defaultValue: Settings_value.preview_others_volume_new.defaultValue,
            values: Settings_value.preview_others_volume_new.values,
            title: STR_PREVIEW_OTHERS_VOLUME,
            summary: STR_PREVIEW_OTHERS_VOLUME_SUMMARY
        },
        show_feed_player_delay: {
            defaultValue: Settings_value.show_feed_player_delay.defaultValue,
            values: Settings_value.show_feed_player_delay.values,
            title: STR_SIDE_PANEL_PLAYER_DELAY,
            summary: STR_SIDE_PANEL_PLAYER_DELAY_SUMMARY
        },
        disable_feed_player_multi: {
            defaultValue: Settings_value.disable_feed_player_multi.defaultValue,
            values: Settings_value.disable_feed_player_multi.values,
            title: STR_DISABLED_FEED_PLAYER_MULTI,
            summary: STR_DISABLED_FEED_PLAYER_MULTI_SUMMARY
        },
        auto_clip_preview: {
            defaultValue: Settings_value.auto_clip_preview.defaultValue,
            values: Settings_value.auto_clip_preview.values,
            title: STR_AUTO_PLAY_NEXT,
            summary: STR_PREVIEW_CLIP_NEXT
        }
    };

    Settings_DialogShow(obj, STR_SIDE_PANEL_PLAYER, click);
}

function Settings_DialogShowNotification(click) {
    Settings_value.live_notification.values = [STR_NO, STR_YES];
    Settings_value.live_notification_background.values = [STR_NO, STR_YES];
    Settings_value.title_notification.values = [STR_NO, STR_YES];
    Settings_value.game_notification.values = [STR_NO, STR_YES];
    Settings_value.live_notification_position.values = STR_NOTIFICATION_POS_ARRAY;
    Settings_value.since_notification.values[0] = STR_DISABLED;

    var obj = {
        live_notification: {
            defaultValue: Settings_value.live_notification.defaultValue,
            values: Settings_value.live_notification.values,
            title: STR_NOW_LIVE_SHOW,
            summary: null
        },
        title_notification: {
            defaultValue: Settings_value.title_notification.defaultValue,
            values: Settings_value.title_notification.values,
            title: STR_TITLE_CHANGE_SHOW,
            summary: null
        },
        game_notification: {
            defaultValue: Settings_value.game_notification.defaultValue,
            values: Settings_value.game_notification.values,
            title: STR_GAME_CHANGE_SHOW,
            summary: null
        },
        live_notification_position: {
            defaultValue: Settings_value.live_notification_position.defaultValue,
            values: Settings_value.live_notification_position.values,
            title: STR_NOTIFICATION_POS,
            summary: null
        },
        repeat_notification: {
            defaultValue: Settings_value.repeat_notification.defaultValue,
            values: Settings_value.repeat_notification.values,
            title: STR_NOTIFICATION_REPEAT,
            summary: STR_NOTIFICATION_REPEAT_SUMMARY
        },
        since_notification: {
            defaultValue: Settings_value.since_notification.defaultValue,
            values: Settings_value.since_notification.values,
            title: STR_NOTIFICATION_SINCE,
            summary: STR_NOTIFICATION_SINCE_SUMMARY
        },
        live_notification_background: {
            defaultValue: Settings_value.live_notification_background.defaultValue,
            values: Settings_value.live_notification_background.values,
            title: STR_NOTIFICATION_BACKGROUND,
            summary: STR_NOTIFICATION_BACKGROUND_SUMMARY
        }
    };

    Settings_DialogShow(obj, STR_NOTIFICATION_OPT, click);
}

function Settings_DialogShowDpad(click) {
    var obj = {
        dpad_position: {
            defaultValue: Settings_value.dpad_position.defaultValue,
            values: Settings_value.dpad_position.values,
            title: STR_DPAD_POSTION,
            summary: null
        },
        dpad_opacity: {
            defaultValue: Settings_value.dpad_opacity.defaultValue,
            values: Settings_value.dpad_opacity.values,
            title: STR_DPAD_OPACITY,
            summary: null
        }
    };

    Settings_DialogShow(obj, STR_DPAD_OPT, click);
}

function Settings_DialogShowUIOpt(click) {
    Settings_value.app_animations.values = [STR_NO, STR_YES];
    Settings_value.videos_animation.values = [STR_NO, STR_YES];
    Settings_value.hide_screen_counter.values = [STR_NO, STR_YES];
    Settings_value.burn_in_protection.values = [STR_NO, STR_YES];
    Settings_value.hide_main_clock.values = [STR_NO, STR_YES];
    Settings_value.hide_player_clock.values = [STR_NO, STR_YES];
    Settings_value.hide_main_screen_title.values = [STR_NO, STR_YES];
    Settings_value.hide_etc_help_text.values = [STR_NO, STR_YES];
    Settings_value.round_images.values = [STR_NO, STR_YES];

    Settings_value.thumb_quality.values = [STR_VERY_LOW, STR_LOW, STR_NORMAL, STR_HIGH, STR_VERY_HIGH];

    var obj = {
        thumb_background: {
            defaultValue: Settings_value.thumb_background.defaultValue,
            values: Settings_value.thumb_background.values,
            title: STR_THUMB_STYLE,
            summary: null,
            keyenter: true
        },
        thumb_quality: {
            defaultValue: Settings_value.thumb_quality.defaultValue,
            values: Settings_value.thumb_quality.values,
            title: STR_THUMB_RESOLUTION,
            summary: STR_THUMB_RESOLUTION_SUMMARY
        },
        app_animations: {
            defaultValue: Settings_value.app_animations.defaultValue,
            values: Settings_value.app_animations.values,
            title: STR_APP_ANIMATIONS,
            summary: STR_APP_ANIMATIONS_SUMMARY
        },
        videos_animation: {
            defaultValue: Settings_value.videos_animation.defaultValue,
            values: Settings_value.videos_animation.values,
            title: STR_VIDEOS_ANIMATION,
            summary: STR_VIDEOS_ANIMATION_SUMMARY
        },
        global_font_offset: {
            defaultValue: Settings_value.global_font_offset.defaultValue,
            values: Settings_value.global_font_offset.values,
            title: STR_GLOBAL_FONT,
            summary: STR_GLOBAL_FONT_SUMMARY
        },
        round_images: {
            defaultValue: Settings_value.round_images.defaultValue,
            values: Settings_value.round_images.values,
            title: STR_ROUND_IMAGES,
            summary: STR_ROUND_IMAGES_SUMMARY
        },
        clock_offset: {
            defaultValue: Settings_value.clock_offset.defaultValue,
            values: Settings_value.clock_offset.values,
            title: STR_CLOCK_OFFSET,
            summary: STR_CLOCK_OFFSET_SUMMARY
        },
        clock_style: {
            defaultValue: Settings_value.clock_style.defaultValue,
            values: Settings_value.clock_style.values,
            title: STR_CLOCK_AM_PM,
            summary: STR_CLOCK_AM_PM_SUMMARY
        },
        hide_main_clock: {
            defaultValue: Settings_value.hide_main_clock.defaultValue,
            values: Settings_value.hide_main_clock.values,
            title: STR_HIDE_MAIN_CLOCK,
            summary: null
        },
        hide_screen_counter: {
            defaultValue: Settings_value.hide_screen_counter.defaultValue,
            values: Settings_value.hide_screen_counter.values,
            title: STR_SCREEN_COUNTER,
            summary: STR_SCREEN_COUNTER_SUMMARY
        },
        hide_player_clock: {
            defaultValue: Settings_value.hide_player_clock.defaultValue,
            values: Settings_value.hide_player_clock.values,
            title: STR_HIDE_PLAYER_CLOCK,
            summary: null
        },
        hide_main_screen_title: {
            defaultValue: Settings_value.hide_main_screen_title.defaultValue,
            values: Settings_value.hide_main_screen_title.values,
            title: STR_HIDE_MAIN_SCREEN_TITLE,
            summary: STR_HIDE_MAIN_SCREEN_TITLE_SUMMARY
        },
        hide_etc_help_text: {
            defaultValue: Settings_value.hide_etc_help_text.defaultValue,
            values: Settings_value.hide_etc_help_text.values,
            title: STR_HIDE_ETC_HELP_INFO,
            summary: STR_HIDE_ETC_HELP_INFO_SUMMARY
        },
        burn_in_protection: {
            defaultValue: Settings_value.burn_in_protection.defaultValue,
            values: Settings_value.burn_in_protection.values,
            title: STR_OLED_BURN_IN,
            summary: STR_OLED_BURN_IN_SUMMARY
        }
    };

    Settings_DialogShow(obj, STR_UI_SETTINGS, click);
}

function Settings_DialogShowCustomOpt(click) {
    Settings_value.auto_refresh_background.values = [STR_NO, STR_YES];
    Settings_value.auto_refresh_screen.values[0] = STR_DISABLED;
    Settings_value.auto_minimize_inactive.values[0] = STR_DISABLED;

    Settings_value.live_feed_sort.values = [
        STR_VIWES_MOST,
        STR_VIWES_LOWEST,
        STR_NAME_A_Z,
        STR_NAME_Z_A,
        STR_GAME_A_Z,
        STR_GAME_Z_A,
        STR_CREATED_NEWEST,
        STR_CREATED_OLDEST
    ];

    var obj = {
        live_feed_sort: {
            defaultValue: Settings_value.live_feed_sort.defaultValue,
            values: Settings_value.live_feed_sort.values,
            title: STR_LIVE_FEED_SORT,
            summary: STR_LIVE_FEED_SORT_SUMMARY
        },
        auto_minimize_inactive: {
            defaultValue: Settings_value.auto_minimize_inactive.defaultValue,
            values: Settings_value.auto_minimize_inactive.values,
            title: STR_INACTIVE_SETTINGS,
            summary: STR_INACTIVE_SETTINGS_SUMMARY
        },
        auto_refresh_screen: {
            defaultValue: Settings_value.auto_refresh_screen.defaultValue,
            values: Settings_value.auto_refresh_screen.values,
            title: STR_AUTO_REFRESH,
            summary: STR_AUTO_REFRESH_SUMMARY
        },
        auto_refresh_background: {
            defaultValue: Settings_value.auto_refresh_background.defaultValue,
            values: Settings_value.auto_refresh_background.values,
            title: STR_AUTO_REFRESH_BACKGROUND,
            summary: STR_AUTO_REFRESH_BACKGROUND_SUMMARY
        },
        key_up_timeout: {
            defaultValue: Settings_value.key_up_timeout.defaultValue,
            values: Settings_value.key_up_timeout.values,
            title: STR_KEY_UP_TIMEOUT,
            summary: STR_KEY_UP_TIMEOUT_SUMMARY
        }
    };

    Settings_DialogShow(obj, STR_GENERAL_CUSTOM, click);
}

function Settings_DialogShowWarnings(click) {
    Settings_value.accessibility_warn.values = [STR_NO, STR_YES];
    Settings_value.ping_warn.values = [STR_NO, STR_YES];
    Settings_value.live_warn.values = [STR_NO, STR_YES];

    var obj = {
        accessibility_warn: {
            defaultValue: Settings_value.accessibility_warn.defaultValue,
            values: Settings_value.accessibility_warn.values,
            title: STR_SETTINGS_ACCESSIBILITY,
            summary: STR_SETTINGS_ACCESSIBILITY_SUMMARY + STR_SPACE_HTML + STR_ACCESSIBILITY_WARN_EXTRA + STR_SPACE_HTML + STR_APP_LAG
        },
        ping_warn: {
            defaultValue: Settings_value.ping_warn.defaultValue,
            values: Settings_value.ping_warn.values,
            title: STR_PING_WARNING,
            summary: STR_PING_WARNING_SUMMARY
        },
        live_warn: {
            defaultValue: Settings_value.live_warn.defaultValue,
            values: Settings_value.live_warn.values,
            title: STR_SHOW_ISLIVE_WARNING,
            summary: STR_SHOW_ISLIVE_WARNING_SUMMARY
        }
    };

    Settings_DialogShow(obj, STR_WARNINGS, click);
}

function Settings_DialogShowChat(click) {
    var yes_no = [STR_NO, STR_YES];
    Settings_value.highlight_rewards.values = yes_no;
    Settings_value.highlight_first.values = yes_no;
    Settings_value.chat_show_badges.values = yes_no;
    Settings_value.chat_show_badges_mod.values = yes_no;
    Settings_value.chat_show_badges_vip.values = yes_no;
    Settings_value.chat_show_badges_shared.values = yes_no;
    Settings_value.highlight_atstreamer.values = yes_no;
    Settings_value.highlight_streamer.values = yes_no;
    Settings_value.highlight_mod.values = yes_no;
    Settings_value.highlight_atuser.values = yes_no;
    Settings_value.highlight_user_send.values = yes_no;
    Settings_value.show_sub.values = yes_no;
    Settings_value.highlight_bits.values = yes_no;
    Settings_value.show_actions.values = yes_no;
    Settings_value.chat_bot.values = yes_no;
    Settings_value.chat_individual_background.values = [STR_DISABLED, STR_ENABLED, STR_BRIGHT_MODE, STR_DARK_MODE];
    Settings_value.chat_logging.values = yes_no;
    Settings_value.disabled_shared.values = yes_no;

    Settings_value.individual_lines.values = yes_no;
    Settings_value.chat_nickcolor.values = yes_no;
    Settings_value.chat_line_animation.values = yes_no;
    Settings_value.chat_timestamp.values = yes_no;
    Settings_value.chat_showUserNotice.values = yes_no;
    Settings_value.clear_chat.values = yes_no;
    Settings_value.show_chatters.values = [STR_DISABLED, STR_SHOW_IN_CHAT_CHATTERS, STR_SHOW_IN_CHAT_VIEWERS];

    var obj = {
        chat_logging: {
            defaultValue: Settings_value.chat_logging.defaultValue,
            values: Settings_value.chat_logging.values,
            title: STR_CHAT_LOGGING,
            summary: STR_CHAT_LOGGING_SUMMARY
        },
        disabled_shared: {
            defaultValue: Settings_value.disabled_shared.defaultValue,
            values: Settings_value.disabled_shared.values,
            title: STR_DISABLE_SHARED_CHAT,
            summary: STR_DISABLE_SHARED_CHAT_SUMMARY
        },
        chat_line_animation: {
            defaultValue: Settings_value.chat_line_animation.defaultValue,
            values: Settings_value.chat_line_animation.values,
            title: STR_CHAT_LINE_ANIMATION,
            summary: null
        },
        individual_lines: {
            defaultValue: Settings_value.individual_lines.defaultValue,
            values: Settings_value.individual_lines.values,
            title: STR_CHAT_INDIVIDUAL_LINE,
            summary: null
        },
        chat_individual_background: {
            defaultValue: Settings_value.chat_individual_background.defaultValue,
            values: Settings_value.chat_individual_background.values,
            title: STR_CHAT_INDIVIDUAL_BACKGROUND,
            summary: STR_CHAT_INDIVIDUAL_BACKGROUND_SUMMARY
        },
        chat_timestamp: {
            defaultValue: Settings_value.chat_timestamp.defaultValue,
            values: Settings_value.chat_timestamp.values,
            title: STR_CHAT_TIMESTAMP,
            summary: null
        },
        chat_showUserNotice: {
            defaultValue: Settings_value.chat_showUserNotice.defaultValue,
            values: Settings_value.chat_showUserNotice.values,
            title: STR_CHAT_USER_NOTICE,
            summary: STR_CHAT_USER_NOTICE_SUMMARY
        },
        show_chatters: {
            defaultValue: Settings_value.show_chatters.defaultValue,
            values: Settings_value.show_chatters.values,
            title: STR_SHOW_IN_CHAT,
            summary: STR_SHOW_IN_CHAT_SUMMARY
        },
        chat_nickcolor: {
            defaultValue: Settings_value.chat_nickcolor.defaultValue,
            values: Settings_value.chat_nickcolor.values,
            title: STR_CHAT_NICK_COLOR,
            summary: STR_CHAT_NICK_COLOR_SUMMARY
        },
        highlight_rewards: {
            defaultValue: Settings_value.highlight_rewards.defaultValue,
            values: Settings_value.highlight_rewards.values,
            title: STR_CHAT_HIGHLIGHT_REDEEMED,
            summary: null
        },
        highlight_first: {
            defaultValue: Settings_value.highlight_first.defaultValue,
            values: Settings_value.highlight_first.values,
            title: STR_CHAT_HIGHLIGHT_FIRST,
            summary: null
        },
        highlight_mod: {
            defaultValue: Settings_value.highlight_mod.defaultValue,
            values: Settings_value.highlight_mod.values,
            title: STR_CHAT_HIGHLIGHT_MOD_MSG,
            summary: null
        },
        highlight_streamer: {
            defaultValue: Settings_value.highlight_streamer.defaultValue,
            values: Settings_value.highlight_streamer.values,
            title: STR_CHAT_HIGHLIGHT_STREAMER_MSG,
            summary: null
        },
        highlight_atstreamer: {
            defaultValue: Settings_value.highlight_atstreamer.defaultValue,
            values: Settings_value.highlight_atstreamer.values,
            title: STR_CHAT_HIGHLIGHT_STREAMER,
            summary: null
        },
        highlight_atuser: {
            defaultValue: Settings_value.highlight_atuser.defaultValue,
            values: Settings_value.highlight_atuser.values,
            title: STR_CHAT_HIGHLIGHT_USER,
            summary: null
        },
        highlight_user_send: {
            defaultValue: Settings_value.highlight_user_send.defaultValue,
            values: Settings_value.highlight_user_send.values,
            title: STR_CHAT_HIGHLIGHT_USER_SEND,
            summary: null
        },
        show_sub: {
            defaultValue: Settings_value.show_sub.defaultValue,
            values: Settings_value.show_sub.values,
            title: STR_CHAT_SHOW_SUB,
            summary: null
        },
        highlight_bits: {
            defaultValue: Settings_value.highlight_bits.defaultValue,
            values: Settings_value.highlight_bits.values,
            title: STR_CHAT_HIGHLIGHT_BIT,
            summary: null
        },
        clear_chat: {
            defaultValue: Settings_value.clear_chat.defaultValue,
            values: Settings_value.clear_chat.values,
            title: STR_CHAT_CLEAR_MSG,
            summary: STR_CHAT_CLEAR_MSG_SUMMARY
        },
        show_actions: {
            defaultValue: Settings_value.show_actions.defaultValue,
            values: Settings_value.show_actions.values,
            title: STR_CHAT_HIGHLIGHT_ACTIONS,
            summary: STR_CHAT_HIGHLIGHT_ACTIONS_SUMMARY
        },
        chat_bot: {
            defaultValue: Settings_value.chat_bot.defaultValue,
            values: Settings_value.chat_bot.values,
            title: STR_CHAT_BOTS,
            summary: null
        },
        chat_show_badges: {
            defaultValue: Settings_value.chat_show_badges.defaultValue,
            values: Settings_value.chat_show_badges.values,
            title: STR_CHAT_SHOW_BADGES,
            summary: null
        },
        chat_show_badges_mod: {
            defaultValue: Settings_value.chat_show_badges_mod.defaultValue,
            values: Settings_value.chat_show_badges_mod.values,
            title: STR_CHAT_SHOW_BADGES_MOD,
            summary: null
        },
        chat_show_badges_vip: {
            defaultValue: Settings_value.chat_show_badges_vip.defaultValue,
            values: Settings_value.chat_show_badges_vip.values,
            title: STR_CHAT_SHOW_BADGES_VIP,
            summary: null
        },
        chat_show_badges_shared: {
            defaultValue: Settings_value.chat_show_badges_shared.defaultValue,
            values: Settings_value.chat_show_badges_shared.values,
            title: STR_CHAT_SHOW_BADGES_SHARED,
            summary: null
        }
    };

    //Use off set if there is too many options
    //Ajust the value as per setting option by trying diff Global app font size offset
    var fontOffset = Settings_Obj_default('global_font_offset') + 4,
        offset = Object.keys(obj).length - fontOffset;

    Settings_DialogShow(obj, STR_CHAT_OPTIONS, click, offset);
}

function Settings_block_qualities(click) {
    var array_ena_dis = [STR_BLOCKED_NOT, STR_BLOCKED];
    Settings_value.block_qualities_43.values = array_ena_dis;
    Settings_value.block_qualities_21.values = array_ena_dis;
    Settings_value.block_qualities_16.values = array_ena_dis;
    Settings_value.block_qualities_14.values = array_ena_dis;
    Settings_value.block_qualities_10.values = array_ena_dis;
    Settings_value.block_qualities_9.values = array_ena_dis;
    Settings_value.block_qualities_7.values = array_ena_dis;
    Settings_value.block_qualities_4.values = array_ena_dis;
    Settings_value.block_qualities_3.values = array_ena_dis;

    var obj = {
        block_qualities_43: {
            defaultValue: Settings_value.block_qualities_43.defaultValue,
            values: Settings_value.block_qualities_43.values,
            title: '42XXp to 46XXp 8k',
            summary: null
        },
        block_qualities_21: {
            defaultValue: Settings_value.block_qualities_21.defaultValue,
            values: Settings_value.block_qualities_21.values,
            title: '17XXp to 22XXp 4k',
            summary: null
        },
        block_qualities_16: {
            defaultValue: Settings_value.block_qualities_16.defaultValue,
            values: Settings_value.block_qualities_16.values,
            title: '15XXp to 17XXp 2.5k',
            summary: null
        },
        block_qualities_14: {
            defaultValue: Settings_value.block_qualities_14.defaultValue,
            values: Settings_value.block_qualities_14.values,
            title: '14XXp 2k',
            summary: null
        },
        block_qualities_10: {
            defaultValue: Settings_value.block_qualities_10.defaultValue,
            values: Settings_value.block_qualities_10.values,
            title: '10XXp',
            summary: null
        },
        block_qualities_9: {
            defaultValue: Settings_value.block_qualities_9.defaultValue,
            values: Settings_value.block_qualities_9.values,
            title: '9XXp',
            summary: null
        },
        block_qualities_7: {
            defaultValue: Settings_value.block_qualities_7.defaultValue,
            values: Settings_value.block_qualities_7.values,
            title: '7XXp',
            summary: null
        },
        block_qualities_4: {
            defaultValue: Settings_value.block_qualities_4.defaultValue,
            values: Settings_value.block_qualities_4.values,
            title: '4XXp',
            summary: null
        },
        block_qualities_3: {
            defaultValue: Settings_value.block_qualities_3.defaultValue,
            values: Settings_value.block_qualities_3.values,
            title: '3XXp',
            summary: null
        }
    };

    Settings_DialogShow(obj, STR_BLOCK_RES + STR_BR + STR_BR + STR_BLOCK_RES_SUMMARY + STR_BR + STR_BR + STR_BLOCK_RES_SUMMARY_EXTRA, click);
}

function Settings_Dialog_isVisible() {
    return Main_isElementShowing('dialog_settings');
}

function Settings_DialogShow(obj, title, click, scroll) {
    Main_removeEventListener('keydown', Settings_handleKeyDown);

    var dialogContent = title + STR_BR,
        dialogScroollHolder =
            '<div id="settings_scroll_container" class="' +
            (scroll ? 'settings_scroll_container' : '') +
            '"><div id="settings_scroll_container_scroll" class="side_panel_holder_ani">';

    Settings_DialogValue = [];

    for (var property in obj) {
        Settings_DialogValue.push(property);
        if (obj[property].keyenter) {
            dialogScroollHolder += Settings_Content(property, [STR_ENTER_TO_OPEN], obj[property].title, obj[property].summary);
        } else {
            dialogScroollHolder += obj[property].summary
                ? Settings_DivOptionWithSummary(property, obj[property].title, obj[property].summary, 73)
                : Settings_DivOptionNoSummary(property, obj[property].title);
        }
    }

    dialogScroollHolder += '</div></div>';

    Main_innerHTML(
        'dialog_settings_text',
        dialogContent +
            dialogScroollHolder +
            '<div id="dialog_setting_close_text" class="about_text_title">' +
            (click ? STR_CLOSE_THIS_BROWSER : STR_CLOSE_THIS) +
            '</div>'
    );

    Settings_DialogScrollCenter = scroll ? scroll : 0;
    Settings_DialogPos = 0;
    Main_AddClass(Settings_DialogValue[0], 'settings_value_focus');
    Main_AddClass(Settings_DialogValue[0] + '_div', 'settings_div_focus');
    Settings_SetarrowsKey(Settings_DialogValue[0]);

    Main_ShowElement('dialog_settings');
    Main_addEventListener('keydown', Settings_DialoghandleKeyDown);
}

function Settings_DialoghandleKeyReturn() {
    Settings_DialoghandleKeyReturnAfter();
    Main_addEventListener('keydown', Settings_handleKeyDown);
}

function Settings_DialoghandleKeyReturnAfter() {
    Settings_RemoveInputFocusKey(Settings_DialogValue[Settings_DialogPos]);
    Main_HideElement('dialog_settings');
    Main_removeEventListener('keydown', Settings_DialoghandleKeyDown);

    var i = 0,
        len = proxyArrayFull.length;
    for (i; i < len; i++) {
        if (Settings_DialogValue.indexOf(proxyArrayFull[i]) !== -1) {
            Settings_proxy_set_start();
            Settings_set_proxy_timeout();
            break;
        }
    }
}

function Settings_DialoghandleKeyLeft() {
    var key = Settings_DialogValue[Settings_DialogPos];
    if (Settings_Obj_default(key) > 0) Settings_DialogRightLeft(-1);
}

function Settings_DialoghandleKeyRight() {
    var key = Settings_DialogValue[Settings_DialogPos];
    if (Settings_Obj_default(key) < Settings_Obj_length(key)) Settings_DialogRightLeft(1);
}

function Settings_DialoghandleKeyDown(event) {
    if (Settings_BackupDialogExit(event)) {
        return;
    }

    switch (event.keyCode) {
        case KEY_ENTER:
            if (Main_A_includes_B(Settings_DialogValue[Settings_DialogPos], 'thumb_background')) {
                SettingsColor_DialogColorsShow();
                break;
            }

            if (Main_A_includes_B(Settings_DialogValue[Settings_DialogPos], 'backup_account')) {
                if (GDriveConfig.accessToken) {
                    Settings_RemoveBackupAccount();
                } else {
                    Settings_DialogAddBackupAccount();
                }

                break;
            }

            if (Main_A_includes_B(Settings_DialogValue[Settings_DialogPos], 'custom_proxy')) {
                Settings_CustomProxyShowURLDialog();
                break;
            }

            Settings_DialogRestoreBackupShowingCheck();

        /* falls through */
        case KEY_KEYBOARD_BACKSPACE:
        case KEY_RETURN:
            Settings_DialogRestoreBackupShowingCheck();

            Settings_DialoghandleKeyReturn();
            break;
        case KEY_LEFT:
            Settings_DialoghandleKeyLeft();
            break;
        case KEY_RIGHT:
            Settings_DialoghandleKeyRight();
            break;
        case KEY_UP:
            if (Settings_DialogPos > 0) {
                Settings_DialogUpDown(-1);

                Settings_ScrollConatiner('settings_scroll_container_scroll', Settings_DialogPos);
            }
            break;
        case KEY_DOWN:
            if (Settings_DialogPos < Settings_DialogValue.length - 1) {
                Settings_DialogUpDown(1);

                Settings_ScrollConatiner('settings_scroll_container_scroll', Settings_DialogPos);
            }
            break;
        default:
            break;
    }
}

function Settings_ScrollConatiner(div, pos) {
    if (!Settings_DialogScrollCenter) {
        return;
    }

    var center = Settings_DialogScrollCenter,
        doc = Main_getElementById(div),
        value = 0,
        offset = 0;

    if (pos > center) {
        value = Main_getElementById(Settings_DialogValue[pos - center - offset] + '_div').offsetTop;
    }

    doc.style.transform = 'translateY(-' + value / BodyfontSize + 'em)';
}

function Settings_DialogUpDown(offset) {
    Settings_RemoveInputFocusKey(Settings_DialogValue[Settings_DialogPos]);
    Settings_DialogPos += offset;
    Settings_DialogUpDownAfter();
}

function Settings_DialogUpDownAfter() {
    var key = Settings_DialogValue[Settings_DialogPos];
    Main_AddClass(key, 'settings_value_focus');
    Main_AddClass(key + '_div', 'settings_div_focus');
    Settings_SetarrowsKey(key);
}

function Settings_DialogRightLeft(offset) {
    var key = Settings_DialogValue[Settings_DialogPos];
    Settings_DialogRightLeftAfter(key, offset);
}

function Settings_DialogRightLeftAfter(key, offset, skipDefault) {
    Settings_value[key].defaultValue += offset;

    Main_setItem(key, Settings_Obj_default(key) + 1);
    Main_textContent(key, Settings_Obj_values(key));

    if (!skipDefault) {
        Settings_SetarrowsKey(key);
        Settings_SetDefault(key);
    }
}

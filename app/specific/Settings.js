/*
 * Copyright (c) 2017–present Felipe de Leon <fglfgl27@gmail.com>
 *
 * This file is part of SmartTwitchTV <https://github.com/fgl27/SmartTwitchTV>
 *
 * SmartTwitchTV is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * SmartTwitchTV is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with SmartTwitchTV.  If not, see <https://github.com/fgl27/SmartTwitchTV/blob/master/LICENSE>.
 *
 */

//Variable initialization
var Settings_cursorY = 0;
var Settings_PreviewDelay = [0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000];
var Settings_jumpTimers = [5, 10, 30, 60, 120, 300, 600, 900, 1200, 1800, 3600];
var Settings_Seek_Time = [250, 500, 1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000];
var bitrate_values = ['disable', 11, 10.5, 10, 9.5, 9, 8.5, 8, 7.5, 7, 6.5, 6, 5.5, 5, 4.5, 4, 3.5, 3, 2.5, 2, 1.5, 1];
var res_values = ['disable', '2160p', '1600p', '1440p', '1080p', '720p', '480p', '360p', '160p'];
var buffer_values = [0.1, 0.25, 0.5, 0.75, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
//For clips the api accept a coma and extra languages
// var Languages_Extra = {
//     en: 'en,en-gb',
//     es: 'es,es-mx',
//     pt: 'pt,pt-br'
// };
var Settings_VolumeScale = 5;

var Settings_AV1Supported = 0;
var Settings_HEVCSupported = 0;

var Settings_value = {
    content_lang: {
        values: [
            'All',
            'American Sign Language [ASL]',
            'العربية - Al Arabiya [AR]',
            'Bahasa Indonesia [ID]',
            'Български - Bulgarian [BG]',
            'Català - Catalan [CA]',
            'Čeština - Czech [CS]',
            'Dansk - Danish [DA]',
            'Deutsch [DE]',
            'Ελληνικά - Griechisch [EL]',
            'English [EN]',
            'Español - Spanish [ES]',
            'Suomi - Finnish [FI]',
            'Français - French [FR]',
            'Italiano - Italian [IT]',
            'मानक हिन्दी - Hindi [HI]',
            'Magyar - Hungarian [HU]',
            '日本語 - Japanese [JA]',
            '한국어 - Korean [KO]',
            'بهاس ملايو - Malay [MS]',
            'Nederlands - Dutch [NL]',
            'Norsk - Norwegian [NO]',
            'Polski - Polish [PL]',
            'Português - Portuguese [PT]',
            'Română - Romanian  [RO]',
            'Русский - Russian [RU]',
            'Slovenčina - Slovak [SK]',
            'Svenska - Swedish [SV]',
            'ภาษาไทย - Tai [TH]',
            'Türkçe - Turkish [TR]',
            'Tiếng Việt - Vietnamese [VI]',
            'Tagalog [TL]',
            'Українська - Ukrainian [UK]',
            '中文 - Chinese [ZH]',
            'Other'
        ],
        apply_values: [
            '',
            'asl',
            'ar',
            'id',
            'bg',
            'ca',
            'cs',
            'da',
            'de',
            'el',
            'en',
            'es',
            'fi',
            'fr',
            'it',
            'hi',
            'hu',
            'ja',
            'ko',
            'ms',
            'nl',
            'no',
            'pl',
            'pt',
            'ro',
            'ru',
            'sk',
            'sv',
            'th',
            'tr',
            'vi',
            'tl',
            'uk',
            'zh',
            'other'
        ],
        defaultValue: 1
    },
    app_lang: {
        values: [
            'English [EN]',
            'Español - Spanish [ES]',
            'Français - French [FR]',
            'Português - Portuguese [PT-BR]',
            'Русский - Russian [RU]',
            'Türkçe - Turkish [TR]',
            'Українська - Ukrainian [UK-UA]'
        ],
        apply_values: ['en_US', 'es_Us'],
        defaultValue: 1
    },
    loadAll_lang: {
        values: ['no', 'yes'],
        defaultValue: 2
    },
    show_banner: {
        values: ['no', 'yes'],
        defaultValue: 2
    },
    av1_codec: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    hevc_codec: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    speed_adjust: {
        values: ['no', 'yes'],
        defaultValue: 1
    },
    ttv_lolProxy: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    proxy_timeout: {
        //Migrated to dialog
        values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 30],
        defaultValue: 10
    },
    T1080: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    k_twitch: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    custom_proxy: {
        values: ['no', 'yes'],
        defaultValue: 0
    },
    custom_proxy_url: {
        values: [''],
        defaultValue: ''
    },
    custom_proxy_has_token: {
        values: ['no', 'yes'],
        defaultValue: 1
    },
    custom_proxy_has_parameter: {
        values: ['no', 'yes'],
        defaultValue: 1
    },
    clip_autoPlayNext: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    seek_preview: {
        values: ['Disabled', 'Single preview', 'Carousel'],
        defaultValue: 3
    },
    PP_workaround: {
        values: ['no', 'yes'],
        defaultValue: 1
    },
    single_clickExit: {
        values: ['no', 'yes'],
        defaultValue: 1
    },
    accessibility_warn: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    ping_warn: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    live_warn: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    app_animations: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    show_feed_player: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    preview_others_volume_new: {
        //Migrated to dialog
        values: Settings_GetVolumes(),
        defaultValue: 6
    },
    preview_volume_new: {
        //Migrated to dialog
        values: Settings_GetVolumes(),
        defaultValue: 21
    },
    screen_preview_volume: {
        //Migrated to dialog
        values: Settings_GetVolumes(),
        defaultValue: 21
    },
    preview_sizes: {
        //Migrated to dialog
        values: ['s', 'm', 'l', 'xl'],
        defaultValue: 2
    },
    preview_screen_sizes: {
        //Migrated to dialog
        values: ['n', 'l'],
        defaultValue: 1
    },
    show_live_player: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    show_vod_player: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    show_clip_player: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    auto_clip_preview: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    show_side_player: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    disable_feed_player_multi: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    start_screen: {
        values: ['Live', 'Feed', 'User', 'Restore', 'Home'],
        defaultValue: 5
    },
    vod_dialog: {
        values: ['last', 'ask', 'start'],
        defaultValue: 1
    },
    auto_refresh_screen: {
        //Migrated to dialog
        values: Settings_GetnotificationTime('m', 'h', 'hs'),
        defaultValue: 6
    },
    auto_minimize_inactive: {
        //Migrated to dialog
        values: Settings_GetnotificationTime('m', 'h', 'hs'),
        defaultValue: 1
    },
    auto_refresh_background: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    show_feed_player_delay: {
        //Migrated to dialog
        values: Settings_GetPreviewDelay('ms', 'sec'),
        defaultValue: 1
    },
    key_up_timeout: {
        //Migrated to dialog
        values: [
            100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 900, 1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800,
            1900, 2000
        ],
        defaultValue: 6
    },
    live_feed_sort: {
        //Migrated to dialog
        values: ['views_more', 'views_less', 'name_a-z', 'name_z-a', 'game_a-z', 'game_z-a', 'uptime_new', 'uptime_old'],
        defaultValue: 1
    },
    burn_in_protection: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    open_host: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    play_stay: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    live_notification: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    title_notification: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    game_notification: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    live_notification_background: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    live_notification_position: {
        //Migrated to dialog
        values: [0, 1, 2, 3, 4, 5],
        defaultValue: 2
    },
    repeat_notification: {
        //Migrated to dialog
        values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        defaultValue: 1
    },
    since_notification: {
        //Migrated to dialog
        values: Settings_GetnotificationTime('m', 'h', 'hs'),
        defaultValue: 7
    },
    global_font_offset: {
        //Migrated to dialog
        values: [-3, -2, -1, 0, 1, 2, 3],
        defaultValue: 4
    },
    buffer_live: {
        //Migrated to dialog
        values: buffer_values,
        defaultValue: 2
    },
    buffer_vod: {
        //Migrated to dialog
        values: buffer_values,
        defaultValue: 2
    },
    buffer_clip: {
        //Migrated to dialog
        values: buffer_values,
        defaultValue: 2
    },
    end_dialog_counter: {
        //Migrated to dialog
        values: ['disable', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        defaultValue: 7
    },
    res_max: {
        //Migrated to dialog
        values: res_values,
        defaultValue: 1
    },
    res_min: {
        //Migrated to dialog
        values: res_values,
        defaultValue: 6 // 720p
    },
    bitrate_main: {
        //Migrated to dialog
        values: Settings_GetBitrates(bitrate_values),
        defaultValue: 1
    },
    bitrate_min: {
        //Migrated to dialog
        values: Settings_GetBitrates(bitrate_values),
        defaultValue: 18 //3 Mbps
    },
    videos_animation: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    thumb_quality: {
        //Migrated to dialog
        values: ['very-low', 'low', 'normal', 'high', 'very-high'],
        defaultValue: 3
    },
    default_quality: {
        values: ['Auto', 'source', '2160p60', '1440p60', '1080p60', '1080p30', '720p60', '720p30', '480p30', '360p30', '160p30'],
        defaultValue: 1
    },
    check_source: {
        values: ['no', 'yes'],
        defaultValue: 2
    },
    enable_mature: {
        values: ['no', 'yes'],
        defaultValue: 2
    },
    enable_embed: {
        values: ['no', 'yes'],
        defaultValue: 2
    },
    clock_offset: {
        //Migrated to dialog
        values: Settings_GenerateClock(),
        defaultValue: 49
    },
    clock_style: {
        //Migrated to dialog
        values: ['24h', '12H AM PM', '12h'],
        defaultValue: 1
    },
    thumb_background: {
        //Migrated to dialog
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    ui_opt: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    custom_opt: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    livenotification_opt: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    blocked_codecs: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    player_buffers: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    playerend_opt: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    preview_settings: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    update_settings: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    proxy_settings: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    player_extracodecs: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    player_bitrate: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    dpad_opt: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    chat_opt: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    backup_sync: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    warnings_opt: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    vod_seek: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    block_qualities: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    },
    vod_seek_min: {
        //Migrated to dialog
        values: JSON.parse(JSON.stringify(Settings_jumpTimers)),
        defaultValue: 1
    },
    vod_seek_max: {
        //Migrated to dialog
        values: JSON.parse(JSON.stringify(Settings_jumpTimers)),
        defaultValue: 11
    },
    vod_seek_time: {
        //Migrated to dialog
        values: JSON.parse(JSON.stringify(Settings_Seek_Time)),
        defaultValue: 3
    },
    dpad_position: {
        //Migrated to dialog
        values: ['Right-Bottom', 'Right-Top', 'Left-Top', 'Left-Bottom'],
        defaultValue: 1
    },
    dpad_opacity: {
        //Migrated to dialog
        values: [
            '0%',
            '5%',
            '10%',
            '15%',
            '20%',
            '25%',
            '30%',
            '35%',
            '40%',
            '45%',
            '50%',
            '55%',
            '60%',
            '65%',
            '70%',
            '75%',
            '80%',
            '85%',
            '90%',
            '95%',
            '100%'
        ],
        defaultValue: 12
    },
    highlight_rewards: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    highlight_first: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    highlight_streamer: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    highlight_mod: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    highlight_atstreamer: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    highlight_atuser: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    highlight_user_send: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    show_sub: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    highlight_bits: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    chat_bot: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    show_actions: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    clear_chat: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    show_chatters: {
        //Migrated to dialog
        values: ['no', 'chatters', 'viewers'],
        defaultValue: 2
    },
    chat_line_animation: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    individual_lines: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    chat_individual_background: {
        //Migrated to dialog
        values: ['disabled', 'enabled', 'bright', 'dark'],
        defaultValue: 1
    },
    chat_showUserNotice: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    disabled_shared: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    chat_logging: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    chat_nickcolor: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    chat_timestamp: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    block_qualities_43: {
        //Migrated to dialog
        values: ['enabled', 'disabled'],
        defaultValue: 1
    },
    block_qualities_21: {
        //Migrated to dialog
        values: ['enabled', 'disabled'],
        defaultValue: 1
    },
    block_qualities_16: {
        //Migrated to dialog
        values: ['enabled', 'disabled'],
        defaultValue: 1
    },
    block_qualities_14: {
        //Migrated to dialog
        values: ['enabled', 'disabled'],
        defaultValue: 1
    },
    block_qualities_10: {
        //Migrated to dialog
        values: ['enabled', 'disabled'],
        defaultValue: 1
    },
    block_qualities_9: {
        //Migrated to dialog
        values: ['enabled', 'disabled'],
        defaultValue: 1
    },
    block_qualities_7: {
        //Migrated to dialog
        values: ['enabled', 'disabled'],
        defaultValue: 1
    },
    block_qualities_4: {
        //Migrated to dialog
        values: ['enabled', 'disabled'],
        defaultValue: 1
    },
    block_qualities_3: {
        //Migrated to dialog
        values: ['enabled', 'disabled'],
        defaultValue: 1
    },
    hide_main_clock: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    hide_player_clock: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    hide_main_screen_title: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    hide_etc_help_text: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    hide_screen_counter: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 1
    },
    round_images: {
        //Migrated to dialog
        values: ['no', 'yes'],
        defaultValue: 2
    },
    update_background: {
        values: ['yes', 'no'],
        set_values: [''],
        defaultValue: 1
    },
    update_show: {
        values: ['yes', 'toast', 'no'],
        set_values: [''],
        defaultValue: 1
    },
    chat_show_badges: {
        values: ['no', 'yes'],
        defaultValue: 2
    },
    chat_show_badges_mod: {
        values: ['no', 'yes'],
        defaultValue: 2
    },
    chat_show_badges_vip: {
        values: ['no', 'yes'],
        defaultValue: 2
    },
    chat_show_badges_shared: {
        values: ['no', 'yes'],
        defaultValue: 2
    },
    backup_enabled: {
        values: ['no', 'yes'],
        defaultValue: 2
    },
    sync_enabled: {
        values: ['no', 'yes'],
        defaultValue: 1
    },
    sync_users: {
        values: ['no', 'yes'],
        defaultValue: 2
    },
    sync_history: {
        values: ['no', 'yes'],
        defaultValue: 2
    },
    sync_settings: {
        values: ['no', 'yes'],
        defaultValue: 2
    },
    backup_account: {
        values: ['None'],
        set_values: [''],
        defaultValue: 1
    }
};

var Settings_GetnotificationTimeMs = [
    0, 600000, 1200000, 1800000, 2700000, 3600000, 7200000, 10800000, 14400000, 18000000, 21600000, 25200000, 28800000, 32400000, 36000000, 39600000,
    43200000, 46800000, 50400000, 54000000, 57600000, 61200000, 64800000, 68400000, 72000000, 75600000, 79200000, 82800000, 86400000
];

var Settings_value_keys = [];
var Settings_positions_length = 0;
// Two-pane settings: panes are contiguous ranges of Settings_value_keys.
var Settings_PaneStarts = [];
var Settings_Pane = 0;
var Settings_PaneFocusNav = true;
//Variable initialization end

function Settings_init() {
    Main_addEventListener('keydown', Settings_handleKeyDown);
    ScreensObj_SetTopLable(STR_SETTINGS);
    Main_ShowElement('settings_holder');
    Main_IconLoad('label_thumb', 'icon-return', STR_GOBACK);
    Main_HideElement('label_refresh');
    Settings_PaneFocusNav = true;
    Settings_PaneShow(0);
    Main_EventScreen('Settings');
}

function Settings_PaneLast() {
    return Settings_Pane + 1 < Settings_PaneStarts.length ? Settings_PaneStarts[Settings_Pane + 1] - 1 : Settings_positions_length - 1;
}

function Settings_NavFocus() {
    for (var i = 0; i < Settings_PaneStarts.length; i++) {
        if (i === Settings_Pane) Main_AddClass('settings_nav_' + i, 'settings_nav_selected');
        else Main_RemoveClass('settings_nav_' + i, 'settings_nav_selected');

        if (i === Settings_Pane && Settings_PaneFocusNav) Main_AddClass('settings_nav_' + i, 'settings_nav_focus');
        else Main_RemoveClass('settings_nav_' + i, 'settings_nav_focus');
    }
}

function Settings_PaneShow(pane) {
    Settings_Pane = pane;

    for (var i = 0; i < Settings_PaneStarts.length; i++) {
        if (i === pane) Main_ShowElement('settings_pane_' + i);
        else Main_HideElement('settings_pane_' + i);
    }

    Settings_cursorY = Settings_PaneStarts[pane];
    Settings_CurY = 0;

    var main = Main_getElementById('settings_main');
    if (main) main.scrollTop = 0;

    Settings_NavFocus();
}

function Settings_GoNav() {
    Settings_PaneFocusNav = true;
    Settings_RemoveInputFocus();
    Settings_NavFocus();
}

function Settings_exit() {
    Settings_ScrollTableReset();
    for (var i = 0; i < Settings_PaneStarts.length; i++) {
        Main_RemoveClass('settings_nav_' + i, 'settings_nav_focus');
        Main_RemoveClass('settings_nav_' + i, 'settings_nav_selected');
    }
    Main_removeEventListener('keydown', Settings_handleKeyDown);
    Main_IconLoad('label_thumb', 'icon-options', STR_THUMB_OPTIONS_TOP);
    Main_ShowElement('label_refresh');
    Settings_RemoveInputFocus();
    Main_HideElement('settings_holder');
}

function Settings_isVisible() {
    return Main_isElementShowing('settings_holder');
}

// The order in Settings_SetSettings is the display order
function Settings_SetSettings() {
    var div = '',
        key,
        array_no_yes = [STR_NO, STR_YES],
        dis_ena = [STR_DISABLED, STR_ENABLED];

    Settings_value_keys = [];

    // Two-pane layout: options are grouped into three contiguous panes
    // (General / Player / More). Settings_PaneStarts[i] is the index in
    // Settings_value_keys where each pane begins.
    var divA = '',
        divB = '',
        divC = '';

    Settings_PaneStarts = [];

    //Individual settings (pane: general)
    Settings_PaneStarts.push(Settings_value_keys.length);
    Settings_value.content_lang.values[0] = STR_LANG_ALL;
    key = 'content_lang';
    divA += Settings_Content(key, Settings_value[key].values, STR_CONTENT_LANG, STR_CONTENT_LANG_SUMMARY);

    key = 'loadAll_lang';
    divA += Settings_Content(key, array_no_yes, STR_LOAD_ALL_LANG, STR_LOAD_ALL_LANG_SUMMARY);

    divA += Settings_Content('enable_mature', dis_ena, STR_ENABLE_MATURE, STR_ENABLE_MATURE_SUMMARY);

    if (!Main_IsOn_OSInterface) {
        divA += Settings_Content('enable_embed', array_no_yes, STR_DISABLE_EMBED, STR_DISABLE_EMBED_SUMMARY);
    }

    divA += Settings_Content('start_screen', ['Directo', 'Feed', 'Usuario', 'Restaurar', 'Inicio'], STR_START_SCREEN, STR_START_SCREEN_SUMMARY);

    // Player settings (pane: player)
    Settings_PaneStarts.push(Settings_value_keys.length);
    divB += Settings_DivTitle('play', STR_SETTINGS_PLAYER);

    divB += Settings_Content('single_clickExit', array_no_yes, STR_SINGLE_EXIT, STR_SINGLE_EXIT_SUMMARY);

    divB += Settings_Content('PP_workaround', dis_ena, STR_PP_WORKAROUND, STR_PP_WORKAROUND_SUMMARY);

    divB += Settings_Content('vod_dialog', [STR_VOD_DIALOG_LAST, STR_VOD_DIALOG_SHOW, STR_VOD_DIALOG_START], STR_VOD_DIALOG, STR_VOD_DIALOG_SUMMARY);

    divB += Settings_Content('check_source', array_no_yes, STR_SOURCE_CHECK, STR_SOURCE_CHECK_SUMMARY);

    divB += Settings_Content('seek_preview', SEEK_PREVIEW_ARRAY, SEEK_PREVIEW, SEEK_PREVIEW_SUMMARY);

    key = 'default_quality';
    Settings_value[key].values[0] = STR_AUTO;
    Settings_value[key].values[1] = STR_SOURCE;
    divB += Settings_Content('default_quality', Settings_value[key].values, STR_DEF_QUALITY, STR_DEF_QUALITY_SUMMARY);

    key = 'speed_adjust';
    Settings_value[key].values[0] = STR_AUTO;
    Settings_value[key].values[1] = STR_SOURCE;
    divB += Settings_Content('speed_adjust', dis_ena, STR_SPEED_ADJUST, STR_SPEED_ADJUST_SUMMARY);

    //Dialog settings (pane: more)
    Settings_PaneStarts.push(Settings_value_keys.length);
    divC += Settings_Content('backup_sync', [STR_ENTER_TO_OPEN], STR_BACKUP_SYNC, null);
    divC += Settings_Content('chat_opt', [STR_ENTER_TO_OPEN], STR_CHAT_OPTIONS, null);
    divC += Settings_Content('ui_opt', [STR_ENTER_TO_OPEN], STR_UI_SETTINGS, null);
    divC += Settings_Content('custom_opt', [STR_ENTER_TO_OPEN], STR_GENERAL_CUSTOM, null);
    divC += Settings_Content('livenotification_opt', [STR_ENTER_TO_OPEN], STR_NOTIFICATION_OPT, null);
    divC += Settings_Content('update_settings', [STR_ENTER_TO_OPEN], STR_UPDATE_OPT, null);
    divC += Settings_Content('warnings_opt', [STR_ENTER_TO_OPEN], STR_WARNINGS, null);

    if (!Main_isTV || !Main_IsOn_OSInterface) {
        divC += Settings_Content('dpad_opt', [STR_ENTER_TO_OPEN], STR_DPAD_OPT, null);
    }

    divC += Settings_Content('proxy_settings', [STR_ENTER_TO_OPEN], PROXY_SETTINGS, null);
    divC += Settings_Content('player_extracodecs', [STR_ENTER_TO_OPEN], STR_PLAYER_EXTRA_CODEC, STR_PLAYER_EXTRA_CODEC_SUMMARY);
    divC += Settings_Content('blocked_codecs', [STR_ENTER_TO_OPEN], STR_BLOCKED_CODEC, STR_BLOCKED_CODEC_SUMMARY);

    divC += Settings_Content('block_qualities', [STR_ENTER_TO_OPEN], STR_BLOCK_RES, STR_BLOCK_RES_SHORT_SUMMARY);
    divC += Settings_Content('player_bitrate', [STR_ENTER_TO_OPEN], STR_PLAYER_BITRATE, STR_PLAYER_BITRATE_SHORT_SUMMARY);

    divC += Settings_Content('preview_settings', [STR_ENTER_TO_OPEN], STR_SIDE_PANEL_PLAYER, null);
    divC += Settings_Content('vod_seek', [STR_ENTER_TO_OPEN], STR_VOD_SEEK, null);
    divC += Settings_Content('playerend_opt', [STR_ENTER_TO_OPEN], STR_END_DIALOG_OPT, null);

    div =
        '<div class="settings_pane" id="settings_pane_0">' +
        Settings_DivTitle('general', STR_SET_GENERAL) +
        divA +
        '</div>' +
        '<div class="settings_pane" id="settings_pane_1">' +
        divB +
        '</div>' +
        '<div class="settings_pane" id="settings_pane_2">' +
        Settings_DivTitle('more', STR_SET_MORE) +
        divC +
        '</div>';

    Main_innerHTML('settings_main', div);
    Main_innerHTML(
        'settings_nav',
        '<div class="settings_nav_item" id="settings_nav_0">' +
            STR_SET_GENERAL +
            '</div>' +
            '<div class="settings_nav_item" id="settings_nav_1">' +
            STR_SETTINGS_PLAYER +
            '</div>' +
            '<div class="settings_nav_item" id="settings_nav_2">' +
            STR_SET_MORE +
            '</div>'
    );
    Settings_positions_length = Settings_value_keys.length;

    //Update array that are base on strings
    var i = 0,
        len = Settings_Seek_Time.length,
        time;

    for (i; i < len; i++) {
        if (Settings_Seek_Time[i] >= 1000) {
            time = Settings_Seek_Time[i] / 1000;

            Settings_value.vod_seek_time.values[i] = time + (time > 1 ? STR_SECONDS : STR_SECOND);
        } else {
            Settings_value.vod_seek_time.values[i] = Settings_Seek_Time[i] + STR_MILLISECONDS;
        }
    }

    i = 0;
    len = Settings_jumpTimers.length;
    for (i; i < len; i++) {
        if (Settings_jumpTimers[i] >= 3600) {
            time = Settings_jumpTimers[i] / 3600;

            Settings_value.vod_seek_min.values[i] = time + STR_HOUR;
        } else if (Settings_jumpTimers[i] >= 60) {
            time = Settings_jumpTimers[i] / 60;

            Settings_value.vod_seek_min.values[i] = time + (time > 1 ? STR_MINUTES : STR_MINUTE);
        } else {
            time = Settings_jumpTimers[i];

            Settings_value.vod_seek_min.values[i] = time + (time > 1 ? STR_SECONDS : STR_SECOND);
        }
    }

    Settings_value.vod_seek_max.values = Settings_value.vod_seek_min.values;

    Settings_value.show_feed_player_delay.values = Settings_GetPreviewDelay(STR_MS, STR_SEC);
    Settings_value.auto_refresh_screen.values = Settings_GetnotificationTime(STR_MINUTES, STR_HOUR, STR_HOURS);
    Settings_value.since_notification.values = Settings_value.auto_refresh_screen.values;
    Settings_value.auto_minimize_inactive.values = Settings_value.auto_refresh_screen.values;
    Settings_value.auto_refresh_background.values = Settings_value.auto_refresh_screen.values;

    Settings_value.dpad_position.values = [
        STR_RIGHT + '-' + STR_BOTTOM,
        STR_RIGHT + '-' + STR_TOP,
        STR_LEFT + '-' + STR_BOTTOM,
        STR_LEFT + '-' + STR_TOP
    ];
}

function Settings_Content(key, valuesArray, STR, STR_SUMMARY) {
    Settings_value_keys.push(key);
    if (valuesArray) Settings_value[key].values = valuesArray;

    return STR_SUMMARY ? Settings_DivOptionWithSummary(key, STR, STR_SUMMARY) : Settings_DivOptionNoSummary(key, STR);
}

function Settings_DivTitle(key, string) {
    return '<div id="setting_title_' + key + '" class="settings_section">' + string + '</div>';
}

function Settings_DivOptionNoSummary(key, string) {
    return (
        '<div id="' +
        key +
        '_div" class="settings_div"><div id="' +
        key +
        '_name" class="settings_name">' +
        string +
        '</div>' +
        '<div class="settings_arraw_div"><div id="' +
        key +
        '_arrow_left" class="left"></div></div>' +
        '<div id="' +
        key +
        '" class="strokedeline settings_value">' +
        Settings_Obj_values(key) +
        '</div>' +
        '<div class="settings_arraw_div"><div id="' +
        key +
        '_arrow_right" class="right"></div></div></div>'
    );
}

function Settings_DivOptionWithSummary(key, string_title, string_summary, fontSize) {
    return (
        '<div id="' +
        key +
        '_div" class="settings_div"><div id="' +
        key +
        '_name" class="settings_name">' +
        string_title +
        '<div id="' +
        key +
        '_summary" class="settings_summary" style="font-size: ' +
        (fontSize ? fontSize : 64) +
        '%;">' +
        string_summary +
        '</div></div>' +
        '<div class="settings_arraw_div"><div id="' +
        key +
        '_arrow_left" class="left"></div></div>' +
        '<div id="' +
        key +
        '" class="strokedeline settings_value">' +
        Settings_Obj_values(key) +
        '</div>' +
        '<div class="settings_arraw_div"><div id="' +
        key +
        '_arrow_right" class="right"></div></div></div>'
    );
}

function Settings_MigrateStartScreen() {
    if (Settings_value.start_screen.defaultValue !== 0) return;

    var oldUser = Main_getItemInt('start_user_screen', 1) - 1;
    var oldFeed = Main_getItemInt('start_at_feed', 1) - 1;
    var oldRestore = Main_getItemInt('restor_playback', 2) - 1;

    if (oldUser === 1) Settings_value.start_screen.defaultValue = 2;
    else if (oldFeed === 1) Settings_value.start_screen.defaultValue = 1;
    else if (oldRestore === 1) Settings_value.start_screen.defaultValue = 3;
}

function Settings_SetDefaults() {
    //Settings animation will call user live that will call play warning middle and the div need to be initiated first
    Play_BottomIconsSet();

    for (var key in Settings_value) {
        Settings_value[key].defaultValue = Main_getItemInt(key, Settings_value[key].defaultValue);
        Settings_value[key].defaultValue -= 1;
        if (Settings_value[key].defaultValue > Settings_Obj_length(key)) Settings_value[key].defaultValue = 0;
    }

    // Migrate old start_user_screen + start_at_feed + restor_playback to unified start_screen
    Settings_MigrateStartScreen();

    Settings_ExtraCodecs(false);
    Settings_SetClock();
    Settings_HideMainClock();
    Settings_HidePlayerClock();
    Settings_HideScreenTitle();
    Settings_SetAutoMinimizeTimeout();
    Settings_HideEtcHelp();
    Main_SetThumb();
    if (!Settings_Obj_default('app_animations')) Settings_SetAnimations();
    Settings_notification_background();
    Settings_notification_position();
    Settings_notification_repeat();
    Settings_notification_sicetime();
    Play_EndSettingsCounter = Settings_Obj_default('end_dialog_counter');
    Settings_ShowCounter();
    Settings_UpdateRoundImages();
    Settings_DisableCodecs = Main_getItemJson('Settings_DisableCodecs', []);
    Settings_CodecsSet();

    Settings_QualitiesCheck();

    Screens_KeyUptimeout = Settings_Obj_values('key_up_timeout');
    OSInterface_SetPreviewOthersAudio(Settings_Obj_default('preview_others_volume_new'));
    Play_AudioReset(0, true);
    OSInterface_SetPreviewAudio(Settings_Obj_default('preview_volume_new'));
    OSInterface_SetPreviewSize(Settings_Obj_default('preview_sizes'));
    OSInterface_SetCheckSource(Settings_Obj_default('check_source') === 1);
    Settings_SetPingWarning();
    SettingsColor_SetAnimationStyleRestore();
    Settings_proxy_set_start();
    Settings_set_proxy_timeout();
    Settings_set_all_notification();
    Settings_SetLang();
    Settings_SetSpeed_adjust();

    Settings_SetResBitRate(0);

    if (!Main_isTV) {
        //Do it again after a delay to make sure the view is ready to receive the update
        Main_setTimeout(Settings_SetDpad, 2500);
    }

    Settings_burn_in_protection_start();

    PlayVod_SetPreviewType();
}

var Languages_Selected;

function Settings_SetLang() {
    Main_ContentLang = Settings_value.content_lang.apply_values[Settings_Obj_default('content_lang')];

    if (Main_ContentLang === '') {
        Languages_Selected = STR_LANG_ALL;
        OSInterface_upDateLang(null);
    } else {
        Languages_Selected = Main_ContentLang.toUpperCase();
        OSInterface_upDateLang(Main_ContentLang);
    }
}

function Settings_RestoreAppLang() {
    var lang = Main_getItemString('app_lang_string', Settings_value.app_lang.apply_values[Settings_Obj_default('app_lang')]),
        i = 0,
        array = Settings_value.app_lang.apply_values,
        len = array.length;

    for (i; i < len; i++) {
        if (Main_A_equals_B(array[i], lang)) {
            var key = 'app_lang';
            Settings_value[key].defaultValue = i;
            Main_setItem(key, Settings_Obj_default(key) + 1);

            break;
        }
    }

    Settings_SetAppLang();
}

var Settings_AppLang = '';
function Settings_SetAppLang() {
    var app_lang = 'es_ES';

    es_ESLang();

    OSInterface_SetLanguage(app_lang);

    Settings_AppLang = app_lang;

    Main_setItem('app_lang_string', app_lang);
}

function Settings_UpdateString() {
    Main_values.WasLangChanged = true;
    Settings_SetAppLang();
    DefaultLang();

    Main_SetStringsMain();
    Main_SetStringsSecondary();
    Play_MakeControls();
    Play_MultiSetPanelInfo();
    Settings_inputFocus(Settings_cursorY);
    ScreensObj_SetTopLable(STR_SETTINGS);
    Main_updateClock();
    Main_checkVersion(true);
    AddUser_UpdateSidePanelAfterShow();
    BrowserTestSetStrings();

    Main_SaveValues();
}

function Settings_CheckPageLang(app_lang) {
    var device_lang = app_lang;

    device_lang = window.navigator.userLanguage || window.navigator.language;

    if (device_lang) device_lang = device_lang.replace('-', '_');
    else return device_lang;

    if (Main_A_includes_B(Settings_value.app_lang.apply_values, device_lang)) {
        var index = 0,
            len = Settings_value.app_lang.apply_values.length;

        for (index; index < len; index++) {
            if (Settings_value.app_lang.apply_values[index] === device_lang) break;
        }

        Settings_value.app_lang.defaultValue = index;
        Main_setItem('app_lang', Settings_Obj_default('app_lang') + 1);

        device_lang = device_lang;
    }

    return device_lang;
}

var Settings_burn_in_protectionId;
var Settings_cursorYBackup;
var Settings_enable_matureBackup;
var Settings_isMature;
var proxyArray = ['k_twitch', 'ttv_lolProxy', 'T1080', 'custom_proxy'];
var proxyArrayFull = ['k_twitch', 'ttv_lolProxy', 'T1080', 'custom_proxy', 'disabled'];
var proxyType = 'disabled';

var Settings_AutoMinimizeTime = 15;
var Settings_AutoMinimizeId;
var Settings_AutoMinimizeWarningId;

var Settings_CurY = 0;

//t = current time
//b = start value
//c = change in value
//d = duration
Math.easeInOutQuad = function (t, b, c, d) {
    t /= d / 2;
    if (t < 1) return (c / 2) * t * t + b;
    t--;
    return (-c / 2) * (t * (t - 2) - 1) + b;
};

var Settings_CodecsValue = [];
var Settings_CodecsPos;
var Settings_DisableCodecs = [];
var Settings_DisableQualities = [];
var Settings_DisableQualitiesLen = 0;
var Settings_CodecsDialogSet = false;

var Settings_ProxyUrlDialogInputId;

function Settings_UpdateSettings(click) {
    Settings_value.update_background.values = [STR_YES, STR_NO];
    Settings_value.update_show.values = STR_UPDATE_SHOW_ARRAY;

    var obj = {
        update_background: {
            defaultValue: Settings_value.update_background.defaultValue,
            values: Settings_value.update_background.values,
            title: STR_UPDATE_CHECK_FOR,
            summary: null
        },
        update_show: {
            defaultValue: Settings_value.update_show.defaultValue,
            values: Settings_value.update_show.values,
            title: STR_UPDATE_SHOW,
            summary: null
        }
    };

    Settings_DialogShow(obj, STR_UPDATE_OPT, click);
}

function Settings_PlayerEnd(click) {
    var yes_no = [STR_NO, STR_YES];
    Settings_value.open_host.values = yes_no;
    Settings_value.play_stay.values = yes_no;
    Settings_value.clip_autoPlayNext.values = yes_no;
    Settings_value.end_dialog_counter.values[0] = STR_END_DIALOG_DISABLE;

    var obj = {
        open_host: {
            defaultValue: Settings_value.open_host.defaultValue,
            values: Settings_value.open_host.values,
            title: STR_OPEN_HOST_SETTINGS,
            summary: null
        },
        play_stay: {
            defaultValue: Settings_value.play_stay.defaultValue,
            values: Settings_value.play_stay.values,
            title: STR_ALWAYS_STAY,
            summary: null
        },
        clip_autoPlayNext: {
            defaultValue: Settings_value.clip_autoPlayNext.defaultValue,
            values: Settings_value.clip_autoPlayNext.values,
            title: STR_AUTO_PLAY_NEXT,
            summary: null
        },
        end_dialog_counter: {
            defaultValue: Settings_value.end_dialog_counter.defaultValue,
            values: Settings_value.end_dialog_counter.values,
            title: STR_END_DIALOG_SETTINGS,
            summary: STR_END_DIALOG_SETTINGS_SUMMARY
        }
    };
    Settings_DialogShow(obj, STR_END_DIALOG_OPT, click);
}

var Settings_RemoveBackupPos = 0;

var Settings_DialogValue = [];
var Settings_DialogPos = 0;
var Settings_DialogScrollCenter = 0;

var Settings_DialogRestoreBackupShowing = false;

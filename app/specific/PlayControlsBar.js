/*
 * SmartTwitchTV - Player bottom controls bar: DOM, focus and visibility
 * Split from PlayEtc.js (behaviour unchanged, functions stay global).
 */

/*
 * Player bar line icons (Apple TV style): inline SVGs keyed by the icon
 * names used in Play_controls definitions. Falls back to the legacy icon
 * font for names not in the map.
 */
var Play_IconSVGs = {
    play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
    'play-1': '<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="6.5" y="5" width="3.6" height="14" rx="1.4" fill="currentColor" stroke="none"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.4" fill="currentColor" stroke="none"/>',
    heart: '<path d="M12 20.5C7 16.9 3.5 13.4 3.5 9.9 3.5 7.3 5.4 5.2 7.9 5.2c1.6 0 3.1.8 4.1 2.1 1-1.3 2.5-2.1 4.1-2.1 2.5 0 4.4 2.1 4.4 4.7 0 3.5-3.5 7-8.5 10.6z" fill="currentColor" stroke="none"/>',
    'heart-o': '<path d="M12 20.5C7 16.9 3.5 13.4 3.5 9.9 3.5 7.3 5.4 5.2 7.9 5.2c1.6 0 3.1.8 4.1 2.1 1-1.3 2.5-2.1 4.1-2.1 2.5 0 4.4 2.1 4.4 4.7 0 3.5-3.5 7-8.5 10.6z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    filmstrip: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7.5 4v16M16.5 4v16M3 8.5h4.5M3 15.5h4.5M16.5 8.5H21M16.5 15.5H21"/>',
    gamepad: '<rect x="2.5" y="7" width="19" height="10.5" rx="5.25"/><path d="M8.5 10.3v4M6.5 12.3h4"/><circle cx="15.8" cy="10.8" r="1" fill="currentColor" stroke="none"/><circle cx="18.2" cy="13.2" r="1" fill="currentColor" stroke="none"/>',
    'movie-play': '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none"/>',
    movie: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none"/>',
    speedometer: '<path d="M3.5 19a8.5 8.5 0 1 1 17 0"/><path d="M12 15.5l3.2-4"/><circle cx="12" cy="15.5" r="1.1" fill="currentColor" stroke="none"/>',
    external: '<path d="M7 17L17 7M9 7h8v8"/>',
    rewind: '<path d="M11 5.5L4.5 12 11 18.5zM19.5 5.5L13 12l6.5 6.5z" fill="currentColor" stroke="none"/>',
    next: '<path d="M5.5 6l8 6-8 6zM17 6h2.5v12H17z" fill="currentColor" stroke="none"/>',
    videocamera: '<path d="M3 8a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M16 10.8l5-3v8.4l-5-3"/>',
    'screen-off': '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M12 16.5V20M9 20.5h6M4.5 16.5L19.5 4.5"/>',
    history: '<path d="M4 5v4h4"/><path d="M4.6 9.2A8 8 0 1 1 4 13"/><path d="M12 8v4.5l3 1.8"/>',
    feed: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="4.5" cy="18" r="1.3" fill="currentColor" stroke="none"/>',
    multi: '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>',
    volume: '<path d="M4 9.5v5h3.8L12 18.8V5.2L7.8 9.5H4z" fill="currentColor" stroke="none"/><path d="M15.2 9.3a3.8 3.8 0 0 1 0 5.4M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/>',
    mute: '<path d="M4 9.5v5h3.8L12 18.8V5.2L7.8 9.5H4z" fill="currentColor" stroke="none"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>',
    'vol-level-0': '<path d="M4 9.5v5h3.8L12 18.8V5.2L7.8 9.5H4z" fill="currentColor" stroke="none"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>',
    'vol-level-1': '<path d="M4 9.5v5h3.8L12 18.8V5.2L7.8 9.5H4z" fill="currentColor" stroke="none"/><path d="M15.2 9.3a3.8 3.8 0 0 1 0 5.4"/>',
    'vol-level-2': '<path d="M4 9.5v5h3.8L12 18.8V5.2L7.8 9.5H4z" fill="currentColor" stroke="none"/><path d="M15.2 9.3a3.8 3.8 0 0 1 0 5.4M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/>',
    'vol-level-3': '<path d="M4 9.5v5h3.8L12 18.8V5.2L7.8 9.5H4z" fill="currentColor" stroke="none"/><path d="M15.2 9.3a3.8 3.8 0 0 1 0 5.4M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/>',
    'vol-level-4': '<path d="M4 9.5v5h3.8L12 18.8V5.2L7.8 9.5H4z" fill="currentColor" stroke="none"/><path d="M15.2 9.3a3.8 3.8 0 0 1 0 5.4M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/>',
    speaker: '<path d="M4 9.5v5h3.8L12 18.8V5.2L7.8 9.5H4z" fill="currentColor" stroke="none"/><path d="M15.5 10h5M15.5 14h5"/>',
    levels: '<path d="M5 10v4M10 7v10M15 5v14M20 8v8"/>',
    'resize-up': '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',
    'resize-down': '<path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5"/>',
    chat: '<rect x="4" y="4" width="16" height="11.5" rx="3"/><path d="M8.5 15.5v4.2L13.5 15.5"/>',
    'chat-stop': '<rect x="4" y="4" width="16" height="11.5" rx="3"/><path d="M8.5 15.5v4.2L13.5 15.5"/><rect x="9.7" y="8" width="1.8" height="4.5" rx=".9" fill="currentColor" stroke="none"/><rect x="12.9" y="8" width="1.8" height="4.5" rx=".9" fill="currentColor" stroke="none"/>',
    'chat-delay': '<rect x="4" y="4" width="16" height="11.5" rx="3"/><path d="M8.5 15.5v4.2L13.5 15.5"/><circle cx="12" cy="9.8" r="2.4"/><path d="M12 8.2v1.8l1.3.8"/>',
    'chat-pos': '<rect x="4" y="4" width="16" height="11.5" rx="3"/><path d="M8.5 15.5v4.2L13.5 15.5"/><circle cx="12" cy="9.8" r="1.1" fill="currentColor" stroke="none"/><path d="M12 6v2M12 11.6V14M8 9.8h2M14 9.8h2"/>',
    'chat-size': '<rect x="4" y="4" width="16" height="11.5" rx="3"/><path d="M8.5 15.5v4.2L13.5 15.5"/><path d="M7.5 9.8h9M9.3 7.6L7.1 9.8l2.2 2.2M14.7 7.6l2.2 2.2-2.2 2.2"/>',
    'chat-brig': '<rect x="4" y="4" width="16" height="11.5" rx="3"/><path d="M8.5 15.5v4.2L13.5 15.5"/><circle cx="12" cy="9.8" r="2"/><path d="M12 5.6v1.2M12 12.8v1.2M7.8 9.8h1.2M15 9.8h1.2M9.2 7l.9.9M13.9 11.7l.9.9M14.8 7l-.9.9M10.1 11.7l-.9.9"/>',
    'chat-font': '<rect x="4" y="4" width="16" height="11.5" rx="3"/><path d="M8.5 15.5v4.2L13.5 15.5"/><path d="M9.3 12.8l2-4.6 2 4.6M10 10.9h2.6"/>',
    'chat-settings': '<rect x="4" y="4" width="16" height="11.5" rx="3"/><path d="M8.5 15.5v4.2L13.5 15.5"/><path d="M7.8 8.6h4.6M7.8 11.8h8"/><circle cx="14.6" cy="8.6" r="1.2" fill="currentColor" stroke="none"/><circle cx="10.4" cy="11.8" r="1.2" fill="currentColor" stroke="none"/>',
    keyboard: '<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M6.5 10.5h.01M10 10.5h.01M13.5 10.5h.01M17 10.5h.01M7 14h10"/>',
    proxy: '<circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="4.5" ry="8.5"/><path d="M3.5 12h17"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="4.5" ry="8.5"/><path d="M3.5 12h17"/>',
    status: '<path d="M3 12h4l2.5-6 4.5 12L16.5 12H21"/>',
    preview: '<path d="M2.8 12S6.2 5.8 12 5.8 21.2 12 21.2 12 17.8 18.2 12 18.2 2.8 12 2.8 12z"/><circle cx="12" cy="12" r="3"/>',
    pp: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><rect x="12.5" y="12" width="5.5" height="4.5" rx="1" fill="currentColor" stroke="none"/>',
    'remote-control': '<rect x="7.5" y="3" width="9" height="18" rx="4"/><circle cx="12" cy="8" r="1" fill="currentColor" stroke="none"/><path d="M10 12.5h4M10 15.5h4"/>',
    'key-left': '<path d="M14.5 5.5L8 12l6.5 6.5"/>'
};

function Play_IconSVG(name) {
    var inner = Play_IconSVGs[name];
    if (!inner) return null;
    return (
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        inner +
        '</svg>'
    );
}

function Play_IconHtml(name, id, style, cls) {
    var svg = Play_IconSVG(name),
        idAttr = id ? ' id="' + id + '"' : '',
        styleAttr = style ? ' style="' + style + '"' : '';
    if (svg) return '<span' + idAttr + ' class="controls_button_icon_svg' + (cls ? ' ' + cls : '') + '"' + styleAttr + '>' + svg + '</span>';
    return '<i' + idAttr + ' class="' + (cls || 'pause_button3d') + ' icon-' + name + '"' + styleAttr + '></i>';
}

function Play_MakeControlsDOM() {
    var div,
        doc = Main_getElementById('controls_holder'),
        fragment = document.createDocumentFragment(),
        keys = Object.keys(Play_controls),
        i = 0,
        len = keys.length;

    Main_emptyWithEle(doc);
    Play_controlsSize = -1;

    for (i; i < len; i++) {
        div = document.createElement('div');
        div.className = 'controls_button_holder';
        div.setAttribute('id', 'controls_' + i);

        div.innerHTML =
            '<div id="controls_button_' +
            i +
            '" class="controls_button"><div id="controls_button_icon_holder_' +
            i +
            (Play_controls[i].offsetY ? '" style="transform: translateY(' + Play_controls[i].offsetY + '%);"' : '"') +
            '>' +
            Play_IconHtml(Play_controls[i].icons, 'controls_button_icon_' + i) +
            '</div></div><div id="controls_text_holder' +
            i +
            '" class="controls_text_title_holder" style="opacity: 0;"><div id="controls_text_title_' +
            i +
            '" class="controls_button_title strokedeline" >' +
            Play_controls[i].string +
            '</div><div id="controls_text_summary_' +
            i +
            '" class="controls_button_title strokedeline" >' +
            (Play_controls[i].values ? Play_SetControlsArrows(i) : STR_SPACE_HTML) +
            '</div></div></div>';

        fragment.appendChild(div);
        Play_controlsSize++;
        Play_controls[i].position = i;
        Play_controls[i].visible = true;
        Play_controls[i].doc = div;
    }
    doc.appendChild(fragment);

    i = 0;
    for (i; i < len; i++) {
        Play_controls[i].doc_title = Main_getElementById('controls_text_title_' + i);
        Play_controls[i].doc_name = Main_getElementById('controls_name_' + i);
        Play_controls[i].doc_up = Main_getElementById('control_arrow_up_' + i);
        Play_controls[i].doc_down = Main_getElementById('control_arrow_down' + i);
        Play_controls[i].button = Main_getElementById('controls_button_' + i);
        Play_controls[i].button_text = Main_getElementById('controls_text_holder' + i);

        if (Play_controls[i].bottomArrows) Play_BottomArrows(i);
        if (Play_controls[i].setLabel) Play_controls[i].setLabel();
    }

    Play_ResetLowlatency();
    Play_ResetSpeed();
    Play_ChatDelayPosition = Play_ChatDelayValue > 1 ? Play_controls[Play_controlsChatDelay].values[Play_ChatDelayValue] * 1000 : Play_ChatDelayValue;
    Play_ResetProxy();
}

function Play_SetControlsArrows(key) {
    return (
        '<div id="controls_arrows_' +
        key +
        '" style="max-height: 3ch; font-size: 50%; display: inline-block; vertical-align: middle;">' +
        '<div style="display: inline-block;"><div id="control_arrow_up_' +
        key +
        '" class="up"></div><div id="control_arrow_down' +
        key +
        '" class="down"></div></div></div>&nbsp;<div id="controls_name_' +
        key +
        '" class="arrows_text">' +
        Play_controls[key].values[Play_controls[key].defaultValue] +
        '</div>'
    );
}

function Play_SetControlsVisibility(prop) {
    var isMainBar = prop === 'ShowInLive' || prop === 'ShowInVod' || prop === 'ShowInClip';
    if (isMainBar && !Play_AppleEssentialControls) {
        Play_AppleEssentialControls = {};
        Play_AppleEssentialControls[Play_controlsBack] = true;
        Play_AppleEssentialControls[Play_controlsChanelCont] = true;
        Play_AppleEssentialControls[Play_controlsFollow] = true;
        Play_AppleEssentialControls[Play_controlsQuality] = true;
        Play_AppleEssentialControls[Play_controlsChat] = true;
        Play_AppleEssentialControls[Play_controlsChatSettings] = true;
        Play_AppleEssentialControls[Play_controlsAudio] = true;
        Play_AppleEssentialControls[Play_MultiStream] = true;
        Play_AppleEssentialControls[Play_controlsSpeed] = true;
        Play_AppleEssentialControls[Play_controlsChapters] = true;
    }

    for (var key in Play_controls) {
        var ctrl = Play_controls[key];
        var shouldBeVisible = !!ctrl[prop] && (!isMainBar || !!Play_AppleEssentialControls[key]);
        if (ctrl.visible !== shouldBeVisible) {
            ctrl.doc.style.display = shouldBeVisible ? '' : 'none';
            ctrl.visible = shouldBeVisible;
        }
    }

    if (!Play_controls[Play_PanelCounter].visible) {
        Play_IconsResetFocus();
    }
}

function Play_BottomOptionsPressed(PlayVodClip) {
    if (Play_controls[Play_PanelCounter].enterKey) {
        Play_controls[Play_PanelCounter].enterKey(PlayVodClip);
    } else {
        Play_ResetPanel(PlayVodClip);
    }
}

function Play_ResetPanel(PlayVodClip) {
    Play_clearHidePanel();
    if (PlayVodClip === 1) Play_setHidePanel();
    else if (PlayVodClip === 2) PlayVod_setHidePanel();
    else if (PlayVodClip === 3) PlayClip_setHidePanel();
}

function Play_BottomUpDown(PlayVodClip, adder) {
    if (Play_controls[Play_PanelCounter].updown) {
        Play_controls[Play_PanelCounter].updown(adder, PlayVodClip);
    } else if (adder === 1 && (PlayVodClip > 1 || !Play_StayDialogVisible())) {
        PlayVod_PanelY--;
        Play_BottomIconsFocus();
    }
}

function Play_IconsAddFocus() {
    Main_AddClassWithEle(Play_controls[Play_PanelCounter].button, Play_BottonIcons_Focus_Class);

    Play_controls[Play_PanelCounter].button_text.style.opacity = '1';

    if (Play_controls[Play_PanelCounter].isChat && (!Play_isChatShown() || !Play_isFullScreen)) {
        Play_controls[Play_controlsChat].button_text.style.opacity = '1';
    } else if (Play_PanelCounter !== Play_controlsChat && !Play_controls[Play_PanelCounter].isChat) {
        Play_controls[Play_controlsChat].button_text.style.opacity = '0';
    }
}

function Play_IconsRemoveFocus() {
    Main_RemoveClassWithEle(Play_controls[Play_PanelCounter].button, Play_BottonIcons_Focus_Class);
    Play_controls[Play_PanelCounter].button_text.style.opacity = '0';
    //in case chat is disable and the warning is showing because some chat option was selected
    Play_controls[Play_controlsChat].button_text.style.opacity = '0';
}

function Play_BottomLeftRigt(PlayVodClip, adder, skipRemoveFocus) {
    if (!skipRemoveFocus) Play_IconsRemoveFocus();

    Play_PanelCounter += adder;

    if (Play_PanelCounter > Play_controlsSize) Play_PanelCounter = 0;
    else if (Play_PanelCounter < 0) Play_PanelCounter = Play_controlsSize;

    if (!Play_controls[Play_PanelCounter].visible) {
        Play_BottomLeftRigt(PlayVodClip, adder, true);
        return;
    }

    Play_IconsAddFocus();
}

function Play_BottomShow(position) {
    Play_controls[position].doc.style.display = '';
    Play_controls[position].visible = true;
}

function Play_BottomHide(position) {
    Play_controls[position].doc.style.display = 'none';
    Play_controls[position].visible = false;
}

function Play_BottomArrows(position, skip_name) {
    var doc_up = Play_controls[position].doc_up,
        doc_down = Play_controls[position].doc_down;

    if (Play_controls[position].values.length === 1) {
        doc_up.classList.add('hide');
        doc_down.classList.add('hide');
    } else if (!Play_controls[position].defaultValue) {
        doc_up.classList.remove('hide');
        doc_down.classList.remove('hide');

        doc_up.style.opacity = '1';
        doc_down.style.opacity = '0.2';
    } else if (Play_controls[position].defaultValue === Play_controls[position].values.length - 1) {
        doc_up.classList.remove('hide');
        doc_down.classList.remove('hide');

        doc_up.style.opacity = '0.2';
        doc_down.style.opacity = '1';
    } else {
        doc_up.classList.remove('hide');
        doc_down.classList.remove('hide');

        doc_up.style.opacity = '1';
        doc_down.style.opacity = '1';
    }

    if (!skip_name) {
        Main_textContentWithEle(Play_controls[position].doc_name, Play_controls[position].values[Play_controls[position].defaultValue]);
    }
}

function Play_BottomIconsSet() {
    Play_pause_next_div = Main_getElementById('pause_next_div');

    Play_dialog_warning_play_middle_text = Main_getElementById('dialog_warning_play_middle_text');
    Play_dialog_warning_play_middle = Main_getElementById('dialog_warning_play_middle');

    Play_dialog_warning_play_text = Main_getElementById('dialog_warning_play_text');
    Play_dialog_warning_play = Main_getElementById('dialog_warning_play');

    Play_info_div = Main_getElementById('playerinfo');
    Play_side_info_div = Main_getElementById('playsideinfo');
    Play_info_quality = Main_getElementById('stream_quality');

    Play_BottonIcons_Next_img = Main_getElementById('next_button_img');
    Play_BottonIcons_Back_img = Main_getElementById('back_button_img');
    Play_BottonIcons_End_Next_Img = Main_getElementById('end_next_img_-1');
    Play_BottonIcons_End_Live_Img = Main_getElementById('end_live_img_1');
    Play_BottonIcons_End_Vod_Img = Main_getElementById('end_vod_img_2');

    Play_BottonIcons_Next_name = Main_getElementById('next_button_text_name');
    Play_BottonIcons_Next_title = Main_getElementById('next_button_text_title');

    Play_BottonIcons_Back_name = Main_getElementById('back_button_text_name');
    Play_BottonIcons_Back_title = Main_getElementById('back_button_text_title');

    Play_BottonIcons_End_name = Main_getElementById('end_next_button_text_name_-1');
    Play_BottonIcons_End_title = Main_getElementById('end_next_button_text_title_-1');

    Play_BottonIcons_Pause = Main_getElementById('pause_button');
    Play_BottonIcons_Next = Main_getElementById('next_button');
    Play_BottonIcons_Back = Main_getElementById('back_button');
    PlayClip_HideShowNextDiv = [Play_BottonIcons_Next, Play_BottonIcons_Back];
    Play_BottonIcons_Progress = Main_getElementById('progress_bar_div');
    Play_BottonIcons_Next_Img_holder = Main_getElementById('next_button_img_holder');
    Play_BottonIcons_Back_Img_holder = Main_getElementById('back_button_img_holder');
    Play_BottonIcons_Progress_Steps = Main_getElementById('progress_bar_steps');
    Play_BottonIcons_Progress_JumpTo = Main_getElementById('progress_bar_jump_to');
    Play_BottonIcons_Progress_CurrentTime = Main_getElementById('progress_bar_current_time');
    Play_BottonIcons_Progress_Duration = Main_getElementById('progress_bar_duration');
    Play_BottonIcons_Progress_PauseHolder = Main_getElementById('progress_pause_holder');

    Play_Controls_Holder = Main_getElementById('controls_holder');

    Play_StreamStatus = Main_getElementById('stream_status');

    Play_infoLiveTime = Main_getElementById('stream_live_time');
    Play_infoWatchingTime = Main_getElementById('stream_watching_time');

    Play_infoPPLiveTime[0] = Main_getElementById('stream_info_pp_livetime0');
    Play_infoPPLiveTime[1] = Main_getElementById('stream_info_pp_livetime1');
    Play_infoPPWatchingTime[0] = Main_getElementById('stream_info_pp_watching_time0');
    Play_infoPPWatchingTime[1] = Main_getElementById('stream_info_pp_watching_time1');

    for (var i = 0; i < 4; i++) {
        Play_infoMultiLiveTime[i] = {};

        Play_infoMultiLiveTime[i].small = Main_getElementById('stream_info_multi_livetime' + i);
        Play_infoMultiLiveTime[i].big = Main_getElementById('stream_info_multi_livetimebig' + i);

        Play_infoMultiWatchingTime[i] = {};

        Play_infoMultiWatchingTime[i].small = Main_getElementById('stream_info_multi_watching_time' + i);
        Play_infoMultiWatchingTime[i].big = Main_getElementById('stream_info_multi_watching_timebig' + i);
    }
}

function Play_BottonIconsResetFocus(skipInfo) {
    PlayVod_PanelY = 1;
    PlayClip_EnterPos = 0;
    Play_BottomIconsFocus(skipInfo);
}

function Play_BottomIconsFocusClear() {
    Main_RemoveClassWithEle(Play_BottonIcons_Pause, Play_BottonIcons_Focus_Class);
    Main_RemoveClassWithEle(Play_BottonIcons_Next, Play_BottonIcons_Focus_Class);
    Main_RemoveClassWithEle(Play_BottonIcons_Back, Play_BottonIcons_Focus_Class);
    Main_RemoveClassWithEle(Play_BottonIcons_Progress, Play_BottonIcons_Focus_Class);
    Main_HideElementWithEle(Play_BottonIcons_Next_Img_holder);
    Main_HideElementWithEle(Play_BottonIcons_Back_Img_holder);
}

function Play_BottomIconsFocus(skipInfo, checkjump, skipHide) {
    if (PlayVod_PanelY < 0) {
        PlayVod_PanelY = 0;
        return;
    }

    Play_BottomIconsFocusClear();

    if (!PlayVod_PanelY) {
        //progress_bar

        if (PlayClip_EnterPos) Main_RemoveClassWithEle(Play_BottonIcons_Progress, 'opacity_zero');

        Play_BottonIconsHide(1);
        Main_AddClassWithEle(Play_BottonIcons_Progress, Play_BottonIcons_Focus_Class);
        Play_IconsRemoveFocus();

        if (PlayVod_addToJump) {
            PlayVod_jumpTime(PlayVod_TimeToJump / Play_DurationSeconds);
            Play_BottonIcons_Progress_Steps.style.display = 'inline-block';
        }
    } else if (PlayVod_PanelY === 1) {
        //pause/next/back buttons

        if (!PlayClip_EnterPos) {
            //pause

            Play_BottonIconsShow(skipInfo);
            Main_AddClassWithEle(Play_BottonIcons_Pause, Play_BottonIcons_Focus_Class);
        } else if (PlayClip_EnterPos === 1) {
            //next

            Main_RemoveClassWithEle(Play_pause_next_div, 'opacity_zero');
            if (!skipHide) Play_BottonIconsHide(2);
            Main_ShowElementWithEle(Play_BottonIcons_Next_Img_holder);
            Main_AddClassWithEle(Play_BottonIcons_Next, Play_BottonIcons_Focus_Class);
        } else if (PlayClip_EnterPos === -1) {
            //back

            Main_RemoveClassWithEle(Play_pause_next_div, 'opacity_zero');
            if (!skipHide) Play_BottonIconsHide(2);
            Main_ShowElementWithEle(Play_BottonIcons_Back_Img_holder);
            Main_AddClassWithEle(Play_BottonIcons_Back, Play_BottonIcons_Focus_Class);
        }

        Play_IconsRemoveFocus();

        if (PlayVod_IsJumping && checkjump) Play_BottomIconsFocusResetProgress();

        Play_BottonIcons_Progress_Steps.style.display = 'none';
    } else if (PlayVod_PanelY === 2) {
        //botton icons

        if (PlayClip_EnterPos) Main_RemoveClassWithEle(Play_Controls_Holder, 'opacity_zero');

        Play_BottonIconsHide(0);
        Play_IconsAddFocus();
        Play_BottonIcons_Progress_Steps.style.display = 'none';
    }
}

function Play_BottomIconsFocusResetProgress() {
    var time = OSInterface_gettime() / 1000;

    PlayVod_ProgressBarrUpdateNoAnimation(time > 1.5 ? time + 1.5 : 0, Play_DurationSeconds, true);
}

function Play_BottonIconsHide(hideType) {
    if (!hideType) {
        Main_AddClassWithEle(Play_pause_next_div, 'opacity_zero');
        Main_AddClassWithEle(Play_BottonIcons_Progress, 'opacity_zero');
    } else if (hideType === 1) {
        Main_AddClassWithEle(Play_pause_next_div, 'opacity_zero');
        Main_AddClassWithEle(Play_Controls_Holder, 'opacity_zero');
    } else if (hideType === 2) {
        Main_AddClassWithEle(Play_Controls_Holder, 'opacity_zero');
        Main_AddClassWithEle(Play_BottonIcons_Progress, 'opacity_zero');
    }

    if (!Play_StayDialogVisible()) {
        Main_AddClassWithEle(Play_info_div, 'opacity_zero');

        if (!Play_Status_Visible) Main_HideElementWithEle(Play_side_info_div);
        else if (Play_Status_Visible === 1) Main_AddClassWithEle(Play_side_info_div, 'playsideinfofocus');
    }
}

function Play_BottonIconsShow(skipInfo) {
    requestAnimationFrame(function () {
        Main_RemoveClassWithEle(Play_pause_next_div, 'opacity_zero');
        Main_RemoveClassWithEle(Play_info_div, 'opacity_zero');
        Main_RemoveClassWithEle(Play_Controls_Holder, 'opacity_zero');
        Main_RemoveClassWithEle(Play_BottonIcons_Progress, 'opacity_zero');
    });

    if (!skipInfo) {
        if (!Play_Status_Visible) Main_ShowElementWithEle(Play_side_info_div);
        else if (Play_Status_Visible === 1) Main_RemoveClassWithEle(Play_side_info_div, 'playsideinfofocus');
    }
}

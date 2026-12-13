/*
 * SmartTwitchTV - Player bottom controls bar: DOM, focus and visibility
 * Split from PlayEtc.js (behaviour unchanged, functions stay global).
 */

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
            '><i id="controls_button_icon_' +
            i +
            '" class="pause_button3d icon-' +
            Play_controls[i].icons +
            '" ></i></div></div><div id="controls_text_holder' +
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

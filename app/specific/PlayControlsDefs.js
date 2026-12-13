/*
 * SmartTwitchTV - Player control definitions data (MakeControlsDefinitions)
 * Split from PlayEtc.js (behaviour unchanged, functions stay global).
 */

function Play_MakeControls() {
    Play_MakeControlsDefinitions();
    Play_MakeControlsDOM();
}

function Play_MakeControlsDefinitions() {
    Play_controls[Play_controlsBack] = {
        //Search
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: true,
        ShowInAudio: true,
        ShowInAudioPP: true,
        ShowInAudioMulti: true,
        ShowInPreview: true,
        ShowInStay: false,
        icons: 'key-left',
        offsetY: -5,
        string: STR_SIDE_PANEL_BACK_MAIN_MENU,
        values: null,
        defaultValue: null,
        enterKey: function (PlayVodClip, skipAddfocus) {
            if (!Play_PanelCounterBefore) return;

            Play_IconsRemoveFocus();
            Play_PanelCounter = Play_PanelCounterBefore;
            Play_PanelCounterBefore = 0;

            Play_SetControlsVisibilityPlayer(PlayVodClip);

            if (!skipAddfocus) Play_IconsAddFocus();
        }
    };

    Play_controls[Play_controlsSearch] = {
        //Search
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: true,
        icons: 'search',
        offsetY: -8,
        string: STR_SEARCH,
        values: null,
        defaultValue: null,
        enterKey: function (PlayVodClip) {
            Play_ForceHidePannel();
            Play_OpenSearch(PlayVodClip);
        }
    };

    Play_controls[Play_controlsChanelCont] = {
        //channel content
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: true,
        icons: 'filmstrip',
        offsetY: -8,
        string: STR_CHANNEL_CONT,
        values: '',
        defaultValue: null,
        enterKey: function (PlayVodClip) {
            Play_ForceHidePannel();
            Play_OpenChannel(PlayVodClip);
        },
        setLabel: function (title) {
            Main_innerHTML(
                'controls_text_summary_' + this.position,
                '<div style="display: initial; max-width: 27%; text-overflow: ellipsis; overflow: hidden; transform: translate(135.5%, 0);">' +
                    title +
                    '</div>'
            );
        }
    };

    Play_controls[Play_controlsGameCont] = {
        //game content
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: true,
        icons: 'gamepad',
        offsetY: -8,
        string: STR_GAME_CONT,
        values: '',
        defaultValue: null,
        enterKey: function (PlayVodClip) {
            Play_ForceHidePannel();
            Play_OpenGame(PlayVodClip);
        },
        setLabel: function (title) {
            Main_innerHTML(
                'controls_text_summary_' + this.position,
                '<div style="display: initial; max-width: 40%; text-overflow: ellipsis; overflow: hidden; transform: translate(75%, 0);">' +
                    (title === '' ? STR_NO_GAME : title) +
                    '</div>'
            );
        }
    };

    Play_controls[Play_controlsOpenLive] = {
        //open live
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'play',
        offsetY: -8,
        string: STR_IS_LIVE,
        values: '',
        defaultValue: null,
        enterKey: function () {
            Play_ForceHidePannel();
            Play_SavePlayData();

            Play_ClipCheckIfIsLive(Main_values.Main_selectedChannel);
        },
        setLabel: function (title, name) {
            Main_innerHTML(
                'controls_text_summary_' + this.position,
                '<div style="display: initial; max-width: 60%; text-overflow: ellipsis; overflow: hidden; transform: translate(33%, 0);">' +
                    title +
                    '</div>'
            );

            Main_innerHTMLWithEle(Play_controls[this.position].doc_title, name + STR_SPACE_HTML + this.string);
        }
    };

    Play_controls[Play_controlsOpenVod] = {
        //open vod
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'movie-play',
        offsetY: -9,
        string: STR_OPEN_BROADCAST,
        values: '',
        defaultValue: null,
        enterKey: function () {
            Play_ForceHidePannel();
            PlayClip_OpenVod();
        },
        setLabel: function (title, name) {
            Main_innerHTML(
                'controls_text_summary_' + this.position,
                '<div style="display: initial; max-width: 60%; text-overflow: ellipsis; overflow: hidden; transform: translate(33%, 0);">' +
                    title +
                    '</div>'
            );

            Main_textContentWithEle(Play_controls[this.position].doc_title, this.string + ' - ' + name);
        }
    };

    Play_controls[Play_controlsFollow] = {
        //following
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: true,
        icons: 'heart-o',
        offsetY: -5,
        string: STR_FOLLOW,
        values: '',
        defaultValue: null,
        enterKey: function (PlayVodClip) {
            AddCode_Channel_id = PlayVodClip === 1 ? Play_data.data[14] : Main_values.Main_selectedChannel_id;
            Play_FollowUnfollow();

            Play_ResetPanel(PlayVodClip);
        },
        setLabel: function (string, AddCode_IsFollowing) {
            Main_textContentWithEle(Play_controls[this.position].doc_title, string);
            this.setIcon(AddCode_IsFollowing);
            //Main_textContent('controls_text_summary_' + this.position, AddCode_IsFollowing ? STR_CLICK_UNFOLLOW : STR_CLICK_FOLLOW);
        },
        setIcon: function (AddCode_IsFollowing) {
            Main_innerHTML(
                'controls_button_icon_holder_' + this.position,
                '<i id="controls_button_icon_' +
                    this.position +
                    '" class="pause_button3d icon-' +
                    (AddCode_IsFollowing ? 'heart' : 'heart-o') +
                    '" style="color: #' +
                    (AddCode_IsFollowing ? '6441a4' : 'FFFFFF') +
                    ';" ></i>'
            );
        }
    };

    Play_controls[Play_controlsSpeed] = {
        //speed
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'speedometer',
        offsetY: -5,
        string: STR_SPEED,
        values: [0.25, 0.5, 0.75, 1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 3.75, 4, 5, 6, 7, 8],
        defaultValue: 3,
        enterKey: function () {
            if (Play_StayDialogVisible()) return;

            Play_CurrentSpeed = this.defaultValue;
            OSInterface_setPlaybackSpeed(this.values[this.defaultValue]);
            Play_ResetSpeed();
        },
        updown: function (adder) {
            this.defaultValue += adder;
            if (this.defaultValue < 0) this.defaultValue = 0;
            else if (this.defaultValue > this.values.length - 1) this.defaultValue = this.values.length - 1;
            this.bottomArrows();
            this.setLabel();
        },
        setLabel: function () {
            Main_textContentWithEle(
                this.doc_name,
                this.values[this.defaultValue] + (this.values[this.defaultValue] === 1 ? 'x (' + STR_NORMAL + ')' : 'x')
            );
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position);
        }
    };

    Play_controls[Play_controlsExternal] = {
        //External
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'external',
        string: STR_OPEN_EXTERNAL_PLAYER,
        values: ['1080p60 | Source | 10.00Mbps | avc'],
        defaultValue: 0,
        enterKey: function (PlayVodClip) {
            if (Play_StayDialogVisible()) return;

            if (Main_IsOn_OSInterface) {
                OSInterface_OpenExternal(Play_ExternalUrls[Play_controls[this.position].defaultValue]);
            } else {
                Play_showWarningMiddleDialog(STR_NOT_SUPPORT_BROWSER, 2000);
                return;
            }

            Play_hidePanelFull(PlayVodClip);
        },
        updown: function (adder) {
            this.defaultValue += adder;
            if (this.defaultValue < 0) this.defaultValue = 0;
            else if (this.defaultValue > this.values.length - 1) this.defaultValue = this.values.length - 1;

            this.setLabel();
        },
        setLabel: function () {
            Main_textContentWithEle(this.doc_name, Play_controls[this.position].values[Play_controls[this.position].defaultValue]);
            this.bottomArrows();
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position);
        }
    };

    Play_controls[Play_controlsRewind] = {
        //open rewind
        ShowInLive: true,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'rewind',
        offsetY: -2,
        string: STR_OPEN_REWIND,
        values: null,
        defaultValue: null,
        enterKey: function () {
            var rewindId = Play_RewindId[Play_data.data[7]];

            if (rewindId) {
                Main_values.ChannelVod_vodId = rewindId;
            } else {
                Play_showWarningMiddleDialog(STR_OPEN_REWIND_FAIL, 3000);
                return;
            }

            Play_ForceHidePannel();
            Main_vodOffset = 0;

            Main_clearInterval(Play_ShowPanelStatusId);
            Main_values.Play_WasPlaying = 0;
            Play_ClearPlay(true);
            Play_isOn = false;
            Play_DurationSeconds = 0;

            Play_handleKeyUpClear();
            Play_OpenRewind = true; //used by PlayVod_Start and PlayVod_onPlayerStartPlay
            Main_PlayVodHandleKeyDown();
            Play_showBufferDialog();
            PlayVod_Start();
        },
        setLabel: function () {
            Main_textContent('controls_text_summary_' + this.position, STR_OPEN_REWIND_SUMMARY);
        }
    };

    Play_controls[Play_controlsQuality] = {
        //quality
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'videocamera',
        offsetY: -6,
        string: STR_QUALITY,
        values: ['1080p60 | Source | 10.00Mbps | avc'],
        defaultValue: 0,
        enterKey: function (PlayVodClip) {
            if (Play_StayDialogVisible()) return;

            var oldQuality;
            if (PlayVodClip === 1) {
                Play_data.quality = Play_data.qualityPlaying;

                Play_data_base.quality = Play_data.quality;

                oldQuality = Play_data.quality;
                Play_SetPlayQuality(Play_data.qualities[Play_data.qualityIndex].id);
                Play_SetHtmlQuality(Play_info_quality);

                if (oldQuality !== Play_data.quality) {
                    OSInterface_SetQuality(Play_data.qualities[Play_data.qualityIndex].position); //just quality change
                } else {
                    OSInterface_RestartPlayer(1, 0, 0); //restart the player
                }

                Play_qualityIndexReset();
            } else if (PlayVodClip === 2) {
                PlayVod_quality = PlayVod_qualityPlaying;

                oldQuality = PlayVod_quality;
                PlayVod_quality = PlayVod_qualities[PlayVod_qualityIndex].id;
                PlayVod_qualityPlaying = PlayVod_quality;
                PlayVod_SetHtmlQuality(Play_info_quality);

                if (oldQuality !== PlayVod_quality) {
                    OSInterface_SetQuality(PlayVod_qualities[PlayVod_qualityIndex].position); //just quality change
                } else {
                    OSInterface_RestartPlayer(2, OSInterface_gettime(), 0); //resetart the player
                }

                PlayVod_qualityIndexReset();
            } else if (PlayVodClip === 3) {
                PlayClip_quality = PlayClip_qualityPlaying;

                PlayClip_quality = PlayClip_qualities[PlayClip_qualityIndex].id;
                PlayClip_qualityPlaying = PlayClip_quality;
                PlayClip_playingUrl = PlayClip_qualities[PlayClip_qualityIndex].url;
                PlayClip_SetHtmlQuality(Play_info_quality);
                PlayClip_onPlayer();

                PlayClip_qualityIndexReset();
            }
            Play_ResetPanel(PlayVodClip);
        },
        updown: function (adder, PlayVodClip) {
            Play_updownquality(adder, PlayVodClip, Play_controlsQuality);
        }
    };

    Play_controls[Play_controlsQualityMini] = {
        //quality for picture in picture
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: true,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'videocamera',
        offsetY: -6,
        string: STR_PLAYER_RESYNC,
        values: STR_QUALITY_PP,
        defaultValue: 2,
        enterKey: function (PlayVodClip) {
            if (Play_StayDialogVisible()) return;

            if (this.defaultValue === 2) {
                //both
                OSInterface_RestartPlayer(1, 0, 0);
                OSInterface_RestartPlayer(1, 0, 1);
            } else if (this.defaultValue)
                OSInterface_RestartPlayer(1, 0, 0); //main
            else OSInterface_RestartPlayer(1, 0, 1); //small

            this.setLabel();
            Play_ResetPanel(PlayVodClip);
        },
        updown: function (adder) {
            this.defaultValue += adder;
            if (this.defaultValue < 0) this.defaultValue = this.values.length - 1;
            else if (this.defaultValue > this.values.length - 1) this.defaultValue = 0;

            this.setLabel();
        },
        setLabel: function () {
            if (!PlayExtra_data.data || !Play_data.data) return;

            var text = !this.defaultValue ? PlayExtra_data.data[1] : Play_data.data[1];

            Main_textContentWithEle(
                this.doc_name,
                Play_controls[this.position].defaultValue < 2
                    ? Play_controls[this.position].values[Play_controls[this.position].defaultValue] + ' - ' + text
                    : Play_controls[this.position].values[Play_controls[this.position].defaultValue]
            );
        }
    };

    Play_controls[Play_controlsQualityMulti] = {
        //quality for Multi
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'videocamera',
        offsetY: -6,
        string: STR_PLAYER_RESYNC,
        values: STR_QUALITY_MULTI,
        defaultValue: 0,
        enterKey: function (PlayVodClip) {
            if (Play_StayDialogVisible()) return;

            if (!this.defaultValue) {
                //restart all

                var i = 0;

                for (i; i < Play_MultiArray_length; i++) {
                    if (Play_MultiArray[i].data.length > 0) {
                        OSInterface_StartMultiStream(i, Play_MultiArray[i].AutoUrl, Play_MultiArray[i].playlist, true);
                    }
                }
            } else {
                var pos = Play_controls[this.position].defaultValue - 1;

                OSInterface_StartMultiStream(pos, Play_MultiArray[pos].AutoUrl, Play_MultiArray[pos].playlist, true);
            }

            Play_ResetPanel(PlayVodClip);
        },
        updown: function (adder) {
            this.defaultValue += adder;

            if (this.defaultValue < 0) this.defaultValue = this.values.length - 1;
            else if (this.defaultValue > this.values.length - 1) this.defaultValue = 0;

            //prevent change not activi video
            if (this.defaultValue && !Play_MultiArray[Play_controls[this.position].defaultValue - 1].data.length) {
                this.updown(adder);
                return;
            }

            this.setLabel();
        },
        setLabel: function () {
            var pos = Play_controls[this.position].defaultValue - 1;

            if (this.defaultValue && !Play_MultiArray[pos]) return;

            Main_textContentWithEle(
                this.doc_name,
                Play_controls[this.position].defaultValue
                    ? Play_controls[this.position].values[Play_controls[this.position].defaultValue] + ' - ' + Play_MultiArray[pos].data[1]
                    : Play_controls[this.position].values[Play_controls[this.position].defaultValue]
            );
        }
    };

    Play_controls[Play_controlsScreeOff] = {
        //quality
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: true,
        icons: 'screen-off',
        offsetY: -6,
        string: STR_SCREEN_OFF,
        enterKey: function (PlayVodClip) {
            Play_hidePanelFull(PlayVodClip);

            //prevent out of sync input disable the screen off as soon as it is enabled
            Main_setTimeout(function () {
                Play_ScreeIsOff = true;
                Settings_ScreenOff();
            }, 100);
        }
    };

    Play_controls[Play_controlsLowLatency] = {
        //LowLatenc
        ShowInLive: true,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'history',
        offsetY: -7,
        string: STR_LOW_LATENCY,
        values: STR_LOWLATENCY_ARRAY,
        defaultValue: Play_LowLatency,
        enterKey: function (PlayVodClip) {
            if (Play_StayDialogVisible()) return;

            Play_LowLatency = this.defaultValue;

            if (Main_IsOn_OSInterface) {
                OSInterface_mSetlatency(Play_LowLatency);

                if (Play_MultiEnable) {
                    var i = 0;

                    for (i; i < Play_MultiArray_length; i++) {
                        if (Play_MultiArray[i].data.length > 0) {
                            OSInterface_StartMultiStream(i, Play_MultiArray[i].AutoUrl, Play_MultiArray[i].playlist);
                        }
                    }
                } else if (PlayExtra_PicturePicture) {
                    OSInterface_StartAuto(Play_data.AutoUrl, Play_data.playlist, 1, 0, 0);
                    OSInterface_StartAuto(PlayExtra_data.AutoUrl, PlayExtra_data.playlist, 1, 0, 1);
                } else {
                    OSInterface_StartAuto(Play_data.AutoUrl, Play_data.playlist, 1, 0, 0);
                }
            }

            if (Play_LowLatency) Play_showWarningMiddleDialog(STR_LOW_LATENCY_SUMMARY, 3000);

            Main_setItem('Play_LowLatency', Play_LowLatency);
            Play_ResetLowlatency();
            Play_ResetPanel(PlayVodClip);
        },
        updown: function (adder) {
            this.defaultValue += adder;
            if (this.defaultValue < 0) this.defaultValue = 0;
            else if (this.defaultValue > this.values.length - 1) this.defaultValue = this.values.length - 1;

            this.bottomArrows();
            this.setLabel();
        },
        setLabel: function () {
            Main_textContentWithEle(this.doc_name, Play_controls[this.position].values[Play_controls[this.position].defaultValue]);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position);
        }
    };

    Play_controls[Play_controlsChapters] = {
        //Chapter
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'feed',
        offsetY: -5,
        string: STR_CHAPTERS,
        values: [],
        defaultValue: 0,
        enterKey: function () {
            PlayVod_TimeToJump = PlayVod_ChaptersArray[this.defaultValue].posMs / 1000;
            PlayVod_jump();
        },
        updown: function (adder) {
            this.defaultValue += adder;
            if (this.defaultValue < 0) this.defaultValue = 0;
            else if (this.defaultValue > this.values.length - 1) this.defaultValue = this.values.length - 1;

            this.bottomArrows();
            this.setLabel();
        },
        setLabel: function () {
            Main_textContentWithEle(this.doc_name, Play_controls[this.position].values[Play_controls[this.position].defaultValue]);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position);
        }
    };

    Play_controls[Play_MultiStream] = {
        //multi
        ShowInLive: true,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'multi',
        string: STR_4_WAY_MULTI,
        values: null,
        enterKey: function (shutdown) {
            if (!Main_IsOn_OSInterface || Play_StayDialogVisible()) return;

            if (Play_MaxInstances < 4) {
                Play_showWarningMiddleDialog(STR_4_WAY_MULTI_INSTANCES.replace('%x', Play_MaxInstances) + STR_4_WAY_MULTI, 3000);
                return;
            }

            Play_MultiEnable = !Play_MultiEnable;
            if (Play_MultiEnable) {
                Play_hidePanel();
                if (!Main_A_includes_B(Play_data.quality, 'Auto')) {
                    Play_SetPlayQuality('Auto');
                    OSInterface_SetQuality(-1);
                    Play_qualityDisplay(Play_getQualitiesCount, 0, Play_SetHtmlQuality, Play_controls[Play_controlsQuality]);
                }

                OSInterface_EnableMultiStream(Play_Multi_MainBig, 0);

                var i = 0;
                for (i; i < 4; i++) {
                    Play_MultiArray[i] = JSON.parse(JSON.stringify(Play_data_base));
                }

                Play_MultiArray[0] = JSON.parse(JSON.stringify(Play_data));
                Play_MultiSetInfo(
                    0,
                    Play_MultiArray[0].data[3],
                    Play_MultiArray[0].data[13],
                    Play_MultiArray[0].data[1],
                    Play_MultiArray[0].data[8],
                    Play_MultiArray[0].data[9],
                    twemoji.parse(Play_MultiArray[0].data[2], false, true),
                    Play_MultiArray[0].data[14]
                );

                if (PlayExtra_PicturePicture) {
                    Play_MultiArray[1] = JSON.parse(JSON.stringify(PlayExtra_data));
                    Play_MultiSetInfo(
                        1,
                        Play_MultiArray[1].data[3],
                        Play_MultiArray[1].data[13],
                        Play_MultiArray[1].data[1],
                        Play_MultiArray[1].data[8],
                        Play_MultiArray[1].data[9],
                        twemoji.parse(Play_MultiArray[1].data[2], false, true),
                        Play_MultiArray[1].data[14]
                    );
                }

                Play_Multi_SetPanel();

                for (i = PlayExtra_PicturePicture ? 2 : 1; i < 4; i++) {
                    Play_MultiInfoReset(i);
                }

                Play_MultiChatBeffore = Play_isChatShown();
                if (Play_MultiChatBeffore) Play_controls[Play_controlsChat].enterKey();
                Play_SetAudioIcon();

                Main_EventPlay(
                    'MultiStream',
                    Play_MultiArray[0].data[6],
                    Play_MultiArray[0].data[3],
                    !Main_A_includes_B(Play_MultiArray[0].data[1], STR_USER_HOSTED_BY) ? Play_MultiArray[0].data[15] : 'HOSTING'
                );
            } else {
                OSInterface_DisableMultiStream();
                Play_Multi_UnSetPanel(shutdown);
                Play_CleanHideExit();
                Play_getQualities(1, PlayExtra_PicturePicture);
            }
        }
    };

    Play_controls[Play_controlsAudio] = {
        //Audio
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'volume',
        offsetY: -4,
        string: STR_VOLUME_CONTROLS,
        values: null,
        defaultValue: null,
        enterKey: function () {
            Play_PanelCounterBefore = Play_controlsAudio;
            Play_IconsRemoveFocus();

            Play_PanelCounter = Play_controlsBack;
            Play_controlsAudioUpdateicons();

            Play_IconsAddFocus();
        }
    };

    Play_controls[Play_controlsChatSide] = {
        //chat side
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: true,
        icons: Play_isFullScreen ? 'resize-down' : 'resize-up',
        offsetY: -7,
        string: STR_CHAT_VIDEO_MODE,
        values: null,
        defaultValue: null,
        enterKey: function (PlayVodClip) {
            Play_isFullScreen = !Play_isFullScreen;
            Play_SetFullScreen(Play_isFullScreen);

            if (PlayExtra_PicturePicture) {
                if (!Play_isFullScreen) {
                    ChatLive_Init(1);
                    PlayExtra_ShowChat();
                } else {
                    ChatLive_Clear(1);
                    PlayExtra_HideChat();
                }
            }
            Chat_SetHighlights();
            this.setLabel();
            this.setIcon();
            Play_ResetPanel(PlayVodClip);
        },
        setLabel: function () {
            var title = Play_isFullScreen ? STR_CHAT_SIDE_FULL : STR_CHAT_SIDE;
            if (PlayExtra_PicturePicture) title = Play_isFullScreen ? STR_CHAT_PP_SIDE_FULL : STR_CHAT_5050;

            Main_textContentWithEle(Play_controls[this.position].doc_title, STR_CHAT_VIDEO_MODE + ' - ' + title);

            title = !Play_isFullScreen ? STR_CHAT_SIDE_FULL : STR_CHAT_SIDE;
            if (PlayExtra_PicturePicture) title = !Play_isFullScreen ? STR_CHAT_PP_SIDE_FULL : STR_CHAT_5050;

            Main_textContent('controls_text_summary_' + this.position, STR_PRESS_ENTER_TO_CHANGE + title);

            if (Play_controls[Play_controlsChat].position) Play_controls[Play_controlsChat].setLabel();
        },
        setIcon: function () {
            var icon = Play_isFullScreen ? 'resize-down' : 'resize-up';
            if (PlayExtra_PicturePicture) icon = 'pp';

            Main_innerHTML(
                'controls_button_icon_holder_' + this.position,
                '<i id="controls_button_icon_' + this.position + '" class="pause_button3d icon-' + icon + '" ></i>'
            );
        }
    };

    Play_controls[Play_controlsChat] = {
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: true,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: true,
        icons: 'chat',
        offsetY: -3,
        string: STR_CHAT_SHOW,
        values: null,
        defaultValue: null,
        enterKey: function () {
            if ((!Play_isFullScreen && !Play_MultiEnable) || Play_Multi_MainBig) return;

            if (!Play_isChatShown() && !Play_isEndDialogVisible()) {
                Play_showChat();
                Play_ChatEnable = true;
            } else {
                Play_hideChat();
                Play_ChatEnable = false;
            }
            Main_setItem('ChatEnable', Play_ChatEnable ? 'true' : 'false');
            this.setLabel();
        },
        setLabel: function () {
            var string = Play_isChatShown() ? STR_YES : STR_NO;

            if (!Play_isFullScreen && !Play_MultiEnable) {
                string = PlayExtra_PicturePicture ? STR_CHAT_5050 : STR_CHAT_SIDE;
            } else if (Play_MultiEnable && Play_Multi_MainBig) string = STR_MULTI_MAIN_WINDOW;

            Main_textContent('controls_text_summary_' + this.position, '(' + string + ')');
        }
    };

    Play_controls[Play_controlsChatSend] = {
        ShowInLive: true,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: true,
        icons: 'keyboard',
        offsetY: -5,
        string: STR_CHAT_WRITE,
        values: null,
        defaultValue: null,
        enterKey: function () {
            if (Main_values.Play_ChatForceDisable) {
                Play_showWarningMiddleDialog(STR_CHAT_DISABLE, 1500);
                return;
            } else if (!AddUser_UserIsSet() || !AddUser_UsernameArray[0].access_token) {
                Play_showWarningMiddleDialog(STR_NOKEY_CHAT_WARN, 1500);
                return;
            }

            if (PlayExtra_PicturePicture && !Play_isFullScreen) ChatLiveControls_ShowChooseChat();
            else ChatLiveControls_Show();
        }
    };

    Play_controls[Play_controlsChatSettings] = {
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: true,
        icons: 'chat-settings',
        offsetY: -6,
        string: STR_CHAT_EXTRA,
        values: null,
        defaultValue: null,
        enterKey: function () {
            Play_PanelCounterBefore = Play_controlsChatSettings;
            Play_IconsRemoveFocus();
            Play_PanelCounter = Play_controlsBack;
            Play_SetControlsVisibility('ShowInChat');
            Play_IconsAddFocus();
        }
    };

    Play_controls[Play_controlsProxy] = {
        ShowInLive: true,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'proxy',
        offsetY: -5,
        string: PROXY_SERVICE,
        values: STR_PROXY_CONTROLS_ARRAY,
        defaultValue: Settings_get_enabled_Proxy(),
        enterKey: function () {
            var currentProxyEnabled = Settings_get_enabled_Proxy(),
                i,
                key;

            if (this.defaultValue < this.values.length - 1) {
                key = proxyArray[this.defaultValue];
                Settings_value[key].defaultValue = 1;
                Main_setItem(key, 2);
                Settings_set_all_proxy(key);
            } else {
                //reset all proxy to disable
                i = 0;
                var len = proxyArray.length;
                for (i; i < len; i++) {
                    key = proxyArray[i];
                    Settings_value[key].defaultValue = 0;
                    Main_setItem(key, 1);
                }
                Settings_set_all_proxy(proxyArray[0]);
            }

            if (Main_IsOn_OSInterface && currentProxyEnabled !== Settings_get_enabled_Proxy()) {
                Play_showBufferDialog();
                if (Play_MultiEnable) {
                    i = 0;

                    for (i; i < Play_MultiArray_length; i++) {
                        Play_ResumeAfterOnlineMulti(i);
                    }
                } else {
                    if (PlayExtra_PicturePicture) PlayExtra_Resume();
                    Play_loadData();
                }
            }

            Play_ResetProxy();
            Settings_proxy_set_Type();
        },
        updown: function (adder) {
            this.defaultValue += adder;
            if (this.defaultValue < 0) this.defaultValue = 0;
            else if (this.defaultValue > this.values.length - 1) this.defaultValue = this.values.length - 1;
            this.bottomArrows();
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position);
        },
        setLabel: function () {
            Main_textContentWithEle(this.doc_title, PROXY_SERVICE + this.values[this.defaultValue]);
        }
    };

    Play_controls[Play_controlsExportLog] = {
        ShowInLive: true,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: true,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'external',
        offsetY: -5,
        string: STR_EXPORT_LOGS,
        values: null,
        defaultValue: null,
        enterKey: function () {
            Play_ExportProxyLogs();
        }
    };

    Play_controls[Play_controlsPlayerStatus] = {
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'status',
        offsetY: -5,
        string: STR_PLAYER_INFO_VISIBILITY,
        values: STR_PLAYER_INFO_VISIBILITY_ARRAY,
        defaultValue: Play_Status_Visible,
        updown: function (adder, PlayVodClip) {
            this.defaultValue += adder;

            if (this.defaultValue < 0) this.defaultValue = 0;
            else if (this.defaultValue > this.values.length - 1) this.defaultValue = this.values.length - 1;

            Play_Status_Visible = this.defaultValue;

            Main_setItem('Play_Status_Visible', Play_Status_Visible);
            this.bottomArrows();

            Play_ShowPanelStatus(PlayVodClip);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position);
        }
    };

    Play_controls[Play_controlsPreview] = {
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: true,
        icons: 'preview',
        offsetY: -4,
        string: STR_PREVIEW_SET,
        values: null,
        defaultValue: null,
        enterKey: function () {
            Play_PanelCounterBefore = Play_controlsPreview;
            Play_IconsRemoveFocus();
            Play_PanelCounter = Play_controlsBack;

            Play_controls[Play_controlsPreviewEnable].defaultValue = Settings_Obj_default('show_feed_player');
            Play_controls[Play_controlsPreviewEnable].bottomArrows();

            Play_controls[Play_controlsPreviewSize].defaultValue = Settings_Obj_default('preview_sizes');
            Play_controls[Play_controlsPreviewSize].bottomArrows();

            Play_controls[Play_controlsPreviewVolume].defaultValue = Settings_Obj_default('preview_volume_new');
            Play_controls[Play_controlsPreviewVolume].bottomArrows();

            Play_controls[Play_controlsPreviewMainVolume].defaultValue = Settings_Obj_default('preview_others_volume_new');
            Play_controls[Play_controlsPreviewMainVolume].bottomArrows();

            Play_SetControlsVisibility('ShowInPreview');
            Play_IconsAddFocus();
        }
    };

    Play_controls[Play_controlsChatForceDis] = {
        //force disable chat
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: true,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'chat-stop',
        offsetY: -5,
        string: STR_F_DISABLE_CHAT,
        values: null,
        defaultValue: null,
        enterKey: function (PlayVodClip) {
            Main_values.Play_ChatForceDisable = !Main_values.Play_ChatForceDisable;

            if (PlayVodClip === 1) {
                ChatLive_Init(0);
                if (PlayExtra_PicturePicture && !Play_isFullScreen && !Play_MultiEnable) ChatLive_Init(1);
            } else Chat_Init();

            this.setLabel();
            Main_SaveValuesWithTimeout();
        },
        setLabel: function () {
            Main_textContent('controls_text_summary_' + this.position, '(' + (Main_values.Play_ChatForceDisable ? STR_YES : STR_NO) + ')');
        }
    };

    Play_controls[Play_controlsChatDisShared] = {
        //force disable chat
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: true,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'proxy',
        offsetY: -5,
        string: STR_DISABLE_SHARED_CHAT,
        values: [STR_NO, STR_YES],
        defaultValue: Settings_value.disabled_shared.defaultValue,
        enterKey: function () {
            Settings_value.disabled_shared.defaultValue = Settings_value.disabled_shared.defaultValue ? 0 : 1;
            Main_setItem('disabled_shared', Settings_value.disabled_shared.defaultValue + 1);

            this.setLabel();

            ChatLive_checkShared(0, Chat_Id[0]);
            if (PlayExtra_PicturePicture) {
                ChatLive_checkShared(1, Chat_Id[1]);
            }
        },
        setLabel: function () {
            Main_textContent('controls_text_summary_' + this.position, '(' + (Settings_value.disabled_shared.defaultValue ? STR_YES : STR_NO) + ')');
        }
    };

    Play_controls[Play_controlsChatDelay] = {
        //chat delay
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: true,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'chat-delay',
        offsetY: -5,
        string: STR_CHAT_DELAY,
        values: [
            STR_DISABLED,
            STR_CHAT_DELAY_LATENCY_TO_BROADCASTER,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            20,
            25,
            30,
            45,
            60,
            90,
            120,
            150,
            180,
            240,
            300
        ],
        defaultValue: Play_ChatDelayValue,
        isChat: false,
        updown: function (adder) {
            this.defaultValue += adder;

            if (this.defaultValue < 0) this.defaultValue = 0;
            else if (this.defaultValue > this.values.length - 1) this.defaultValue = this.values.length - 1;

            Play_ChatDelayPosition = this.defaultValue > 1 ? this.values[this.defaultValue] * 1000 : this.defaultValue;

            ChatLive_UpdateLatency();

            Main_setItem('Play_ChatDelayValue', this.defaultValue);
            this.bottomArrows();
            this.setLabel();
        },
        setLabel: function () {
            var stringSec = '';

            if (this.defaultValue > 2) stringSec = STR_SECONDS;
            else if (this.defaultValue > 1) stringSec = STR_SECOND;

            Main_textContentWithEle(this.doc_name, this.values[this.defaultValue] + stringSec);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position);
        }
    };

    Play_controls[Play_controlsChatPos] = {
        //chat position
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: true,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'chat-pos',
        offsetY: -6,
        string: STR_CHAT_POS,
        values: STR_CHAT_BASE_ARRAY,
        defaultValue: Play_ChatPositions,
        isChat: true,
        updown: function (adder) {
            if (!Play_isChatShown() || Play_Multi_MainBig || (!Play_isFullScreen && PlayExtra_PicturePicture)) return;

            this.defaultValue += adder;
            if (this.defaultValue < 0) this.defaultValue = this.values.length - 1;
            else if (this.defaultValue > this.values.length - 1) this.defaultValue = 0;

            if (Play_isFullScreen || Play_MultiEnable) {
                Play_ChatPositions += adder;
                Play_ChatPosition();
                this.defaultValue = Play_ChatPositions;
            } else {
                Play_FullScreenPosition = this.defaultValue;
                Play_SetChatFullScreenKeyRight();
            }

            this.setLabel();
            this.bottomArrows();
        },
        setLabel: function () {
            Main_textContentWithEle(this.doc_name, this.values[this.defaultValue]);
        },
        bottomArrows: function () {
            this.doc_up.classList.remove('hide');
            this.doc_down.classList.remove('hide');

            this.doc_up.style.opacity = '1';
            this.doc_down.style.opacity = '1';
        }
    };

    Play_controls[Play_controlsChatSize] = {
        //chat size
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: true,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'chat-size',
        offsetY: -5,
        string: STR_CHAT_SIZE,
        values: ['12.5%', '25%', '50%', '75%', '100%'],
        defaultValue: Play_ChatSizeValue,
        isChat: true,
        updown: function (adder) {
            if (!Play_isChatShown() || Play_Multi_MainBig || (!Play_isFullScreen && PlayExtra_PicturePicture)) {
                return;
            }

            this.defaultValue += adder;

            if (this.defaultValue < 0) this.defaultValue = 0;
            else if (this.defaultValue > this.values.length - 1) {
                this.defaultValue = this.values.length - 1;
                return;
            }

            this.bottomArrows();

            if (Play_isFullScreen || Play_MultiEnable) {
                Play_ChatSizeValue = this.defaultValue;

                if (Play_ChatSizeValue === Play_MaxChatSizeValue - 1 && adder === -1) {
                    Play_ChatPositionConvert(false);
                } else if (Play_ChatSizeValue === Play_MaxChatSizeValue) Play_ChatPositionConvert(true);

                Play_ChatSize(true);

                Play_controls[Play_controlsChatPos].defaultValue = Play_ChatPositions;
            } else {
                Play_FullScreenSize = this.defaultValue;
                Play_SetChatFullScreenKeyLeft();
            }

            this.setLabel();
        },
        setLabel: function () {
            Main_textContentWithEle(
                Play_controls[Play_controlsChatPos].doc_name,
                Play_controls[Play_controlsChatPos].values[Play_controls[Play_controlsChatPos].defaultValue]
            );

            Main_textContentWithEle(this.doc_name, this.values[this.defaultValue]);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position);
        }
    };

    Play_controls[Play_controlsChatBright] = {
        //chat_brightness
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: true,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'chat-brig',
        offsetY: -5,
        string: STR_CHAT_BRIGHTNESS,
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
        defaultValue: Main_values.ChatBackground,
        isChat: true,
        updown: function (adder) {
            if (!Play_isChatShown() || (!Play_isFullScreen && !Play_MultiEnable) || Play_Multi_MainBig) return;

            this.defaultValue += adder;
            if (this.defaultValue < 0) this.defaultValue = 0;
            else if (this.defaultValue > this.values.length - 1) this.defaultValue = this.values.length - 1;
            Main_values.ChatBackground = this.defaultValue;

            Play_ChatBackground = (this.defaultValue * 0.05).toFixed(2);
            Play_ChatBackgroundChange(false);

            this.setLabel();
            this.bottomArrows();
            Main_SaveValuesWithTimeout();
        },
        setLabel: function () {
            Main_textContentWithEle(this.doc_name, this.values[this.defaultValue]);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position);
        }
    };

    Play_controls[Play_controlsChatFont] = {
        //Chat font size
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: true,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'chat-font',
        offsetY: -6,
        string: STR_CHAT_FONT,
        values: Play_ChatFontObj,
        defaultValue: Main_values.Chat_font_size_new,
        isChat: true,
        timeoutID: null,
        updown: function (adder) {
            if (!Play_isChatShown()) return;

            this.defaultValue += adder;

            if (this.defaultValue < 0) {
                this.defaultValue = 0;
            } else if (this.defaultValue > this.values.length - 1) {
                this.defaultValue = this.values.length - 1;
            }
            Main_values.Chat_font_size_new = this.defaultValue;
            this.bottomArrows();
            this.setLabel();

            this.timeoutID = Main_setTimeout(
                function () {
                    Play_SetChatFont();
                    Main_SaveValuesWithTimeout();
                },
                150,
                this.timeoutID
            );
        },
        setLabel: function () {
            Main_textContentWithEle(this.doc_name, this.values[this.defaultValue] + '%');
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position);
        }
    };

    Play_controls[Play_controlsAudioAll] = {
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: true,
        ShowInAudioMulti: true,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'speaker',
        offsetY: -4,
        string: STR_AUDIO_ALL,
        values: null,
        defaultValue: null,
        enterKey: function () {
            if (!Play_audio_enable_Before.length) {
                Play_audio_enable_Before = Main_Slice(Play_audio_enable);
            }

            Play_audio_enable = [1, 1, 1, 1];
            OSInterface_SetAudioEnabled();
            OSInterface_ApplyAudio();
            Play_controlsAudioUpdateicons();

            Play_showWarningMiddleDialog(STR_AUDIO_ALL_ENA, 2000);

            Play_SetAudioIcon();
        }
    };

    Play_controls[Play_controlsAudio_Volume_100] = {
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: true,
        ShowInAudioPP: true,
        ShowInAudioMulti: true,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'levels',
        offsetY: -5,
        string: STR_AUDIO_ALL_100,
        values: null,
        defaultValue: null,
        enterKey: function () {
            Play_volumes = [100, 100, 100, 100];
            OSInterface_SetVolumes();
            OSInterface_ApplyAudio();
            Play_controlsAudioUpdateicons();

            Play_showWarningMiddleDialog(STR_AUDIO_ALL_100_SET, 2000);

            Play_SetAudioIcon();
        }
    };

    Play_controls[Play_controlsAudioEna0] = {
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: true,
        ShowInAudioPP: true,
        ShowInAudioMulti: true,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'volume',
        offsetY: -5,
        string: '',
        values: [STR_DISABLE, STR_ENABLED],
        defaultValue: Play_audio_enable[0],
        updown: function (adder) {
            Play_controlsAudioEnaupdown(0, adder, this);
        },
        setLabel: function () {
            var name = Play_data.data[1];

            if (PlayVod_isOn || PlayClip_isOn) name = Main_values.Main_selectedChannelDisplayname;
            else if (Play_MultiEnable) name = Play_MultiArray[0].data[1];

            Play_controlsAudioEnasetLabel(0, name, this);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position, true);
        }
    };

    Play_controls[Play_controlsAudioVol0] = {
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: true,
        ShowInAudioPP: true,
        ShowInAudioMulti: true,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'vol-level-4',
        offsetY: -5,
        string: '',
        values: new Array(101),
        defaultValue: Play_volumes[0],
        updown: function (adder) {
            Play_controlsAudioVolupdown(0, adder, this);
        },
        setLabel: function () {
            var name = Play_data.data[1];

            if (PlayVod_isOn || PlayClip_isOn) name = Main_values.Main_selectedChannelDisplayname;
            else if (Play_MultiEnable) name = Play_MultiArray[0].data[1];

            Play_controlsAudioVolupsetLabel(0, name, this);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position, true);
        }
    };

    Play_controls[Play_controlsAudioEna1] = {
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: true,
        ShowInAudioMulti: true,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'volume',
        offsetY: -5,
        string: '',
        values: [STR_DISABLE, STR_ENABLED],
        defaultValue: Play_audio_enable[1],
        updown: function (adder) {
            Play_controlsAudioEnaupdown(1, adder, this);
        },
        setLabel: function () {
            Play_controlsAudioEnasetLabel(1, PlayExtra_PicturePicture ? PlayExtra_data.data[1] : Play_MultiArray[1].data[1], this);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position, true);
        }
    };

    Play_controls[Play_controlsAudioVol1] = {
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: true,
        ShowInAudioMulti: true,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'vol-level-4',
        offsetY: -5,
        string: '',
        values: new Array(101),
        defaultValue: Play_volumes[1],
        updown: function (adder) {
            Play_controlsAudioVolupdown(1, adder, this);
        },
        setLabel: function () {
            Play_controlsAudioVolupsetLabel(1, PlayExtra_PicturePicture ? PlayExtra_data.data[1] : Play_MultiArray[1].data[1], this);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position, true);
        }
    };

    Play_controls[Play_controlsAudioEna2] = {
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: true,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'volume',
        offsetY: -5,
        string: '',
        values: [STR_DISABLE, STR_ENABLED],
        defaultValue: Play_audio_enable[2],
        updown: function (adder) {
            Play_controlsAudioEnaupdown(2, adder, this);
        },
        setLabel: function () {
            Play_controlsAudioEnasetLabel(2, Play_MultiArray[2].data[1], this);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position, true);
        }
    };

    Play_controls[Play_controlsAudioVol2] = {
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: true,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'vol-level-4',
        offsetY: -5,
        string: '',
        values: new Array(101),
        defaultValue: Play_volumes[2],
        updown: function (adder) {
            Play_controlsAudioVolupdown(2, adder, this);
        },
        setLabel: function () {
            Play_controlsAudioVolupsetLabel(2, Play_MultiArray[2].data[1], this);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position, true);
        }
    };

    Play_controls[Play_controlsAudioEna3] = {
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: true,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'volume',
        offsetY: -5,
        string: '',
        values: [STR_DISABLE, STR_ENABLED],
        defaultValue: Play_audio_enable[3],
        updown: function (adder) {
            Play_controlsAudioEnaupdown(3, adder, this);
        },
        setLabel: function () {
            Play_controlsAudioEnasetLabel(3, Play_MultiArray[3].data[1], this);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position, true);
        }
    };

    Play_controls[Play_controlsAudioVol3] = {
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: true,
        ShowInPreview: false,
        ShowInStay: false,
        icons: 'vol-level-4',
        offsetY: -5,
        string: '',
        values: new Array(101),
        defaultValue: Play_volumes[3],
        updown: function (adder) {
            Play_controlsAudioVolupdown(3, adder, this);
        },
        setLabel: function () {
            Play_controlsAudioVolupsetLabel(3, Play_MultiArray[3].data[1], this);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position, true);
        }
    };

    Play_controls[Play_controlsPreviewEnable] = {
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: true,
        ShowInStay: false,
        icons: 'preview',
        offsetY: -5,
        string: STR_PREVIEW_SHOW,
        values: [STR_NO, STR_YES],
        defaultValue: Settings_value.show_feed_player.defaultValue,
        updown: function (adder) {
            Play_PreviewUpDown('show_feed_player', this, adder);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position);
        }
    };

    Play_controls[Play_controlsPreviewSize] = {
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: true,
        ShowInStay: false,
        icons: 'pp',
        offsetY: -9,
        string: STR_PREVIEW_SIZE_CONTROLS,
        values: STR_PREVIEW_SIZE_ARRAY,
        defaultValue: Settings_value.preview_sizes.defaultValue,
        updown: function (adder) {
            Play_PreviewUpDown('preview_sizes', this, adder);
            OSInterface_SetPreviewSize(Settings_Obj_default('preview_sizes'));
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position);
        }
    };

    Play_controls[Play_controlsPreviewVolume] = {
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: true,
        ShowInStay: false,
        icons: 'volume',
        offsetY: -5,
        string: STR_PREVIEW_VOLUME,
        values: Settings_GetVolumes(),
        defaultValue: Settings_value.preview_volume_new.defaultValue,
        updown: function (adder) {
            Play_PreviewUpDown('preview_volume_new', this, adder);
            OSInterface_SetPreviewAudio(Settings_Obj_default('preview_volume_new'));
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position);
        }
    };

    Play_controls[Play_controlsPreviewMainVolume] = {
        ShowInLive: false,
        ShowInVod: false,
        ShowInClip: false,
        ShowInPP: false,
        ShowInMulti: false,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: true,
        ShowInStay: false,
        icons: 'speaker',
        offsetY: -4,
        string: STR_PREVIEW_OTHERS_VOLUME,
        values: Settings_GetVolumes(),
        defaultValue: Settings_value.preview_others_volume_new.defaultValue,
        updown: function (adder) {
            Play_PreviewUpDown('preview_others_volume_new', this, adder);
            OSInterface_SetPreviewOthersAudio(Settings_Obj_default('preview_others_volume_new'));
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position);
        }
    };

    Play_controls[Play_controlsControls] = {
        //show controls
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: true,
        icons: 'remote-control',
        offsetY: -4,
        string: STR_CONTROLS,
        values: null,
        defaultValue: null,
        enterKey: function (PlayVodClip) {
            var keys = Play_handleKeyDown;

            if (PlayVodClip === 2) {
                keys = PlayVod_handleKeyDown;
            } else if (PlayVodClip === 3) {
                keys = PlayClip_handleKeyDown;
            }

            Play_showControlsDialog(keys);
        }
    };

    Play_controls[Play_controlsContentLang] = {
        ShowInLive: true,
        ShowInVod: true,
        ShowInClip: true,
        ShowInPP: true,
        ShowInMulti: true,
        ShowInChat: false,
        ShowInAudio: false,
        ShowInAudioPP: false,
        ShowInAudioMulti: false,
        ShowInPreview: false,
        ShowInStay: true,
        icons: 'globe',
        offsetY: -4,
        string: STR_CONTENT_LANG,
        values: Settings_value.content_lang.values,
        defaultValue: Settings_Obj_default('content_lang'),
        updown: function (adder) {
            this.defaultValue += adder;

            if (this.defaultValue < 0) {
                this.defaultValue = 0;
            } else if (this.defaultValue > this.values.length - 1) {
                this.defaultValue = this.values.length - 1;
            }

            Screens_SetLangValue(this.defaultValue);
        },
        bottomArrows: function () {
            Play_BottomArrows(this.position, true);

            Main_innerHTMLWithEle(this.doc_name, Main_ReplaceLargeFont(this.values[this.defaultValue]));
        }
    };
}

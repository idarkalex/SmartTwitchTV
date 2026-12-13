/*
 * SmartTwitchTV - Player chat layout: side-by-side, fullscreen and font size
 * Split from PlayEtc.js (behaviour unchanged, functions stay global).
 */

function Play_SetChatSideBySide() {
    var sizes = PlayExtra_PicturePicture ? Play_ChatFullScreenSizes[1][3] : Play_ChatFullScreenSizes[Play_FullScreenPosition][Play_FullScreenSize];
    var dialogTop = Play_ChatSizeVal[3].dialogTop;

    Play_chat_container.style.cssText = 'width:' + sizes.width + ';left:' + sizes.left + ';height:99.6%;top:0.2%';
    Play_chat_dialog.style.marginTop = dialogTop + '%';

    if (!PlayExtra_PicturePicture) {
        if (Main_IsOn_OSInterface) OSInterface_mupdatesize(Play_isFullScreen);

        Play_controls[Play_controlsChatPos].values = STR_CHAT_SIDE_ARRAY;
        Play_controls[Play_controlsChatSize].values = ['10%', '15%', '20%', '25%', '30%', '35%', '40%'];
        Play_controls[Play_controlsChatPos].defaultValue = Play_FullScreenPosition;
        Play_controls[Play_controlsChatSize].defaultValue = Play_FullScreenSize;

        Play_controls[Play_controlsChatPos].setLabel();
        Play_controls[Play_controlsChatPos].bottomArrows();
        Play_controls[Play_controlsChatSize].setLabel();
        Play_BottomArrows(Play_controlsChatSize);
    }

    Play_ChatEnable = true;
    Play_chat_container.classList.remove('hide');

    if (!Main_IsOn_OSInterface) {
        BrowserTestSetVideoSize();
    }

    if (Settings_value.show_chatters.defaultValue) {
        ChatLive_loadChattersCheckTypeRun(0, 0);
    }
}

function Play_StoreChatFullScreen() {
    Play_ChatFullScreenObj.controlsPos = Play_controls[Play_controlsChatSize].values;
    Play_ChatFullScreenObj.controlsPosDefault = Play_controls[Play_controlsChatSize].defaultValue;
    Play_ChatFullScreenObj.controlsSizeDefault = Play_controls[Play_controlsChatPos].defaultValue;

    Play_ChatFullScreenObj.WasEnable = Play_ChatEnable;

    var pos = PlayUtils.storeChatPos(Play_chat_container, Play_chat_dialog);
    Play_ChatFullScreenObj.height = pos.height;
    Play_ChatFullScreenObj.marginTop = pos.marginTop;
    Play_ChatFullScreenObj.top = pos.top;
    Play_ChatFullScreenObj.left = pos.left;

    Play_ResetQualityControls();
}

function Play_ResStoreChatFullScreen() {
    if (Play_ChatFullScreenObj.controlsPos.length) {
        Play_controls[Play_controlsChatSize].values = Play_ChatFullScreenObj.controlsPos;
        Play_controls[Play_controlsChatSize].defaultValue = Play_ChatFullScreenObj.controlsPosDefault;
        Play_SetChatPosString();
        Play_controls[Play_controlsChatPos].defaultValue = Play_ChatFullScreenObj.controlsSizeDefault;
        Play_controls[Play_controlsChatPos].setLabel();
        Play_controls[Play_controlsChatPos].bottomArrows();
        Play_controls[Play_controlsChatSize].setLabel();
        Play_BottomArrows(Play_controlsChatSize);

        Play_ChatEnable = Play_ChatFullScreenObj.WasEnable;
        PlayUtils.restoreChatPos(
            Play_chat_container,
            Play_chat_dialog,
            {height: Play_ChatFullScreenObj.height, marginTop: Play_ChatFullScreenObj.marginTop, top: Play_ChatFullScreenObj.top, left: Play_ChatFullScreenObj.left},
            Play_ChatEnable
        );

        Play_ResetQualityControls();
    }
    BrowserTestSetVideoSize();
}

function Play_ChatFullScreenKeyLeft() {
    Play_FullScreenSize++;
    if (Play_FullScreenSize > 6) Play_FullScreenSize = 0;

    Play_SetChatFullScreenKeyLeft();
}

function Play_SetChatFullScreenKeyLeft() {
    OSInterface_SetFullScreenSize(Play_FullScreenSize);

    Play_SetChatSideBySide();

    Main_setItem('Play_FullScreenSize', Play_FullScreenSize);
}

function Play_ChatFullScreenKeyRight() {
    Play_FullScreenPosition = Play_FullScreenPosition ^ 1;

    Play_SetChatFullScreenKeyRight();
}

function Play_SetChatFullScreenKeyRight() {
    OSInterface_SetFullScreenPosition(Play_FullScreenPosition);
    Play_SetChatSideBySide();

    Main_setItem('Play_FullScreenPosition', Play_FullScreenPosition);
}

function Play_SetChatFont() {
    var fontsize = Play_ChatFontObj[Main_values.Chat_font_size_new] * 0.76 + '%';

    Main_SetStyleById('chat_inner_container1', 'fontSize', fontsize);
    Main_SetStyleById('chat_inner_container0', 'fontSize', fontsize);
}

function Play_KeyChatSizeChage() {
    Play_ChatSizeValue++;
    if (Play_ChatSizeValue > Play_MaxChatSizeValue) {
        Play_ChatSizeValue = 0;
        Play_ChatPositionConvert(false);
    } else if (Play_ChatSizeValue === Play_MaxChatSizeValue) Play_ChatPositionConvert(true);
    Play_ChatSize(true);
    Play_controls[Play_controlsChatSize].defaultValue = Play_ChatSizeValue;
    Play_controls[Play_controlsChatSize].bottomArrows();
    Play_controls[Play_controlsChatSize].setLabel();
}

function Play_KeyChatPosChage() {
    Play_ChatPositions++;
    Play_ChatPosition();
    Play_controls[Play_controlsChatPos].defaultValue = Play_ChatPositions;
    Play_controls[Play_controlsChatPos].setLabel();
}

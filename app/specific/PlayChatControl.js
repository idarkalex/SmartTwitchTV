/*
 * SmartTwitchTV - Player chat visibility, position, size and background
 * Split from Play.js (behaviour unchanged, functions stay global).
 */

function Play_showChat() {
    Play_ChatPosition();
    Play_ChatBackgroundChange(false);
    Play_chat_container.classList.remove('hide');

    Play_controls[Play_controlsChat].setLabel();

    if (Settings_value.show_chatters.defaultValue) {
        ChatLive_loadChattersCheckTypeRun(0, 0);
    }
}

function Play_hideChat() {
    Play_chat_container.classList.add('hide');
    Play_controls[Play_controlsChat].setLabel();

    //remove animation if chat not showing to prevent animations when it shows
    if (Settings_Obj_default('chat_line_animation')) {
        var linesToRemoveAnimation = Chat_div[0].getElementsByClassName('chat_line_animation'),
            i = 0,
            len = linesToRemoveAnimation.length;

        for (i; i < len; i++) {
            linesToRemoveAnimation[0].classList.remove('chat_line_animation');
        }
    }
}

function Play_isChatShown() {
    return Play_chat_container && !Main_A_includes_B(Play_chat_container.className, 'hide');
}

function Play_ChatSize(showDialog) {
    if (Play_ChatSizeValue > Play_MaxChatSizeValue) Play_ChatSizeValue = Play_MaxChatSizeValue;
    Play_chat_container.style.height = Play_ChatSizeVal[Play_ChatSizeValue].containerHeight + '%';
    Play_chat_dialog.style.marginTop = Play_ChatSizeVal[Play_ChatSizeValue].dialogTop + '%';
    Play_ChatPosition();

    if (showDialog) Play_showChatBackgroundDialog(STR_SIZE + Play_ChatSizeVal[Play_ChatSizeValue].percentage);

    Main_setItem('ChatSizeValue', Play_ChatSizeValue);

    Play_SetChatPosString();
}

function Play_SetChatPosString() {
    if (Play_ChatSizeValue === Play_MaxChatSizeValue) {
        Play_controls[Play_controlsChatPos].values = STR_CHAT_100_ARRAY;
    } else {
        Play_controls[Play_controlsChatPos].values = STR_CHAT_BASE_ARRAY;
    }
    Play_controls[Play_controlsChatPos].setLabel();
    Play_controls[Play_controlsChatPos].bottomArrows();
}

function Play_ChatBackgroundChange(showDialog) {
    Play_chat_container.style.backgroundColor = 'rgba(0, 0, 0, ' + Play_ChatBackground + ')';
    if (showDialog) Play_showChatBackgroundDialog(STR_BRIGHTNESS + (Play_ChatBackground * 100).toFixed(0) + '%');

    Chat_SetHighlights();
}

function Play_ChatPositionConvert(up) {
    if (up) {
        Play_ChatPositionConvertBefore = Play_ChatPositions;
        Play_ChatPositions = Play_ChatPositionsBefore[Play_ChatPositions];
    } else Play_ChatPositions = Play_ChatPositionsAfter[Play_ChatPositions][Play_ChatPositionConvertBefore];
}

function Play_ChatPosition() {
    var bool = Play_ChatSizeValue === Play_MaxChatSizeValue;

    if (Play_ChatPositions < 0) Play_ChatPositions = bool ? 2 : 7;
    else if (Play_ChatPositions > (bool ? 2 : 7)) Play_ChatPositions = 0;

    Play_chat_container.style.top =
        (bool ? 0.2 : Play_ChatPositionVal[Play_ChatPositions].top + Play_ChatPositionVal[Play_ChatPositions].sizeOffset[Play_ChatSizeValue]) + '%';

    Play_chat_container.style.left = Play_ChatPositionVal[Play_ChatPositions + (bool ? 2 : 0)].left + '%';

    Main_setItem('ChatPositionsValue', Play_ChatPositions);
}

function Play_showChatBackgroundDialog(DialogText) {
    Main_textContent('play_chat_dialog_text', DialogText);
    Main_ShowElement('play_chat_dialog');
    Play_ChatBackgroundID = Main_setTimeout(Play_hideChatBackgroundDialog, 1000, Play_ChatBackgroundID);
}

function Play_hideChatBackgroundDialog() {
    Main_HideElement('play_chat_dialog');
}

function Play_StoreChatPos() {
    Play_StoreChatPosValue = PlayUtils.storeChatPos(Play_chat_container, Play_chat_dialog);
}

function Play_ResStoreChatPos() {
    PlayUtils.restoreChatPos(Play_chat_container, Play_chat_dialog, Play_StoreChatPosValue, Play_ChatEnable);
}

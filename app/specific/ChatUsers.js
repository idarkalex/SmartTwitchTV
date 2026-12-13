/*
 * SmartTwitchTV - Chat badges and chatters list
 * Split from ChatLive.js (behaviour unchanged, functions stay global).
 */

function ChatLive_loadBadgesChannel(chat_number, id, input_channelId) {
    if (id !== Chat_Id[chat_number]) return;

    var channelId = input_channelId ? input_channelId : ChatLive_selectedChannel_id[chat_number];

    if (!extraEmotesDone.BadgesChannel[channelId]) {
        var theUrl = Main_helix_api + 'chat/badges?broadcaster_id=' + channelId;

        BaseXmlHttpGetFull(theUrl, true, id, chat_number + '', channelId + '', null, null, null, ChatLive_loadBadgesChannelSuccess, noop_fun);
    } else {
        Chat_tagCSS(extraEmotesDone.BadgesChannel[channelId], Chat_div[chat_number]);
        ChatLive_sharedChannelBadgeLoaded[chat_number][channelId] = true;
    }
}

function ChatLive_loadBadgesChannelSuccess(obj, id, chat_number, channelId) {
    if (id !== Chat_Id[chat_number]) return;

    extraEmotesDone.BadgesChannel[channelId] = Chat_loadBadgesTransform(obj, channelId, true, chat_number);
    ChatLive_sharedChannelBadgeLoaded[chat_number][channelId] = true;

    Chat_tagCSS(extraEmotesDone.BadgesChannel[channelId], Chat_div[chat_number]);
}

function ChatLive_resetChatters(chat_number) {
    Main_textContent('chat_loggedin' + chat_number, '');
    Main_AddClass('chat_loggedin' + chat_number, 'hide');
    Main_SetStyleById('chat_box_holder' + chat_number, 'height', '');
    Main_SetStyleById('chat_container_name' + chat_number, 'top', '');
}

function ChatLive_loadChatters(chat_number, id) {
    if (Settings_value.show_chatters.defaultValue) {
        Main_innerHTML(
            'chat_loggedin' + chat_number,
            '...' +
                (Settings_value.show_chatters.defaultValue === 1 ? (ChatLive_isShared[chat_number] ? STR_IN_SHARED_CHAT : STR_IN_CHAT) : STR_VIEWERS)
        );
        Main_RemoveClass('chat_loggedin' + chat_number, 'hide');

        Main_SetStyleById('chat_box_holder' + chat_number, 'height', 'calc(100% - 2.9vh)');

        if (!chat_number) {
            Main_SetStyleById('chat_container_name' + chat_number, 'top', '3vh');
        }

        ChatLive_loadChattersCheckType(chat_number, id);
    }
}

function ChatLive_loadChattersCheckType(chat_number, id) {
    if (Settings_value.show_chatters.defaultValue === 1) ChatLive_loadChattersLoad(chat_number, id);
    else ChatLive_loadChattersViewers(chat_number, id);

    ChatLive_loadChattersId[chat_number] = Main_setInterval(
        function () {
            ChatLive_loadChattersCheckTypeRun(chat_number, id);
        },
        5 * 60 * 1000, //5 min
        ChatLive_loadChattersId[chat_number]
    );
}

function ChatLive_loadChattersCheckTypeRun(chat_number, id) {
    if (Settings_value.show_chatters.defaultValue === 1) {
        ChatLive_loadChattersLoad(chat_number, id);
    } else {
        ChatLive_loadChattersViewers(chat_number, id);
    }
}

function ChatLive_loadChattersViewers(chat_number, id) {
    var theUrl = Main_helix_api + 'streams/?user_id=' + ChatLive_selectedChannel_id[chat_number];

    BaseXmlHttpGet(theUrl, ChatLive_loadChattersViewersSuccess, noop_fun, chat_number, id, true);
}

function ChatLive_loadChattersViewersSuccess(responseText, chat_number, id) {
    try {
        if (id === Chat_Id[chat_number]) {
            var resultObj = JSON.parse(responseText);

            if (resultObj.data && resultObj.data.length) {
                var viewers = resultObj.data[0].viewer_count;

                Main_innerHTML('chat_loggedin' + chat_number, Main_formatNumber(viewers) + STR_SPACE_HTML + Main_GetViewerStrings(viewers));
            }
        }
    } catch (e) {
        Main_Log('ChatLive_loadChattersSuccess ' + e);
    }
}

function ChatLive_loadChattersLoad(chat_number, id) {
    FullxmlHttpGet(
        PlayClip_BaseUrl,
        Play_base_backup_headers_Array,
        ChatLive_loadChattersSuccess,
        noop_fun,
        chat_number,
        id,
        'POST', //Method, null for get
        ChatLive_chat_count_post.replace('%x', ChatLive_selectedChannel_id[chat_number])
    );
}

function ChatLive_loadChattersSuccess(responseObj, chat_number, id) {
    if (responseObj.status === 200) {
        try {
            if (id === Chat_Id[chat_number]) {
                var resultObj = JSON.parse(responseObj.responseText);
                var counter = resultObj.data.channels[0].chatters.count;

                Main_innerHTML(
                    'chat_loggedin' + chat_number,
                    Main_formatNumber(counter) + (ChatLive_isShared[chat_number] ? STR_IN_SHARED_CHAT : STR_IN_CHAT)
                );
            }
        } catch (e) {
            Main_Log('ChatLive_loadChattersSuccess ' + e);
        }
    }
}

function ChatLive_GetBadges(tags, chat_number) {
    var ret = '',
        isShared = ChatLive_isShared[chat_number] && tags['source-room-id'],
        channelId = isShared ? tags['source-room-id'] : ChatLive_selectedChannel_id[chat_number],
        badgeTag = isShared && tags['source-badges'] ? 'source-badges' : 'badges'; //shared support

    if (ChatLive_Show_Shared_Badge && ChatLive_isShared[chat_number] && ChatLive_sharedProfileImg[channelId]) {
        //TODO add a disable settings option shared chat badge
        ret += '<span class="tag" style="background-image: url(' + ChatLive_sharedProfileImg[channelId] + ');"></span>';
    }

    if (tags.hasOwnProperty(badgeTag)) {
        if (typeof tags[badgeTag] === 'string') {
            var badges = tags[badgeTag].split(','),
                badge;

            for (var i = 0, len = badges.length; i < len; i++) {
                badge = badges[i].split('/');

                if (!badge[0] || !badge[1] || !ChatLive_ShouldShowBadge(badge[0])) {
                    continue;
                }

                ret += '<span class="a' + badge[0] + channelId + '-' + badge[1] + ' tag"></span>';
            }
            return ret;
        }
    }

    return ret;
}

function ChatLive_ShouldShowBadge(badge_name) {
    if (badge_name === 'moderator' && ChatLive_ShowBadgesMod) return true;
    if (badge_name === 'vip' && ChatLive_ShowBadgesVIP) return true;

    return ChatLive_ShowBadges;
}

function ChatLive_CleanUser(chat_number, message) {
    if (message.tags && message.tags.hasOwnProperty('target-user-id')) {
        var duration = message.tags['ban-duration'] || 0,
            msg = STR_CHAT_MESSAGE_DELETED_ALL,
            classId = message.tags['target-user-id'],
            array = Chat_div[chat_number].getElementsByClassName(classId); //The user id is added as a class

        if (duration) {
            msg += STR_CHAT_MESSAGE_DELETED_TIMEOUT + duration + (duration > 1 ? STR_SECONDS : STR_SECOND);
        }

        try {
            //Array.prototype maybe not supported by all browsers
            Array.prototype.forEach.call(array, function (el) {
                if (el) {
                    if (ChatLive_ClearChat) el.innerHTML = msg;
                    else el.innerHTML += STR_BR + STR_BR + msg;

                    Main_AddClassWithEle(el.parentElement, 'chat_purged');
                    //Prevent duplicate removal
                    Main_RemoveClassWithEle(el, classId);
                }
            });
        } catch (e) {
            Main_Log('ChatLive_Clean Array.prototype message ' + JSON.stringify(message) + ' e ' + e);
        }
    }
}

function ChatLive_CleanMessage(message) {
    if (message.tags && message.tags.hasOwnProperty('target-msg-id')) {
        //Elem may not be there anymore
        var el = Main_getElementById(message.tags['target-msg-id']);

        if (el) {
            if (ChatLive_ClearChat) el.innerHTML = STR_CHAT_MESSAGE_DELETED;
            else el.innerHTML += STR_BR + STR_BR + STR_CHAT_MESSAGE_DELETED;

            Main_AddClassWithEle(el.parentElement, 'chat_purged');
            //Prevent duplicate removal
            el.id = '_';
        }
    }
}

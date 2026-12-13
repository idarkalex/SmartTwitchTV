/*
 * SmartTwitchTV - Chat emote providers (Twitch, BTTV, FFZ, 7TV, cheers)
 * Split from ChatLive.js (behaviour unchanged, functions stay global).
 */

function ChatLive_loadChannelEmotes(chat_number, id) {
    if (!extraEmotesDone.ChannelEmotes[ChatLive_selectedChannel_id[chat_number]]) {
        extraEmotesDone.ChannelEmotes[ChatLive_selectedChannel_id[chat_number]] = {};

        var theUrl = Main_helix_api + 'chat/emotes?broadcaster_id=' + ChatLive_selectedChannel_id[chat_number];

        BaseXmlHttpGet(theUrl, ChatLive_loadChannelEmotesSuccess, noop_fun, chat_number, id, true);
    } else {
        ChatLive_SetTwitchEmotesSuccess(extraEmotesDone.ChannelEmotes[ChatLive_selectedChannel_id[chat_number]]);
    }
}

function ChatLive_loadChannelEmotesSuccess(responseText, chat_number, chat_id) {
    ChatLive_loadTwitchEmotesSuccess(responseText, chat_number, chat_id, extraEmotesDone.ChannelEmotes[ChatLive_selectedChannel_id[chat_number]]);
}

function ChatLive_loadGlobalEmotes(chat_number, id) {
    if (!extraEmotesDone.GlobalTwitch) {
        extraEmotesDone.GlobalTwitch = {};
        var theUrl = Main_helix_api + 'chat/emotes/global';

        BaseXmlHttpGet(theUrl, ChatLive_loadGlobalEmotesSucess, noop_fun, chat_number, id, true);
    } else {
        ChatLive_SetTwitchEmotesSuccess(extraEmotesDone.GlobalTwitch);
    }
}

function ChatLive_loadGlobalEmotesSucess(responseText, chat_number, chat_id) {
    ChatLive_loadTwitchEmotesSuccess(responseText, chat_number, chat_id, extraEmotesDone.GlobalTwitch);
}

function ChatLive_SetTwitchEmotesSuccess(obj) {
    if (!userEmote.hasOwnProperty(AddUser_UsernameArray[0].id)) {
        userEmote[AddUser_UsernameArray[0].id] = {};
    }

    for (var emote in obj) {
        userEmote[AddUser_UsernameArray[0].id][emote] = {
            code: emote,
            id: obj[emote].id,
            '4x': obj[emote]['4x'],
            srcset: obj[emote].srcset
        };
    }
}

function ChatLive_loadTwitchEmotesSuccess(responseText, chat_number, chat_id, extraEmotesDone_obj) {
    if (chat_id !== Chat_Id[chat_number]) return;

    var response = JSON.parse(responseText);

    if (response && response.data.length) {
        var data = response.data;

        if (!userEmote.hasOwnProperty(AddUser_UsernameArray[0].id)) {
            userEmote[AddUser_UsernameArray[0].id] = {};
        }

        var url, srcset, replaceDark, id;

        data.forEach(function (emoticon) {
            if (!emoticon.name || !emoticon.id || typeof emoticon.name !== 'string') return;

            emoticon.code = emoteReplace[emoticon.name] || emoticon.name;

            if (userEmote[AddUser_UsernameArray[0].id].hasOwnProperty(emoticon.code)) return;

            replaceDark = emoticon.theme_mode.includes('dark');
            srcset = ChatLive_Twitch_srcset(emoticon.images, replaceDark);

            url = emoteURLFromObj(emoticon.images, replaceDark);
            id = emoticon.code + emoticon.id; //combine code and id to make t uniq

            extraEmotes[chat_number][emoticon.code] = {
                code: emoticon.code,
                id: id,
                chat_div: emoteTemplate(url, srcset),
                '4x': url,
                srcset: srcset
            };

            extraEmotesDone_obj[emoticon.code] = {
                code: emoticon.code,
                id: id,
                '4x': url,
                srcset: srcset
            };

            userEmote[AddUser_UsernameArray[0].id][emoticon.code] = {
                code: emoticon.code,
                id: id,
                '4x': url,
                srcset: srcset
            };
        });
    }
}

function ChatLive_Twitch_srcset(obj, replaceDark) {
    if (!obj) {
        return '';
    }

    var srcset = '',
        value;

    for (var property in obj) {
        value = replaceDark ? obj[property].replace('light', 'dark') : obj[property];

        srcset += value + ' ' + property.split('_')[1] + ',';
    }

    return srcset.length ? srcset.slice(0, -1) : srcset;
}

function ChatLive_loadEmotesChannelBTTV(chat_number, id) {
    if (id !== Chat_Id[chat_number]) return;

    if (!extraEmotesDone.bttv[ChatLive_selectedChannel_id[chat_number]]) {
        BaseXmlHttpGet(
            'https://api.betterttv.net/3/cached/users/twitch/' + ChatLive_selectedChannel_id[chat_number],
            ChatLive_loadEmotesChannelBTTVSuccess,
            noop_fun,
            chat_number,
            id
        );
    } else {
        ChatLive_updateExtraEmotes(extraEmotesDone.bttv[ChatLive_selectedChannel_id[chat_number]], chat_number);
    }
}

function ChatLive_loadEmotesChannelBTTVSuccess(data, chat_number, id) {
    if (id !== Chat_Id[chat_number]) return;

    ChatLive_loadEmotesbttv(JSON.parse(data), chat_number, false);
}

function ChatLive_loadEmotesbttv(data, chat_number) {
    extraEmotesDone.bttv[ChatLive_selectedChannel_id[chat_number]] = {};

    try {
        ChatLive_loadEmotesbttvChannel(data.channelEmotes, chat_number);
        ChatLive_loadEmotesbttvChannel(data.sharedEmotes, chat_number);

        var len = data.bots.length,
            i = 0;

        for (i; i < len; i++) {
            KnowBots[data.bots[i]] = 1;
        }
    } catch (e) {
        Main_Log('ChatLive_loadEmotesbttv ' + e);
    }
}

function ChatLive_loadEmotesbttvChannel(data, chat_number) {
    var url, srcset, chat_div, id;

    try {
        data.forEach(function (emote) {
            srcset = ChatLive_bttv_srcset(emote.id);
            url = ChatLive_Base_BTTV_url + emote.id + '/3x';
            chat_div = emoteTemplate(url, srcset);
            id = emote.code + emote.id;

            extraEmotes[chat_number][emote.code] = {
                code: emote.code,
                id: id,
                chat_div: chat_div,
                '4x': url,
                srcset: srcset
            };

            extraEmotesDone.bttv[ChatLive_selectedChannel_id[chat_number]][emote.code] = {
                code: emote.code,
                id: id,
                chat_div: chat_div,
                '4x': url,
                srcset: srcset
            };
        });
    } catch (e) {
        Main_Log('ChatLive_loadEmotesbttvChannel ' + e);
    }
}

function ChatLive_bttv_srcset(id) {
    var array = ['1x', '2x', '3x'],
        i = 0,
        len = array.length,
        srcset = '';

    for (i; i < len; i++) {
        srcset += ChatLive_Base_BTTV_url + id + '/' + array[i] + ' ' + array[i] + ',';
    }

    return srcset.length ? srcset.slice(0, -1) : srcset;
}

function ChatLive_loadCheersChannel(chat_number, id) {
    if (id !== Chat_Id[chat_number]) return;

    if (!extraEmotesDone.cheers[ChatLive_selectedChannel_id[chat_number]]) {
        var theUrl = Main_helix_api + 'bits/cheermotes?broadcaster_id=' + ChatLive_selectedChannel_id[chat_number];

        BaseXmlHttpGet(theUrl, ChatLive_loadCheersChannelSuccess, noop_fun, chat_number, id, true);
    }
}

function ChatLive_loadCheersChannelSuccess(responseText, chat_number, id) {
    if (id !== Chat_Id[chat_number]) return;
    cheers[ChatLive_selectedChannel_id[chat_number]] = {};
    var data = JSON.parse(responseText);

    try {
        data.data.forEach(function (action) {
            cheers[ChatLive_selectedChannel_id[chat_number]][action.prefix] = {};

            action.tiers.forEach(function (tier) {
                cheers[ChatLive_selectedChannel_id[chat_number]][action.prefix][tier.min_bits] = emoteTemplate(
                    tier.images.dark.animated['4'],
                    ChatLive_ffz_srcset(tier.images.dark.animated)
                );
            });
        });

        extraEmotesDone.cheers[ChatLive_selectedChannel_id[chat_number]] = 1;
    } catch (e) {
        Main_Log('ChatLive_loadCheersChannelSuccess ' + e);
    }
}

function ChatLive_updateExtraEmotes(obj, chat_number) {
    //We need to update the main obj as some channel have the same code for different emotes image
    for (var property in obj) {
        extraEmotes[chat_number][property] = {
            code: obj[property].code,
            id: obj[property].id,
            chat_div: obj[property].chat_div,
            chat_div_zero: obj[property].chat_div_zero,
            '4x': obj[property]['4x'],
            srcset: obj[property].srcset
        };
    }
}

function ChatLive_loadEmotesChannelFFZ(chat_number, id) {
    if (id !== Chat_Id[chat_number]) return;

    if (!extraEmotesDone.ffz[ChatLive_selectedChannel_id[chat_number]]) {
        BaseXmlHttpGet(
            'https://api.frankerfacez.com/v1/room/id/' + ChatLive_selectedChannel_id[chat_number],
            ChatLive_loadEmotesChannelFFZSuccess,
            noop_fun,
            chat_number,
            id
        );
    } else {
        ChatLive_updateExtraEmotes(extraEmotesDone.ffz[ChatLive_selectedChannel_id[chat_number]], chat_number);
    }
}

function ChatLive_loadEmotesChannelFFZSuccess(data, chat_number, id) {
    if (id !== Chat_Id[chat_number]) return;

    ChatLive_loadEmotesffz(JSON.parse(data), chat_number, false);
}

function ChatLive_loadEmotesffz(data, chat_number, isGlobal) {
    if (isGlobal) extraEmotesDone.ffzGlobal = {};
    else extraEmotesDone.ffz[ChatLive_selectedChannel_id[chat_number]] = {};

    var url, srcset, chat_div, id;

    try {
        Object.keys(data.sets).forEach(function (set) {
            set = data.sets[set];
            if (set.emoticons || Array.isArray(set.emoticons)) {
                set.emoticons.forEach(function (emoticon) {
                    if (!emoticon.name || !emoticon.id) return;
                    if (typeof emoticon.name !== 'string' || typeof emoticon.id !== 'number') return;

                    if (!emoticon.urls || typeof emoticon.urls !== 'object') return;

                    if (typeof emoticon.urls[1] !== 'string') return;
                    if (emoticon.urls[2] && typeof emoticon.urls[2] !== 'string') return;

                    srcset = ChatLive_ffz_srcset(emoticon.urls);
                    url = emoticon.urls[4] || emoticon.urls[2] || emoticon.urls[1];
                    chat_div = emoteTemplate(url, srcset);
                    id = emoticon.name + emoticon.id;

                    extraEmotes[chat_number][emoticon.name] = {
                        code: emoticon.name,
                        id: id,
                        chat_div: chat_div,
                        '4x': url,
                        srcset: srcset
                    };

                    //Don't copy to prevent shallow clone
                    if (isGlobal) {
                        extraEmotesDone.ffzGlobal[emoticon.name] = {
                            code: emoticon.name,
                            id: id,
                            chat_div: chat_div,
                            '4x': url,
                            srcset: srcset
                        };
                    } else {
                        extraEmotesDone.ffz[ChatLive_selectedChannel_id[chat_number]][emoticon.name] = {
                            code: emoticon.name,
                            id: id,
                            chat_div: chat_div,
                            '4x': url,
                            srcset: srcset
                        };
                    }
                });
            }
        });
    } catch (e) {
        Main_Log('ChatLive_loadEmotesffz ' + e);
    }
}

function ChatLive_ffz_srcset(obj) {
    if (!obj) {
        return '';
    }

    var srcset = '';

    for (var property in obj) {
        srcset += obj[property] + ' ' + property + 'x,';
    }

    return srcset.length ? srcset.slice(0, -1) : srcset;
}

function ChatLive_loadEmotesChannelSeven_tv(chat_number, id) {
    if (id !== Chat_Id[chat_number]) return;

    if (!extraEmotesDone.seven_tv[ChatLive_selectedChannel_id[chat_number]]) {
        BaseXmlHttpGet(
            'https://7tv.io/v3/users/twitch/' + ChatLive_selectedChannel_id[chat_number],
            ChatLive_loadEmotesChannelSeven_tvSuccess,
            noop_fun,
            chat_number,
            id
        );
    } else {
        ChatLive_updateExtraEmotes(extraEmotesDone.seven_tv[ChatLive_selectedChannel_id[chat_number]], chat_number);
    }
}

function ChatLive_loadEmotesChannelSeven_tvSuccess(data, chat_number, id) {
    if (id !== Chat_Id[chat_number]) return;

    ChatLive_loadEmotesseven_tv(JSON.parse(data), chat_number, false);
}

function ChatLive_loadEmotesseven_tv(data, chat_number, isGlobal) {
    var emotes = [];

    if (isGlobal) {
        if (data && data.emotes) {
            emotes = data.emotes || [];
        }

        extraEmotesDone.seven_tvGlobal = {};
    } else {
        if (data && data.emote_set && data.emote_set.emotes) {
            emotes = data.emote_set.emotes || [];
        }

        extraEmotesDone.seven_tv[ChatLive_selectedChannel_id[chat_number]] = {};
    }

    var url, srcset, chat_div, chat_div_zero, id, emoteUrls, baseEmoteUrl, emote;

    try {
        emotes.forEach(function (seven_tv_emote) {
            emote = seven_tv_emote.data;
            if (!emote || !emote.name || !emote.host || !emote.host.url || !emote.host.files) {
                return;
            }

            // the name on the outer emote object is the actual name to use
            emote.name = seven_tv_emote.name;

            // files can contain multiple emote formats
            emoteUrls = ChatLive_seven_tv_filterEmoteFiles(emote.host.files);

            if (!emoteUrls.length) {
                return;
            }

            // emote url is made up of host.url and the image file names (1x.webp, 2x.webp, etc)
            baseEmoteUrl = emote.host.url;
            url = ChatLive_seven_tv_getEmoteUrl(baseEmoteUrl, emoteUrls[emoteUrls.length - 1]);

            srcset = ChatLive_seven_tv_srcset(baseEmoteUrl, emoteUrls);
            chat_div = emoteTemplate(url, srcset);
            id = emote.name + emote.id;
            chat_div_zero = emote.flags === 256 ? chat_div.replace('emoticon', 'emoticon zero-width-emote') : null;

            extraEmotes[chat_number][emote.name] = {
                code: emote.name,
                id: id,
                chat_div: chat_div,
                chat_div_zero: chat_div_zero,

                '4x': url,
                srcset: srcset
            };

            //Don't copy to prevent shallow clone
            if (isGlobal) {
                extraEmotesDone.seven_tvGlobal[emote.name] = {
                    code: emote.name,
                    id: id,
                    chat_div: chat_div,
                    chat_div_zero: chat_div_zero,

                    '4x': url,
                    srcset: srcset
                };
            } else {
                extraEmotesDone.seven_tv[ChatLive_selectedChannel_id[chat_number]][emote.name] = {
                    code: emote.name,
                    id: id,
                    chat_div: chat_div,
                    chat_div_zero: chat_div_zero,

                    '4x': url,
                    srcset: srcset
                };
            }
        });
    } catch (e) {
        Main_Log('ChatLive_loadEmotesseven_tvChannel ' + e);
    }
}

function ChatLive_seven_tv_getEmoteUrl(emoteBaseUrl, emote) {
    return (Main_startsWith(emoteBaseUrl, '//') ? 'https:' : '') + emoteBaseUrl + '/' + emote.name;
}

function ChatLive_seven_tv_filterEmoteFiles(emoteFiles) {
    var files = [];

    files = emoteFiles.filter(function (file) {
        return file.format === 'WEBP';
    });

    return files;
}

function ChatLive_seven_tv_srcset(emoteUrl, array) {
    var i = 0,
        len = array.length,
        srcset = '',
        emote,
        emoteSize;

    for (i; i < len; i++) {
        emote = array[i];
        emoteSize = emote.name.split('.')[0]; // name is 1x.webp
        srcset += ChatLive_seven_tv_getEmoteUrl(emoteUrl, emote) + ' ' + emoteSize + ',';
    }

    return srcset.length ? srcset.slice(0, -1) : srcset;
}

function ChatLive_checkEmotes(tags) {
    var emotes = null;

    if (tags.hasOwnProperty('emotes')) {
        if (typeof tags.emotes === 'string') {
            tags.emotes = tags.emotes.split('/');

            var emote, replacements, replacement, j, len_j;
            emotes = {};

            var i = 0,
                len = tags.emotes.length;

            for (i; i < len; i++) {
                emote = tags.emotes[i].split(':');

                if (!emotes[emote[0]]) emotes[emote[0]] = [];

                replacements = emote[1].split(',');

                for (j = 0, len_j = replacements.length; j < len_j; j++) {
                    replacement = replacements[j].split('-');

                    emotes[emote[0]].push([parseInt(replacement[0]), parseInt(replacement[1])]);
                }
            }
        }
    }

    return emotes;
}

function ChatLive_extraMessageTokenize(tokenizedMessage, chat_number, tags) {
    var wasArray = false,
        i = 0,
        len = tokenizedMessage.length;

    for (i; i < len; i++) {
        if (!tokenizedMessage[i]) {
            continue;
        }

        if (typeof tokenizedMessage[i] === 'string') {
            if (i && wasArray) {
                tokenizedMessage[i - 1] = extraMessageTokenize(tokenizedMessage[i], chat_number, tags, tokenizedMessage[i - 1]);
                tokenizedMessage[i] = '';
            } else {
                tokenizedMessage[i] = extraMessageTokenize(tokenizedMessage[i], chat_number, tags);
            }

            wasArray = false;
        } else {
            tokenizedMessage[i] = tokenizedMessage[i][0];
            wasArray = true;
        }
    }

    return tokenizedMessage.join(' '); // twemoji.parse(tokenizedMessage.join(' '), true, true);
}

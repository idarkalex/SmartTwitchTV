/*
 * SmartTwitchTV - Follow/unfollow requests and AGame header options
 * Split from Screens.js (behaviour unchanged, functions stay global).
 */

function AGame_headerOptions(key) {
    if (!ScreenObj[key]) return;
    if (!ScreenObj[key].posX) {
        Main_values.Main_Go = Main_AGameVod;
        Main_values.Main_OldGameSelected = Main_values.Main_gameSelected_id;

        AGame_headerOptionsExit(key);
        Main_SwitchScreen();
    } else if (ScreenObj[key].posX === 1) {
        Main_values.Main_Go = Main_AGameClip;
        Main_values.Main_OldGameSelected = Main_values.Main_gameSelected_id;
        AGame_headerOptionsExit(key);
        Main_SwitchScreen();
    } else {
        AGame_follow(key);
    }
}

function AGame_headerOptionsExit(key) {
    if (!ScreenObj[key]) return;
    if (ScreenObj[key].status && ScreenObj[key].posY === -1) {
        Screens_removeFocusFollow(key);
        ScreenObj[key].posY = 0;
        ScreenObj[key].posX = 0;
        Main_AddClass(ScreenObj[key].ids[0] + '0_' + ScreenObj[key].posX, Main_classThumb);
    }

    Main_removeEventListener('keydown', ScreenObj[key].key_fun);
    Main_HideElementWithEle(ScreenObj[key].ScrollDoc);
}

function Screens_SetLang(key) {
    Screens_SetLangValue(Screens_ThumbOptionPosXArrays[Screens_ThumbOptionSpecialDefPosElse]);

    if (ScreenObj[key].CheckContentLang && !Main_A_equals_B(ScreenObj[key].ContentLang, Main_ContentLang)) Main_ReloadScreen();
}

function Screens_SetLangValue(position) {
    var setting_lang_key = 'content_lang';
    Settings_value[setting_lang_key].defaultValue = position;
    Main_setItem(setting_lang_key, Settings_Obj_default(setting_lang_key) + 1);
    Settings_SetLang();

    var ele = Main_getElementById(setting_lang_key);
    if (ele) {
        Main_textContent(setting_lang_key, Settings_Obj_values(setting_lang_key));
        Settings_SetarrowsKey(setting_lang_key);
    }

    Play_controls[Play_controlsContentLang].defaultValue = position;
    Play_controls[Play_controlsContentLang].bottomArrows();
}

function Screens_FollowUnfollow(key) {
    if (Screens_canFollow && AddUser_UserHasToken()) {
        var header = [
            [clientIdHeader, AddCode_backup_client_id],
            [Bearer_Header, Main_OAuth + AddUser_UsernameArray[0].access_token]
        ];

        Screens_ThumbOption_Follow_ID = new Date().getTime();

        var channel_id = ScreenObj[key].screenType < 2 ? Screens_values_Play_data[14] : Screens_values_Play_data[2];

        if (ScreenObj[key].screenType === 4) {
            channel_id = Screens_values_Play_data[1];
        }

        FullxmlHttpGet(
            PlayClip_BaseUrl,
            header,
            Screens_isFollowing ? Screens_UnFollowRequestReady : Screens_FollowRequestReady,
            noop_fun,
            key,
            Screens_ThumbOption_Follow_ID,
            'POST',
            (Screens_isFollowing ? AddCode_UnFollowQuery : AddCode_FollowQuery).replace('%x', channel_id)
        );
    } else {
        Main_showWarningDialog(STR_NOKEY_WARN, 2000);
    }
}

function Screens_UnFollowRequestReady(obj, key, ID) {
    if (Screens_ThumbOption_Follow_ID === ID && obj.status === 200) {
        var data = JSON.parse(obj.responseText).data;

        Screens_FollowRequestEnd(key, !Boolean(data.unfollowUser));
    }
}

function Screens_FollowRequestReady(obj, key, ID) {
    if (Screens_ThumbOption_Follow_ID === ID && obj.status === 200) {
        var data = JSON.parse(obj.responseText).data;

        Screens_FollowRequestEnd(key, Boolean(data.followUser));
    }
}

function Screens_FollowRequestEnd(key, FollowState) {
    Screens_ThumbOption_UpdateFollow(key, FollowState);
    Screens_ThumbOption_Follow_ID = 0;
}

function AGame_follow(key) {
    if (AddUser_UserIsSet()) {
        Screens_FollowUnfollowGame();
    } else {
        Main_showWarningDialog(STR_NOKEY_WARN);
        Main_setTimeout(function () {
            if (ScreenObj[key].emptyContent && Main_values.Main_Go === Main_aGame) Main_showWarningDialog(STR_NO + STR_LIVE_GAMES);
            else Main_HideWarningDialog();
        }, 2000);
    }
}

function AGame_CheckFollow() {
    if (AddUser_UserIsSet()) {
        AGame_CheckFollowGame();
    } else {
        AGame_following = false;
        AGame_setFollow();
    }
}

function AGame_CheckFollowGame(key) {
    var header = [
        [clientIdHeader, AddCode_backup_client_id],
        [Bearer_Header, Main_OAuth + AddUser_UsernameArray[0].access_token]
    ];

    AGame_CheckFollowGameId = new Date().getTime();

    FullxmlHttpGet(
        PlayClip_BaseUrl,
        header,
        AGame_CheckFollowGameReady,
        noop_fun,
        key,
        AGame_CheckFollowGameId,
        'POST',
        AGame_CheckFollowGameQuery.replace('%x', Main_values.Main_gameSelected_id)
    );
}

function AGame_CheckFollowGameReady(obj, key, ID) {
    if (AGame_CheckFollowGameId === ID && obj.status === 200) {
        var data = JSON.parse(obj.responseText).data;

        AGame_following = Boolean(data && data.game && data.game.self && data.game.self.follow);
    }
    AGame_setFollow();
}

function AGame_setFollow() {
    if (Main_values.Main_Go !== Main_aGame) return;

    if (AGame_following) {
        Main_innerHTML(
            ScreenObj[Main_aGame].ids[2] + '-1_2',
            '<i class="icon-heart" style="color: #9146FF; font-size: 100%;"></i>' + STR_SPACE_HTML + STR_SPACE + STR_FOLLOWING
        );
    } else {
        Main_innerHTML(
            ScreenObj[Main_aGame].ids[2] + '-1_2',
            '<i class="icon-heart-o" style="color: #FFFFFF; font-size: 100%; "></i>' +
                STR_SPACE_HTML +
                STR_SPACE_HTML +
                (AddUser_UserIsSet() ? STR_FOLLOW : STR_NOKEY)
        );
    }
}

function Screens_FollowUnfollowGame(key) {
    var header = [
        [clientIdHeader, AddCode_backup_client_id],
        [Bearer_Header, Main_OAuth + AddUser_UsernameArray[0].access_token]
    ];

    Screens_FollowUnfollowGameId = new Date().getTime();

    FullxmlHttpGet(
        PlayClip_BaseUrl,
        header,
        AGame_following ? Screens_UnFollowGmaeRequestReady : Screens_FollowGameRequestReady,
        noop_fun,
        key,
        Screens_FollowUnfollowGameId,
        'POST',
        (AGame_following ? Screens_UnFollowGameQuery : Screens_FollowGameQuery).replace('%x', Main_values.Main_gameSelected_id)
    );
}

function Screens_UnFollowGmaeRequestReady(obj, key, ID) {
    if (Screens_FollowUnfollowGameId === ID && obj.status === 200) {
        var data = JSON.parse(obj.responseText).data;

        Screens_FollowGameRequestEnd(!Boolean(data.unfollowGame));
    }
}

function Screens_FollowGameRequestReady(obj, key, ID) {
    if (Screens_FollowUnfollowGameId === ID && obj.status === 200) {
        var data = JSON.parse(obj.responseText).data;

        Screens_FollowGameRequestEnd(Boolean(data.followGame));
    }
}

function Screens_FollowGameRequestEnd(FollowState) {
    AGame_following = FollowState;
    Screens_FollowUnfollowGameId = 0;
    AGame_setFollow();
}

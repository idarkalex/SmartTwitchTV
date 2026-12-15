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

//Spacing for release maker not trow errors from jshint
function es_ESLang() {
    // Base fallback strings

    // This is a false/true var change if day comes first in your language eg (27/12/2010) day 27 month 12 year 2010
    //Then copy this and set it to true, if doesn't don't copy it
    Main_IsDayFirst = false;

    // This is the size of side pannel a adjustments may be needed here so it can fit all words in the horizontal axis
    // If it need ajustment or yours language just copy the below line and change it value until it does
    Sidepannel_MoveldefaultMargin = 14.5;

    //Below are variables to translate
    STR_NUMBER_SEPARATOR = ',';
    STR_KEY_UP_DOWN = 'PG up/down';
    STR_KEY_MEDIA_FF = 'or fast forward rewind media key';
    STR_GUIDE_EXTRA = 'or press key 2';
    STR_GUIDE_EXTRA2 = 'or media key next track';
    STR_REFRESH = 'Refresh';
    STR_SEARCH = 'Search';
    STR_SETTINGS = 'Settings';
    STR_CONTROLS = 'Controls';
    STR_ABOUT = 'About';
    STR_HIDE = 'Hide';
    STR_SEARCH_EMPTY = 'You entered an empty search term';
    STR_SEARCH_RESULT_EMPTY = 'No search results found';
    STR_SWITCH = 'Switch screen';
    STR_SWITCH_USER = 'Switch user screen';
    STR_SWITCH_VOD = 'Switch: VODs or highlights';
    STR_SWITCH_CLIP = 'Switch: Period (24h, 7d, 30d, all)';
    STR_GO_TO = 'Go to screen';
    STR_USER = 'User';
    STR_LIVE = 'Live';
    STR_GAMES = 'Games';
    STR_PLAYING = 'Playing';
    STR_FOR = 'for';
    STR_WATCHING = 'Watch time';
    STR_WAITING = 'Wait time';
    STR_SINCE = 'Since';
    STR_AGAME = 'A Game';
    STR_PLACEHOLDER_PASS = 'Enter your password...';
    STR_PLACEHOLDER_SEARCH = 'Enter your search ...';
    STR_PLACEHOLDER_OAUTH = 'Enter your authorization key ...';
    STR_PLACEHOLDER_USER = 'Enter your username and press Enter ...';
    STR_PLACEHOLDER_PRESS = 'Press Enter or Select key to,';
    STR_CHANNELS = 'Channels';
    STR_CHANNEL = 'Channel';
    STR_GOBACK_START = 'Back to the previous screen: Press return';
    STR_IS_OFFLINE = 'has ended';
    STR_CHECK_HOST = ', checking host';
    STR_IS_SUB_ONLY = 'This video is only available to subscribers';
    STR_IS_SUB_ONLY_ERROR = 'is sub-only content.';
    STR_NOKEY_GENERAL_WARN = ', navigate to the side panel (Top option) Add User or User: Switch, add, key, press enter on the user';
    STR_REFRESH_PROBLEM = 'Connection failed or no content available. Try refreshing';
    STR_REFRESH_PROBLEM_ENTER = 'Failed to connect or no content available. Try refreshing.';
    STR_REFRESH_PROBLEM_ENTER_LANG =
        'Connection failed or there is no content for this language. Change content language (hold left) or Press enter to Refresh';
    STR_NO = 'No';
    STR_FOR_THIS = 'for this';
    STR_PLAYER_PROBLEM = 'Connection failed, unable to load video content, exiting ...';
    STR_VODS = 'VODs';
    STR_HIGHLIGHTS = 'Highlights';
    STR_CLIPS = 'Clips';
    STR_CONTENT = 'Content';
    STR_STREAM_ON = 'Streamed';
    STR_DURATION = 'Duration';
    STR_VIEW = 'View';
    STR_VIEWS = 'Views';
    STR_VIEWER = 'Viewer';
    STR_VIEWERS = 'Viewers';
    STR_EXIT_AGAIN = 'Click again to exit';
    STR_EXIT_AGAIN_PICTURE = 'Click again to exit picture-in-picture mode';
    STR_EXIT_AGAIN_MULTI = 'Click again to exit multistream mode';
    STR_EXIT_MESSAGE = 'Are you sure you want to exit the SmartTV Client for Twitch?';
    STR_EXIT = 'Exit';
    STR_CHANGELOG = 'Changelog';
    STR_FULL_CHANGELOG = 'Full changelog';
    STR_CHANGELOG_SUMMARY = 'These are the latest changes. For the full list, check out the link below:';
    STR_UPDATE = 'Click to Update';
    STR_UPDATE_CHECK = 'Check for Updates';
    STR_UPDATE_MENU = 'Updates';
    STR_UPDATE_CHECKING = 'Checking for Updates ...';
    STR_UPDATE_CHECKING_FAIL = 'Update check failed';
    STR_NO_UPDATES = 'The app is up to date';
    STR_UPDATE_CHANGELOG = 'Updates & Changelog';
    STR_UPDATE_LATEST = 'Latest change:';
    STR_UPDATE_FAIL = 'Update process failed, please try manually!';
    STR_UPDATE_FAIL_DOWNLOAD = 'Failed to download update. Please try manually';
    STR_UPDATE_AVAILABLE = 'APK Update available';
    STR_WEB_UPDATE_AVAILABLE = 'Web Update available';
    STR_UPDATE_CHECK_SIDE = ', check the side panel for updates';
    STR_UPDATE_LAST_CHECK = 'Last checked:';
    STR_UPDATE_OPT = 'Updates options';
    STR_UPDATE_CHECK_FOR = 'Check for updates in background';
    STR_UPDATE_SHOW = 'Show the updates dialog when updates are available';
    STR_UPDATE_SHOW_ARRAY = ['Yes', 'Only a toast message', 'No'];
    STR_UPDATE_START = 'Update process started. This may take a few seconds, please wait!';
    STR_UPDATE_PLAY = "If Play Store doesn't show the update, try again after a few minutes!";
    STR_UPDATE_ERROR = 'You need APK version 3.0.303 or newer to be able to use this, please update the old way!';
    STR_UPDATE_WARNING_OK = 'App updated successfully';
    STR_CLOSE = 'Close';
    STR_MINIMIZE = 'Minimize';
    STR_CANCEL = 'Cancel';
    STR_RERUN = 'Rerun';
    STR_LIVE_CHANNELS = 'Channels live';
    STR_LIVE_HOSTS = 'Hosts';
    STR_LIVE_GAMES = 'Games live';
    STR_USER_CHANNEL = 'Followed Channels';
    STR_USER_MY_CHANNEL = 'My Channel';
    STR_USER_ADD = 'Add User';
    STR_USER_REMOVE = 'Remove User';
    STR_USER_ERROR = "User doesn't exist";
    STR_USER_HOSTING = 'hosting';
    STR_USER_HOSTED_BY = 'hosted by';
    STR_USER_SET = 'already set';
    STR_USER_MAKE_ONE = 'Switch to';
    STR_USER_NUMBER_ONE = 'The first user can see the live channels feed and follow/unfollow';
    STR_ADD_USER_SH = 'Add a Twitch user to display their followed content here';
    STR_CLIP_DAY = '24h';
    STR_CLIP_WEEK = '7d';
    STR_CLIP_MONTH = '30d';
    STR_CLIP_ALL = 'all';
    STR_JUMP_TIME = 'Jumping';
    STR_JUMP_TIME_CLICK_AGAIN = 'Click again to jump';
    STR_JUMP_T0 = 'to';
    STR_JUMP_CANCEL = 'Jump Canceled';
    STR_JUMP_TIME_BIG = ', jump time bigger than duration';
    STR_SEC = 'Sec';
    STR_MIN = 'Min';
    STR_MS = 'Ms';
    STR_HR = 'Hr';
    STR_SOURCE = 'Source';
    STR_TWITCH_TV = 'SmartTV Client for Twitch';
    STR_CLOSE_THIS = 'Press return or enter to close this';
    STR_CLOSE_THIS2 = 'Press return to close this';
    STR_CLOSE_THIS3 = 'Press return to show the update dialog or enter to close this';
    STR_PLAYER = 'Player related:';
    STR_CHAT = 'Chat related:';
    STR_CHAT_SHOW = 'Show chat';
    STR_CURRENT_VERSION = 'Currently installed version';
    STR_LATEST_VERSION = 'latest available version';
    STR_CONTROLS_MAIN_2 = 'Play a video: Navigate using (up/down/left/right) D-pad, press enter, play/pause, preview track media keys or key 1';
    STR_CONTROLS_MAIN_3 = 'Refresh screen content:';
    STR_CONTROLS_MAIN_4 = 'Exit the application: Click exit in the side panel';
    STR_CONTROLS_MAIN_5 = 'Force close the application: Hold return until it auto force closes';
    STR_CONTROLS_MAIN_6 = 'Switch screens: Press return, then up/down D-Pad or ' + STR_KEY_UP_DOWN + ' ' + STR_KEY_MEDIA_FF;
    STR_CONTROLS_MAIN_10 =
        'Start a search: In the side panel, click search, type in your query, and press enter on the virtual keyboard, then choose one of the searching options';
    STR_CONTROLS_MAIN_14 = 'About this application: Click about in the side panel';
    STR_ABOUT_INFO_1 = 'This is an Android TV Twitch Client, released for free to anyone who wants to use it.';
    STR_ABOUT_INFO_2 =
        'This app has no affiliation with Twitch, this is a user-made app, but is only possible because Twitch provides all the API that allows the app to show the Twitch content.';
    STR_ABOUT_INFO_2_SOURCE = 'This version of the app is only for testing in the browser!';
    STR_ABOUT_INFO_3 = 'Contact information:';
    STR_ABOUT_INFO_4 = 'This is an open source application licensed under the GNU General Public License v3.0, check it out on GitHub:';

    STR_ABOUT_INFO_6 = 'To see the application dependencies use the link:';
    STR_ABOUT_INFO_18 = 'Phone and tablet support:';
    STR_ABOUT_INFO_19 =
        'It is possible to use this app on phones and tablets, but this app is designed to be used mainly on TVs. Support for other devices is limited, and because of that, it is not released on the Play Store. Use the link below to download the latest APK and manually install the app on a phone or tablet:';

    STR_CONTROLS_PLAY_0 = 'or in the controls at the bottom of the player';
    STR_CONTROLS_PLAY_1 = "Show the information panel: Press enter or D-pad keys if the chat and the live channel feed aren't showing";
    STR_CONTROLS_PLAY_2 = 'Close the video: Press return twice or the stop media key';
    STR_CONTROLS_PLAY_3 = 'Pause/play a video: Open the information panel and click on the pause icon';
    STR_CONTROLS_PLAY_4 = 'Show preview feed: Up D-pad';
    STR_CONTROLS_PLAY_5 = "Change video quality: Choose the 'Quality' option at the bottom of the player";
    STR_CONTROLS_PLAY_6 = 'Force refresh a video (in case it freezes): Change video quality to the same';
    STR_CONTROLS_PLAY_7 = 'Show or hide the chat: Down D-pad or key 3 ' + STR_CONTROLS_PLAY_0;
    STR_CONTROLS_PLAY_8 = 'Change chat position: Left D-pad, PG up or the rewind keys (VODs and clips only) ' + STR_CONTROLS_PLAY_0;
    STR_CONTROLS_PLAY_9 = 'Change chat size: Right D-pad, PG down ' + STR_CONTROLS_PLAY_0;
    STR_CONTROLS_PLAY_10 = 'Change chat background brightness: Change in the controls at the bottom of the player';
    STR_CONTROLS_PLAY_11 =
        "Force refresh the chat in a live (in case it freezes or doesn't load): Choose the 'Chat force disable' option at the bottom of the player (click twice)";
    STR_CONTROLS_PLAY_12 = "Start a search: Open information panel, navigate using use Directional pad (left/right) to 'Search' and press enter";
    STR_CONTROLS_PLAY_13 =
        'All media keys are supported (play, pause, stop, next track, fast forward etc ...), some are used as shortcuts for audio and video mode changes';
    STR_CONTROLS_PLAY_14 =
        'Chat and video (side by side): Key 2 or the fast forward media key. It also switches between the picture in picture and the 50/50 mode';
    STR_F_DISABLE_CHAT = 'Force disable chat';
    STR_OAUTH_IN =
        'Adding a key allows the app to access chat using your user to send messages and get your emote list (enables you to be gifted subs given in chat), follow/unfollow channels, and access some user content faster.<br><br>Adding a key is not demanding and can be done at any point later.<br><br>In doubt read the contents of this link:<br><br>%x<br><br>For some devices, a mouse is necessary to complete the authorization action as you may need to manually click on a button to confirm certain actions.<br><br>Add a key for';
    STR_USER_CODE = 'Add an authorization key';
    STR_USER_CODE_OK = 'Key added successfully';
    STR_KEY_BAD = 'Key test failed, new one needs to be added';
    STR_OAUTH_WRONG = 'You try to add a key for user';
    STR_OAUTH_WRONG2 = 'but this key is for user';
    STR_FOLLOWING = 'Following';
    STR_FOLLOW = 'Not Following';
    STR_IS_SUB_NOOAUTH = "and you haven't added an authorization key, so the app can't check your sub status.";
    STR_IS_SUB_NOT_SUB = "and you aren't a sub of this channel";
    STR_IS_SUB_IS_SUB = 'You are a sub of this channel, but an unknown issue has prevented this from playing.';
    STR_OAUTH_FAIL = 'Failed authorization check with the provided key, please check and try again';
    STR_OAUTH_FAIL_USER = "The added key doesn't belong to the user";
    STR_NOKEY = 'No user';
    STR_NOKEY_WARN = 'You must set a user to follow or unfollow channels.';
    STR_FOLLOW_ISSUE =
        'Third-party apps can no longer follow or unfollow channels. The button will only appear if you are already following a channel.';
    STR_NOKUSER_WARN = 'You need to set a user to view followed content.';
    STR_RESET = 'Restart the';
    STR_CLIP = 'Clip';
    STR_CHANNEL_CONT = 'Channel content';
    STR_NET_DOWN = 'No network connection. The app requires an internet connection to function.';
    STR_NET_UP = 'Network connection restored';
    STR_FOLLOWERS = 'Followers';
    STR_FOLLOWER = 'Follower';
    STR_CANT_FOLLOW = ", Can't follow or unfollow";
    STR_GAME_CONT = 'Game content';
    STR_YES = 'Yes';
    STR_REMOVE_USER = 'Are you sure you want to remove the user';
    STR_PLACEHOLDER_PRESS_UP = 'Press Up to';
    STR_FOLLOW_GAMES = 'Followed Live Games';
    STR_USER_GAMES_CHANGE = 'Change between';
    STR_GUIDE = 'Hold enter';
    STR_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
    STR_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    STR_STARTED = 'Started';
    STR_VIDEOS = 'Videos';
    STR_REPLAY = 'Replay';
    STR_STREAM_END = 'exiting in';
    STR_STREAM_END_EXIT = "Press 'Return' to exit";
    STR_FEATURED = 'Front Page';
    STR_CREATED_AT = 'Created';
    STR_OPEN_BROADCAST = 'Open the VOD';
    STR_OPEN_LAST_BROADCAST = 'Open the Last VOD';
    STR_IS_LIVE = 'Is now live';
    STR_OPEN_REWIND = 'Open rewind';
    STR_OPEN_REWIND_SUMMARY = 'Open the full rewind VOD';
    STR_OPEN_REWIND_FAIL = 'No rewind for this live';
    STR_SHOW_ISLIVE_WARNING = "Show 'Streamer is live' warning";
    STR_SHOW_ISLIVE_WARNING_SUMMARY =
        'While watching a clip or VOD, the app can check if the streamer is live. If enabled, a warning will appear. To watch the live stream, use the controls at the bottom of the player.';
    STR_OPEN_CHAT = 'Click to open the chat or wait for the stream to return live.';
    STR_STAY_OPEN = 'Stay on the stream';
    STR_STAY_OPEN_SUMMARY = 'Remain on the stream and the app will check periodically to see if it returns live.';
    STR_STAY_CHECK = 'Check if stream is live in:';
    STR_STAY_CHECKING = 'Checking if stream is live ...';
    STR_STAY_CHECK_LAST = 'Last result:';
    STR_STAY_IS_OFFLINE = 'The stream was offline';
    STR_NO_BROADCAST = 'No VOD';
    STR_NO_BROADCAST_WARNING = 'There are no VODs for this clip';
    STR_NO_CHAT = 'and because of that no chat';
    STR_IS_NOW = 'is now';
    STR_OPEN_HOST = 'Open the Hosting';
    STR_SETTINGS_PLAYER = 'Player related';
    STR_SET_GENERAL = 'General';
    STR_SET_MORE = 'More options';
    STR_WATCH_NOW = 'Ver ahora';
    STR_SETTINGS_BUFFER_SIZE = 'Start buffer size:';
    STR_SETTINGS_BUFFER_SIZE_SHORT_SUMMARY = 'Controls start buffer size';
    STR_SETTINGS_BUFFER_SIZE_SUMMARY =
        'Specifies the amount of data needed to buffer before starting playback. This value is unrelated to the maximum buffer size, which depends on the device’s available RAM. A lower setting will start playback sooner, which is generally recommended. Increasing this value rarely improves performance and may cause delays.';
    STR_SETTINGS_BUFFER_LIVE = 'Lives start buffer';
    STR_SETTINGS_BUFFER_VOD = 'Videos (past broadcasts and highlights) start buffer';
    STR_SETTINGS_BUFFER_CLIP = 'Clips start buffer';
    STR_SETTINGS_LANG = 'Language';
    STR_LOADING_CHAT = 'Chat: Connecting to';
    STR_LOADING_FAIL = 'Connecting timeout, Failed to log ...';
    STR_CHAT_CONNECTED = 'Chat: Connected';
    STR_CHAT_SEND_DELAY = 'Message sent. Due to chat delay settings, it will appear in the chat shortly.';
    STR_CHAT_DELAY = 'Chat: delay';
    STR_VOD_HISTORY_BASE = 'Start playback from the beginning or resume from where you last stopped watching.';
    STR_VOD_HISTORY = STR_VOD_HISTORY_BASE + ' VOD?';
    STR_VOD_HISTORY_FORM_LIVE = STR_VOD_HISTORY_BASE + ' LIVE?';
    STR_FROM = 'From:' + STR_BR;
    STR_FROM_START = STR_FROM + 'Start';
    STR_CHAT_END = 'Chat: The Chat has ended!';
    STR_RECENT = ', Most recent';
    STR_VIWES = ', Most views';
    STR_NOKEY_VIDEO_WARN = 'Add a user to access followed videos.';
    STR_SWITCH_TYPE = 'Switch: Most recent or views';
    STR_ENABLE = 'Enable';
    STR_ENABLED = 'Enabled';
    STR_DISABLE = 'Disable';
    STR_DISABLED = 'Disabled';
    STR_DARK_MODE = 'Dark mode';
    STR_BRIGHT_MODE = 'Bright mode';
    STR_RESTORE_PLAYBACK_WARN = 'The app was closed during playback. Restoring previous session...';
    STR_RESTORE_PLAYBACK = 'Restore Previous Playback';
    STR_RESTORE_PLAYBACK_SUMMARY =
        'The app saves playback progress in case it’s closed unintentionally. Switching apps may lead to system out of memory issues that close the app. When reopened, it will resume the previous playback.';
    STR_CHAT_FONT = 'Chat Font Size';
    STR_VIDEOS_ANIMATION = 'Animated Video Thumbnails';
    STR_VIDEOS_ANIMATION_SUMMARY =
        'When a VOD or highlight is selected, animate the thumbnail if an animated version is available (note: not all videos have one).';
    STR_SIDE_PANEL = 'Side panel: Press left D-pad or return';
    STR_SIZE = 'Size';
    STR_BRIGHTNESS = 'Brightness';
    STR_FORBIDDEN = 'This content is restricted in your region or only accessible via the official Twitch app.';
    STR_JUMPING_STEP = 'Jump step';
    STR_SECOND = 'second';
    STR_SECONDS = 'seconds';
    STR_MINUTE = 'minute';
    STR_MINUTES = 'minutes';
    STR_CLOCK_OFFSET = 'Clock offset';
    STR_CLOCK_OFFSET_SUMMARY = 'Adjust the app’s main clock based on your preferred time offset.';
    STR_CLOCK_AM_PM = 'Clock style';
    STR_CLOCK_AM_PM_SUMMARY = 'Set 24H or 12H AM PM or 12H.';
    STR_CONTENT_LANG = 'Content language';
    STR_CONTENT_LANG_SUMMARY = 'The language of the content on the screen, lives, VODs, clips.';
    STR_APP_LANG = 'Application language';
    STR_APP_LANG_SUMMARY = "The language of the app's text.";
    STR_ENTER_TO_OPEN = 'Press enter to access';
    STR_LANG_ALL = 'All';
    STR_NO_GAME = "Can't get game from this";
    STR_EMPTY = 'Empty';
    STR_JUMP_BUFFER_WARNING = "Isn't possible to jump during buffering";
    STR_CHAT_DISABLE = "Chat is currently disabled. You can enable it with the 'Chat force disable' option at the bottom of the player.";
    STR_CLIP_FAIL = "This clip/video failed to load. Can't replay";
    STR_CHAT_BRIGHTNESS = 'Chat background brightness';
    STR_PLAY_NEXT = 'Play Next';
    STR_PLAY_NEXT_IN = 'Playing next in';
    STR_PLAY_ALL = 'Play All';
    STR_AUTO_PLAY_NEXT = 'Auto play next clip';
    STR_SIDE_PANEL_BACK_MAIN_MENU = 'Back to main menu';
    STR_UP = 'Press up';
    STR_HOLD_UP = 'Hold UP or key 2';
    STR_LIVE_FEED = 'Live Feed';
    STR_VOD_DIALOG = 'VOD start dialog';
    STR_VOD_DIALOG_SUMMARY =
        "Set the default behavior for playing VODs saved in your history. Choosing 'Always from the start' will also apply to VOD previews.";
    STR_VOD_DIALOG_START = 'Always from the start';
    STR_VOD_DIALOG_LAST = 'Always from the last stop';
    STR_VOD_DIALOG_SHOW = 'Always ask';
    STR_END_DIALOG_OPT = 'Player end dialog options';
    STR_END_DIALOG_SETTINGS = 'Player end dialog timeout';
    STR_END_DIALOG_SETTINGS_SUMMARY =
        'When a live stream, VOD, or clip ends, a dialog appears with options for what to do next. Set the time (in seconds) for the default option to take action.';
    //TODO improve more after this
    STR_END_DIALOG_DISABLE = 'Disable the timer';
    STR_CHAT_SIZE = 'Chat size';
    STR_CHAT_POS = 'Chat position';
    STR_CHAT_VIDEO_MODE = 'Video mode';
    STR_CHAT_SIDE_FULL = 'Full screen';
    STR_CHAT_PP_SIDE_FULL = 'Big plus small screen';
    STR_CHAT_SIDE = 'Side by side, video and chat';
    STR_CHAT_5050 = '50/50 and chats';
    STR_SPEED = 'Speed';
    STR_QUALITY = 'Quality';
    STR_NORMAL = 'Normal';
    STR_AUTO = 'Auto';
    STR_VERY_LOW = 'Very low';
    STR_LOW = 'Low';
    STR_HIGH = 'High';
    STR_VERY_HIGH = 'Very high';
    STR_THUMB_RESOLUTION = 'Thumbnail quality';
    STR_THUMB_RESOLUTION_SUMMARY =
        "Default thumbnail resolution for lives, videos and games (can't be applied for clips). A lower value will help the app load faster, but the thumbnail may look blurry.";
    STR_PAYPAL_SUMMARY = 'Paypal donations, use the link or QR code:';
    STR_BITCOIN_SUMMARY = 'Bitcoin donations, use the wallet address or read the QR Code:';
    STR_PLAYER_PROBLEM_2 = 'Connection failed, unable to load stream info';
    STR_PLAYER_RESYNC = 'Player restart';
    STR_PLAYER_MULTI_ALL = 'All';
    STR_QUALITY_PP = ['Small', 'Big', STR_PLAYER_MULTI_ALL];
    STR_QUALITY_MULTI = [STR_PLAYER_MULTI_ALL, 'Top left', 'Top right', 'Bottom left', 'Bottom right'];
    STR_QUALITY_MULTI_BIG = [STR_PLAYER_MULTI_ALL, 'Top', 'Bottom left', 'Bottom center', 'Bottom right'];
    STR_PLAYER_BITRATE_UNLIMITED = 'Unlimited';
    STR_PLAYER_BITRATE = 'Auto quality maximum allowed Resolution/Bitrate';
    STR_PLAYER_BITRATE_SHORT_SUMMARY = 'Allows to set max Resolution/Bitrate used by Auto quality playback';
    STR_PLAYER_BITRATE_SUMMARY =
        "This is used to prevent lag on low-end devices when playing multiple videos at the same time (most devices will lag by skipping frames in that situation, as they are only made to play a single video). Also helps limit the internet bandwidth use in case you need a limit that also sets the 'Default player quality' to auto quality. The recommended resolution/bitrate for all small players is 720p/3 Mbps and unlimited for main or big players for most low-end devices.";
    STR_PLAYER_BITRATE_SUMMARY_ETC =
        'Different values here for main and small player resolution and or bitrate may cause a short buffering/loading when changing it with the main player in picture-in-picture mode (pressing down will change the players). To prevent this, set both values to the same at the cost of possible lag. The best indication of too high of a bitrate is a constant accumulation of skipped frames or a constant buffering of the stream.';
    STR_PLAYER_MAIN = 'Main player, for the big player of the picture in picture or the Top player 50/50';
    STR_PLAYER_RES_SMALL = 'Small players, for the small player of the picture in picture mode and all multistream players';
    STR_PLAYER_BITRATE_MAIN = 'Bitrate - ' + STR_PLAYER_MAIN;
    STR_PLAYER_BITRATE_SMALL = 'Bitrate - ' + STR_PLAYER_RES_SMALL;
    STR_PLAYER_RES_MAIN = 'Resolution - ' + STR_PLAYER_MAIN;
    STR_PLAYER_RES_SMALL = 'Resolution - ' + STR_PLAYER_RES_SMALL;
    STR_BLOCK_RES = 'Blocked resolutions';
    STR_BLOCK_RES_SHORT_SUMMARY = 'Allows to block one or more resolutions from ever being used';
    STR_BLOCK_RES_SUMMARY =
        "When using auto quality, it's possible to block one or more resolutions from ever being used. This is useful for devices that lag playing at a particular resolution. As clips can't be played in auto mode, this will also block the automatic part of this resolution in a clip.";
    STR_BLOCK_RES_SUMMARY_EXTRA =
        'The user can overwrite the selection manually during the playback.<br><br>XX means that all resolutions starting with same value before the XX will be denied from being used if that resolution is marked as blocked.';
    STR_BLOCKED = 'Blocked';
    STR_BLOCKED_NOT = 'Not blocked';
    STR_AUDIO_SOURCE = 'Audio source';
    STR_VOLUME_CONTROLS = 'Audio & Volume controls';
    STR_AUDIO_ALL = 'Audio enable all';
    STR_AUDIO_ALL_ENA = 'All audio sources enabled';
    STR_AUDIO_ALL_100 = 'Volume all to 100%';
    STR_AUDIO_ALL_100_SET = 'All player volume set to 100%';
    STR_VOLUME = 'Volume -';
    STR_AUDIO = 'Audio -';
    STR_DEF_QUALITY = 'Default player quality';
    STR_DEF_QUALITY_SUMMARY =
        "This option will override all others when playing a single video. In multi-player modes, the playback needs to use auto quality. The reason for this can be found under the settings option '" +
        STR_PLAYER_BITRATE +
        "'.";
    STR_PICTURE_PICTURE = 'Picture in picture, 50/50 or multistream (for lives only):';
    STR_PICTURE_CONTROLS1 =
        'Enable picture in picture mode: Press up when playing a video. To show the preview feed, choose a stream, then hold enter or press key 1 to start';
    STR_PICTURE_CONTROLS2 =
        'Change video content: If in multiplayer mode, always single-click from the player preview. If on picture in picture or 50/50, a single click updates the big or top video, and holding enter or pressing key 1 updates the small or bottom video';
    STR_PICTURE_CONTROLS4 = 'Change content between videos (only picture in picture): Down D-pad. Big becomes small and vice versa';
    STR_PICTURE_CONTROLS5 = 'Change small video position (only picture in picture): Left D-pad';
    STR_PICTURE_CONTROLS6 = 'Change small video size (only picture in picture): Right D-pad';
    STR_PICTURE_CONTROLS7 =
        "Change audio source: Choose the 'Audio source' option at the bottom of the player. If in 50/50 or multistream, use left/right D-pad. If in picture in picture, use previous/next track media keys";
    STR_PICTURE_CONTROLS3 = 'Change audio source for all videos: Hold down D-pad.';
    STR_PICTURE_CONTROLS8 =
        "Player restart: Choose the 'Player restart' option at the bottom of the player. This will only restart the players, which is useful fpr syncing the player and the chat. This will not sync one player's content with another's";
    STR_PICTURE_CONTROLS9 =
        "Manually sync players: The workaround is to choose the 'Speed' option at the bottom of the player to slow down the stream that is in front or vice versa. Only works for picture in picture mode";
    STR_PICTURE_CONTROLS10 = "Picture in picture video quality: Check the in-app '" + STR_PLAYER_BITRATE + "' settings";
    STR_PICTURE_CONTROLS11 =
        'Close small or bottom video (only picture in picture): Pressing return twice will exit picture in picture or 50/50 mode';
    STR_PICTURE_CONTROLS12 =
        "Enable 50/50 mode (two streams and two chats): If picture in picture is enabled, press key 2, the fast forward media key or use the 'Video mode' option at the bottom of the player, or if already in its 'Side by side' mode, hold enter over a tile in the preview feed";
    STR_PICTURE_CONTROLS13 = 'Enable multistream: Use the controls at the bottom of the player or the rewind media key';
    STR_PLAYER_INFO_VISIBILITY_ARRAY = ['When player info is visible', 'Always visible', 'Never visible'];
    STR_SINGLE_EXIT = 'Single return press';
    STR_SINGLE_EXIT_SUMMARY = 'Exit the player, picture in picture, 50/50 or multistream mode with a single key return click.';
    STR_NOTIFICATION_OPT = 'Notification options';
    STR_NOW_LIVE_SHOW = "Show 'Streamer is live' notification for followed channels";
    STR_TITLE_CHANGE_SHOW = "Show 'Streamer changed title' notification for followed channels";
    STR_GAME_CHANGE_SHOW = "Show 'Streamer changed game' notification for followed channels";
    STR_NOW_LIVE_GAME_SHOW = "Show 'Game is live' notification for followed games";
    STR_NOTIFICATION_BACKGROUND = 'Notification over other apps when the app is running in the background';
    STR_NOTIFICATION_BACKGROUND_SUMMARY =
        'To enable this feature, ensure the app has Notification permission in Android Settings. On devices running Android 11 or newer, the app will show a simple, single-line notification when running in the background.';
    STR_NOTIFICATION_BACKGROUND_WARNING = 'Missing Android system Notification permission!';
    STR_NOTIFICATION_REPEAT = 'Number of times an individual notification in shown';
    STR_NOTIFICATION_REPEAT_SUMMARY =
        "The individual notification timeout is around 3 seconds, and can't be changed, because this timeout is controlled by the system, but you can set the number of times the same notification shows with this option.";
    STR_NOTIFICATION_SINCE = "Prevent showing 'Streamer is live' notification for streams that are live for over";
    STR_NOTIFICATION_SINCE_SUMMARY =
        'This is useful to prevent the app showing a long list of notifications when the app is not used for some time, for example when you turn off the device, or for when the screen is off (the app will not show notification in case the device is on but the screen is off).';
    STR_GLOBAL_FONT = 'Global app font size offset';
    STR_GLOBAL_FONT_SUMMARY =
        'This will change the size of all text and most icons in the app (minus chat font size, because it has its own control), too small value may not be visible too big value will overflow the text box holder, that is way this value is limited, changing this will refresh all screens.';
    STR_MAIN_MENU = 'Main Menu';
    STR_USER_MENU = 'User Menu';
    STR_CH_IS_OFFLINE = 'Is offline';
    STR_ROUND_IMAGES = 'Rounded channel images';
    STR_ROUND_IMAGES_SUMMARY = 'As most channel images are squares, some images may not look great.';
    STR_SCREEN_COUNTER = 'Hide Position/Total counter';
    STR_SCREEN_COUNTER_SUMMARY =
        'There is a position counter that informs the current position, and the total loaded content on screens that have playable content. As you scroll, more content will load, and the total gets updated.';
    STR_SWITCH_POS = 'Switch: Starting Position offset';
    STR_SWITCH_POS_SUMMARY =
        'Instead of starting at the first possible video, start a a lower position on the list, so there is no need to go lower down to find an older video.';
    STR_USER_OPTION = 'Choose an option for user';
    STR_MAIN_USER = 'Main user';
    STR_USER_TOP_LABEL = 'Click on a user to see options';
    STR_USER_EXTRAS = 'User: Switch, add, key';
    STR_LOW_LATENCY = 'Low latency';
    STR_LOW_LATENCY_SUMMARY =
        'If you start getting buffer issue, disable ' +
        STR_LOW_LATENCY +
        '<br>Use ' +
        STR_SETTINGS_BUFFER_LIVE +
        ' equal or below 1 for this to have effect';
    STR_GAME_SORT = 'Games Preview sorting';
    STR_LIVE_FEED_SORT = 'Side panel or player preview sorting';
    STR_LIVE_FEED_SORT_SUMMARY =
        "Sorts side panel live feed and player preview. On the preview, this only applies to the user's live and front page (all non-history are view based, history is last watched first, and VOD is the most recent).";
    STR_A_Z = 'Alphabetical A - Z';
    STR_Z_A = 'Alphabetical Z - A';
    STR_APP_ANIMATIONS = 'Enable app animations';
    STR_APP_ANIMATIONS_SUMMARY = 'Enables side panel, scroll and related animations.';
    STR_UI_SETTINGS = 'Customize interface, color style, animations and related';
    STR_GENERAL_CUSTOM = 'Customize content, sorting, auto refresh, timeouts and related';
    STR_RUNNINGTIME = 'App running for:';
    STR_410_ERROR = 'Unable to get video link';
    STR_PRESS_ENTER_TO_CHANGE = 'Press enter to change to -';
    STR_CLICK_UNFOLLOW = '(Press enter to unfollow)';
    STR_CLICK_FOLLOW = '(Press enter to follow)';
    STR_TODAY = 'Today';
    STR_DROOPED_FRAMES = 'Skipped Frames:';
    STR_BUFFER_HEALT = 'Buffer Size (Sec):';
    STR_NET_ACT = 'Net Activity (Mb):';
    STR_NET_SPEED = 'Net Speed (Mb):';
    STR_LATENCY_TO_BROADCASTER = 'Latency To Broadcaster';
    STR_LATENCY = 'Latency To Broadcaster (Sec):';
    STR_CHAT_DELAY_LATENCY_TO_BROADCASTER = 'Based on ' + STR_LATENCY_TO_BROADCASTER;
    STR_PING = 'Ping to Twitch (Ms):';
    STR_WARNINGS = 'Warnings';
    STR_WELCOME = 'Welcome to';
    STR_WELCOME_SUMMARY =
        'This application has lots and lots of features. Check the app settings and controls to understand how to use it. In doubt, check the Play Store demonstration video, if still unsure, use the contact info.';
    STR_WARNING_PHONE = 'Cellphones warning';
    STR_WARNING_PHONE_SUMMARY =
        "This app is designed to be used mainly on TVs, the support for other devices is limited and may never receive a better support. If you don't have a keyboard or a D-pad + enter and return controller (ESC works as a return on a computer), use the virtual on-screen keys to navigate (only visible on phone/tablet devices). In settings you can change the position and the opacity of the virtual D-pad, click anywhere on the screen to show the virtual D-pad. When it's hidden, it doesn't work.";
    STR_DPAD_POSTION = 'D-pad screen position';
    STR_DPAD_OPACITY = 'D-pad opacity';
    STR_DPAD_OPT = 'D-pad options';

    STR_MAX_RES = 'Max resolution:';
    STR_MAX_BIT = 'Max bitrate:';
    STR_MAX_LEVEL = 'Max level:';
    STR_MAX_FPS = 'Max fps per resolution:';
    STR_MAX_INSTANCES = 'Max instances:';
    STR_UNKNOWN = 'Unknown';
    STR_USER_LIVE = 'User live side panel: Left D-pad from the side panel or key 3 from anywhere';
    STR_PP_WORKAROUND = 'Multiplayer, PP and preview mode workaround';
    STR_PP_WORKAROUND_SUMMARY =
        "For some devices, it is necessary to enable this to have multiplayer mode working properly. The issue is usually that one of the two players becomes a black screen. Don't enable it if you don't have issues, as it will cause lower image quality and poor performance.";
    STR_HISTORY = 'History';
    STR_WATCHED = 'Watched on';
    STR_UNTIL = 'until';
    STR_SORTING = 'Sorting';
    STR_DELETE_HISTORY = 'Delete this history';
    STR_DELETE_UNREACHABLE = 'Automatic delete unreachable content';
    STR_DELETE_UNREACHABLE_SUMMARY =
        'If this is set to YES, the app will automatically remove VODs and clips that are unreachable (Have been deleted by the streamer/creator) from the history';
    STR_NAME_A_Z = 'Name A - Z';
    STR_NAME_Z_A = 'Name Z - A';
    STR_GAME_A_Z = 'Game A - Z';
    STR_GAME_Z_A = 'Game Z - A';
    STR_VIWES_MOST = 'Most views';
    STR_VIWES_LOWEST = 'Least views';
    STR_CHANNELS_MOST = 'Highest channel quantity';
    STR_CHANNELS_LOWEST = 'Lowest channel quantity';
    STR_NEWEST = 'Most recently watched';
    STR_OLDEST = 'Oldest watched';
    STR_PRESS_ENTER_D = 'Press enter to delete';
    STR_LIVE_VOD = 'This live is now a VOD<br>opening the VOD from where you last stopped watching the live:<br>';

    STR_DELETE_SURE = 'Are you sure you want to delete all';
    STR_CREATED_NEWEST = 'Created / Uptime newest';
    STR_CREATED_OLDEST = 'Created / Uptime Oldest';
    STR_THUMB_OPTIONS = 'Thumbnail Options';
    STR_HISTORY_LIVE_DIS = 'Enable live history';
    STR_HISTORY_VOD_DIS = 'Enable VOD history';
    STR_HISTORY_CLIP_DIS = 'Enable clip history';
    STR_OPEN_GAME = 'Open the game';
    STR_OPEN_CHANNEL = 'Open the channel';
    STR_THUMB_OPTIONS_KEY = 'Press enter above an action (to open or apply it), return to exit without applying';
    STR_DELETE_FROM_HISTORY = 'Delete this from history';
    STR_CHECK_FOLLOW = 'Checking follow status ...';
    STR_REFRESH_DELETE = 'Refresh the screen after deleting to see the change.';
    STR_THUMB_OPTIONS_TOP = 'Hold left for thumbnail options';
    STR_REPLACE_MULTI = 'Choose with to replace by the above?';
    STR_REPLACE_MULTI_ENTER = 'Press enter to replace or return to exit without.';
    STR_ALREDY_PLAYING = 'Already playing this';
    STR_STREAM_ERROR = 'Unable to open preview';
    STR_PP_MODO = 'Picture in picture mode';
    STR_4_WAY_MULTI_INSTANCES = "Your device only supports %x codec instances (player playing) at the same time, can't use";
    STR_MULTI_EMPTY = 'Ended and/or empty';
    STR_4_WAY_MULTI = '4-way multistream';
    STR_CONTROLS_MULTI_0 = 'Multistream help:';
    STR_CONTROLS_MULTI_1 =
        "If you are having lag issues after enabling multistream, try lowering the value of 'Small player bitrate' in settings, accumulation of skipped frames or constant buffering is an indication of too high bitrate or too slow internet";
    STR_CONTROLS_MULTI_2 = 'Add streams: open preview feed key up and click on a live';
    STR_CONTROLS_MULTI_3 = 'Replace streams: after multistream is full, choose one from preview feed and choose one to replace from the dialog';
    STR_CONTROLS_MULTI_4 = 'Change audio source: D-pad right or left or media keys next previews track, hold down to audio source all videos';
    STR_CONTROLS_MULTI_5 = 'Exit multistream: Press return twice or exit through the option at the bottom of the player.';
    STR_CONTROLS_MULTI_6 = 'To close this, open 4 lives';
    STR_PICTURE_LIVE_FEED = 'Picture in picture: Hold enter or press key 1, after use D-Pad left to move, right to resize or down to change videos';
    STR_MULTI_TITLE = ', Click on a thumbnail to open or replace a stream, use D-pad left/right to change audio source';
    STR_FEED_END_DIALOG = ', Press return to go back to top menu';
    STR_BACK_USER_GAMES = 'Press return to go back to';
    STR_SHOW_LIVE_PLAYER = 'Show preview on the live screens';
    STR_SHOW_VOD_PLAYER_WARNING = 'Starting playback from where it last stopped:';
    STR_SHOW_VOD_PLAYER = 'Show preview on the VOD screens';
    STR_SHOW_CLIP_PLAYER = 'Show preview on the clip screens';
    STR_PREVIEW_CLIP_NEXT = 'When a clip preview ends, automatically switch to the next available clip.';
    STR_SHOW_SIDE_PLAYER = 'Show preview on the side panel';
    STR_SHOW_FEED_PLAYER = 'Show preview on the player preview thumbnails';
    STR_SHOW_FEED_PLAYER_SUMMARY = "If you don't want to, or your device lags when more than one player is active, set this to NO.";
    STR_DISABLED_FEED_PLAYER_MULTI = 'Disable preview when multistream is enabled';
    STR_DISABLED_FEED_PLAYER_MULTI_SUMMARY =
        'For performance reasons, some devices may lag with multiple players. If yours is fine for multistream, but lags when the preview player and a multistream are active, set this option to NO.';
    STR_PREVIEW_ERROR_LOAD = 'Preview failed to load:';
    STR_PREVIEW_ERROR_LINK = 'unreachable';
    STR_PREVIEW_VOD_DELETED = ', this VOD may have been deleted';
    STR_PREVIEW_END = 'Preview video has ended';
    STR_PLAYER_LAG_ERRO = 'Player unable to play due to a network connection issue';
    STR_PLAYER_ERROR = 'Player unable to play due to player error';
    STR_PLAYER_ERROR_MULTI = ', try to lower small player bitrate value in settings';
    STR_PREVIEW_SIZE = 'Player preview size';
    STR_PREVIEW_SIZE_SUMMARY =
        'Set the size of the preview player the small preview player that show when pressing up when a Live, VOD or clip is open.';
    STR_PREVIEW_SIZE_ARRAY = ['Small', 'Medium', 'Large', 'Extra large'];
    STR_PREVIEW_SIZE_SCREEN = 'Screen preview size';
    STR_PREVIEW_SIZE_SCREEN_SUMMARY = 'Set the size of the preview player that show above the main app screens.';
    STR_PREVIEW_VOLUME_SCREEN = 'Screen preview volume';
    STR_PREVIEW_VOLUME_SCREEN_SUMMARY = 'Set the volume of the preview player that show above the main app screens and side panel.';
    STR_PREVIEW_SIZE_SCREEN_ARRAY = ['Thumbnail size', 'Larger'];
    STR_SIDE_PANEL_PLAYER_DELAY = 'Preview delay';
    STR_SIDE_PANEL_PLAYER_DELAY_SUMMARY =
        'Set the delay time that the preview will take to start loading after a thumbnail is selected. This helps with slow devices which lag when scrolling.';
    STR_PREVIEW_VOLUME = 'Player Preview volume';
    STR_PREVIEW_VOLUME_SUMMARY = 'Set preview player volume, the small preview player that show when pressing up when a Live, VOD or clip is open.';
    STR_PREVIEW_OTHERS_VOLUME = 'Main player volume (When preview is showing)';
    STR_PREVIEW_OTHERS_VOLUME_SUMMARY =
        'The main player (all picture in picture players, multistream players) volume can be lowered when the preview player is showing.';
    STR_SIDE_PANEL_PLAYER = 'Preview thumbnail player settings';
    STR_START_SCREEN = 'App start screen';
    STR_START_SCREEN_SUMMARY = 'Choose which screen to show when the app opens: Live channels, followed channels Feed, User screen, or Restore previous playback.';
    STR_LAST_REFRESH = 'Last refreshed:';
    STR_PP_VOD_ERROR = 'Exit picture in picture or multistream to open this VOD';
    STR_SETTINGS_ACCESSIBILITY = "Show 'an accessibility service is running' warning";
    STR_SETTINGS_ACCESSIBILITY_SUMMARY =
        "If the device has an accessibility service enabled, the app will show a warning. It's a known android issue that accessibility service can lag some devices and cause freezes or lags on this app.";
    STR_ACCESSIBILITY_WARN = 'Accessibility service(s) detected';
    STR_ACCESSIBILITY_WARN_EXTRA = 'Read more on this link:';
    STR_ACCESSIBILITY_WARN_EXTRA2 =
        'If you have freezes or lag related issues, close this app and disable all accessibility services, after that, all issues will be gone.<br>To not show this warning ever again, disable it in settings.';
    STR_AUTO_REFRESH = 'Auto refresh timeout';
    STR_AUTO_REFRESH_SUMMARY = 'When this is enabled, the app will auto-refresh the content in the background.';
    STR_AUTO_REFRESH_BACKGROUND = 'Auto refresh in the background';
    STR_AUTO_REFRESH_BACKGROUND_SUMMARY =
        "When 'Auto refresh timeout' is set and this is enabled, the auto refresh will happen in the background (but with the app visible, android doesn't allow to run unrestrictedly in the background in order to avoid lagging other apps). When the screen is not visible or when you go back to a screen that the refresh didn't run before, be careful, because if the app has too many screens when this option is enabled, the auto refresh may cause random lag on some low-end devices.";
    STR_MAIN_WINDOW = 'Main video';
    STR_MULTI_MAIN_WINDOW = 'Multistream main video';
    STR_MAIN_MULTI_BIG =
        STR_MULTI_MAIN_WINDOW + ' bigger and chat: Press the down key and after that use the left/right keys to change the big video';
    STR_SOURCE_CHECK = 'Automatically change player quality from Source to Auto when the player lags';
    STR_SOURCE_CHECK_SUMMARY =
        'When enabled, and not using auto quality, the player will switch to auto quality and warn about it if the player is lagging. A Player lag is when the player is unable to play for a few seconds (the algorithm is more complex than just time), if you play something else it will go back to the original quality.';
    STR_PLAYER_LAG = "Player is lagging, quality changed to 'Auto mode'";
    STR_PLAYER_SOURCE = 'Player is lagging, quality was lowered';
    STR_TOO_ERRORS = 'or too many errors';
    STR_STREAM_ERROR_SMALL = 'Preview, stream ended' + STR_TOO_ERRORS;
    STR_CONTROLS_MEDIA_FF = 'Forward or rewind (only for VODs and clips): Use the left/right D-pad or the fast forward/rewind media keys';
    STR_VOD_MUTED = 'A portion of this is muted as it contains copyrighted content, indicated by the darker colored portions on the play bar';
    STR_GIFT_SUB = 'has gifted you a sub!';
    STR_ANONYMOUS = 'Anonymous';
    STR_CHAT_BANNED = 'You are permanently banned from talking in';
    STR_CHAT_WRITE = 'Write to chat';
    STR_CHAT_EXTRA = 'Chat extra settings';
    STR_PLACEHOLDER_CHAT =
        'When this is selected, press enter to show onscreen keyboard. If you have a physical keyboard connected, press return or esc to hide the onscreen keyboard';
    STR_CHAT_ROOMSTATE = 'Chat ROOMSTATE:';
    STR_CHAT_NO_RESTRICTIONS = 'No restrictions';
    STR_OPTIONS = 'Options';
    STR_CHAT_DELL_ALL = 'Delete all';
    STR_CHAT_UNICODE_EMOJI = 'Unicode Emoji';
    STR_CHAT_TW_EMOTES = 'Twitch emotes';
    STR_CHAT_BTTV_GLOBAL = 'BTTV global';
    STR_CHAT_BTTV_STREAM = 'BTTV streamer';
    STR_CHAT_FFZ_GLOBAL = 'FFZ global';
    STR_CHAT_FFZ_STREAM = 'FFZ streamer';
    STR_CHAT_SEVENTV_GLOBAL = '7TV global';
    STR_CHAT_SEVENTV_STREAM = '7TV streamer';
    STR_CHAT_AT_STREAM = '@streamer';
    STR_CHAT_RESULT = 'In Chat expected result:';
    STR_CHAT_SEND = 'Send';
    STR_CHAT_EMOTE_EMPTY = 'This emote list is empty';
    STR_CHAT_FOLLOWER_ONLY = 'Chat is in Followers-only mode, and you are not a follower of';
    STR_CHAT_FOLLOWER_ONLY_USER_TIME = 'and you have only been following for';
    STR_CHAT_EMOTE_ONLY = 'Twitch Emote-only mode';
    STR_CHAT_CHOOSE = 'Choose which chat to write to or press return to close this';
    STR_CHAT_OPTIONS_TITLE = 'Write to chat options';
    STR_CHAT_OPTIONS_KEYBOARD = 'Software Keyboard auto hide';
    STR_CHAT_OPTIONS_KEYBOARD_SUMMARY =
        'Allows to control the behavior of the on-screen software keyboard. If you have a physical keyboard connected, use it, if not, set to never';
    STR_CHAT_OPTIONS_KEYBOARD_1 = 'Never';
    STR_CHAT_OPTIONS_KEYBOARD_2 = 'If Keyboard detected';
    STR_CHAT_OPTIONS_KEYBOARD_3 = 'Always';
    STR_CHAT_OPTIONS_EMOTE_SORT = 'Emotes sorting';
    STR_CHAT_OPTIONS_EMOTE_SORT_SUMMARY = 'If this is disabled, the lists of emotes will be shown in the order, provided by the server.';
    STR_CHAT_OPTIONS_FORCE_SHOW = 'Force show chat';
    STR_CHAT_OPTIONS_FORCE_SHOW_SUMMARY = 'If you want to see the chat when write to chat is used, enable this';
    STR_NOKEY_CHAT_WARN = 'Add a user authorization key to be able to log and write to chat';
    STR_CHAT_NOT_READY = 'Chat not ready to send! Try again is a second or two.';
    STR_CHAT_REDEEMED_MESSAGE_HIGH = 'Redeemed highlight My Message';
    STR_CHAT_FIRST_MESSAGE_HIGH = 'FIRST MESSAGE';
    STR_CHAT_REDEEMED_MESSAGE_SUB = 'Redeemed send a message in sub-only mode';
    STR_CHAT_OPTIONS = 'Chat options';
    STR_CHAT_HIGHLIGHT_STREAMER_MSG = 'Highlight messages from the streamer (Dark pink background)';
    STR_CHAT_HIGHLIGHT_MOD_MSG = 'Highlight messages from moderators (Dark cyan background)';
    STR_CHAT_HIGHLIGHT_REDEEMED = 'Highlight reward messages (Purple background message only)';
    STR_CHAT_HIGHLIGHT_FIRST = 'Highlight First-Time Chatter (Dark pink background)';
    STR_CHAT_HIGHLIGHT_STREAMER = "Highlight @streamer messages (Dark red background, the '@' is blue)";
    STR_CHAT_HIGHLIGHT_USER = "Highlight your @username messages (Dark Green background, the '@' is blue)";
    STR_CHAT_HIGHLIGHT_USER_SEND = 'Highlight your sent messages (Dark Green background)';
    STR_CHAT_SHOW_SUB = 'Show sub messages in chat (Dark orange background)';
    STR_CHAT_HIGHLIGHT_BIT = 'Highlight bits messages (Dark Yellow background)';
    STR_CHAT_HIGHLIGHT_ACTIONS = 'Show Action messages (usually from stream bots)';
    STR_CHAT_HIGHLIGHT_ACTIONS_SUMMARY =
        "These messages are usually equal to sub messages, but sent via a stream bot, so if you have 'Show sub ...' enabled, it's redundant.";
    STR_CHAT_INDIVIDUAL_BACKGROUND = 'Background color difference between individual messages';
    STR_CHAT_INDIVIDUAL_BACKGROUND_SUMMARY =
        "Modes are 'disable', 'enable' (auto), Bright, or Darker. In auto mode, messages alternate between darker and lighter accents if the chat is above the stream; otherwise, the background is bright.";
    STR_CHAT_INDIVIDUAL_LINE = 'Insert a line to separate individual chat messages';
    STR_CHAT_LINE_ANIMATION = 'Animated scrolling when adding a new chat message';
    STR_CHAT_LOGGING = 'Logging in the chat with the current user';
    STR_CHAT_LOGGING_SUMMARY =
        "When an authorization key is provided, the app logs into chat as the current user unless chat is disabled in the player's controls. If this is net to NO, it logs in anonymously, allowing messages but hiding bans and ROOMSTATE.";
    STR_CHAT_BOTS = 'Block bots and bot commands (!command) from show in chat';
    STR_CHAT_TIMESTAMP = 'Show message timestamp';
    STR_CHAT_USER_NOTICE = 'Display chat user notification warning';
    STR_CHAT_USER_NOTICE_SUMMARY =
        'Show an on-screen warning when the chat receives an indirect user notification. Eg.: Chat: This room is now in emote-only mode.';
    STR_CHAT_NICK_COLOR = 'Readable nick colors';
    STR_CHAT_NICK_COLOR_SUMMARY =
        "Instead of using the default nick color that sometimes can't be readable on a dark background, use a custom easily visible color.";
    STR_CHAT_CLEAR_MSG = 'Clear chat, delete user messages';
    STR_CHAT_SHOW_BADGES = 'Show user badges (excluding the ones below)';
    STR_CHAT_SHOW_BADGES_MOD = 'Show Moderator badges';
    STR_CHAT_SHOW_BADGES_VIP = 'Show VIP badges';
    STR_CHAT_SHOW_BADGES_SHARED = 'Show Shared chat badges';
    STR_CHAT_MESSAGE_DELETED = 'This single user message was requested to be deleted';
    STR_CHAT_MESSAGE_DELETED_ALL = 'All messages from this user were requested to be deleted';
    STR_CHAT_MESSAGE_DELETED_TIMEOUT = ", they've been timed out for";
    STR_CHAT_CLEAR_MSG_SUMMARY =
        'Delete messages from specific users (e.g., after a timeout or ban). If enabled, messages are removed; otherwise, only the background changes to blue.';
    STR_OPEN_HOST_SETTINGS = 'Always open the hosted live at the end of the stream if available';
    STR_ALWAYS_STAY = 'Always stay with the player opened after a live ends';
    STR_PING_WARNING = "Show 'Ping to Twitch fail' warning";
    STR_PING_WARNING_SUMMARY =
        'The app constantly checks the connection with Twitch via a ping. If it fails too many times, a warning will show. If you believe this warning is showing unintentionally, set this option to NO.';
    STR_KEY_UP_TIMEOUT = 'Key hold timeout (in milliseconds)';
    STR_KEY_UP_TIMEOUT_SUMMARY =
        'How long you need to hold a key for until a hold action happens. Actions such as refresh the screen, show thumbnails options etc.';
    STR_CURRENT_THUMB_STYLE = 'Current focus style';
    STR_NEW_THUMB_STYLE = 'New focus style';
    STR_COLOR_STYLE_TEXT = "Press up/down to select an option, press return to exit this, press enter on 'Apply changes' to confirm before exiting.";
    STR_SHADOWS = 'Shadows';
    STR_SHADOWS_NONE = 'None';
    STR_SHADOWS_WHITE = 'White';
    STR_SHADOWS_GRAY = 'Gray';
    STR_SHADOWS_BLACK = 'Black';
    STR_COLORS = 'Colors';
    STR_RESULT = 'Result';
    STR_APPLY = 'Apply changes';
    STR_COLOR_TYPE = 'Color type';
    STR_STYLES = 'Styles';
    STR_ENTER = 'Press enter';
    STR_COLOR_ARRAY = 'Background,Text,Border,Watched progress bar';
    STR_STYLES_ARRAY = 'Default,Custom,White,Grey,Red,Orange,Yellow,Green,Blue,Purple,Pink';
    STR_ENTER_RGB = STR_ENTER + ' to accept RGB change';
    STR_THUMB_STYLE = 'Selected thumbnail style';
    STR_OPEN_EXTERNAL_PLAYER = 'Open in an external player';
    STR_CHAT_SIDE_ARRAY = ['Left', 'Right'];
    STR_CHAT_BASE_ARRAY = ['Bottom right', 'Center right', 'Top right', 'Center top', 'Top left', 'Center left', 'Bottom left', 'Center bottom'];
    STR_CHAT_100_ARRAY = ['Right', 'Center', 'Left'];
    STR_NOTIFICATION_POS = 'Notification position on the screen';
    STR_NOTIFICATION_POS_ARRAY = ['Top right', 'Top center', 'Top left', 'Bottom left', 'Bottom center', 'Bottom right'];
    STR_LOWLATENCY_ARRAY = [STR_DISABLE, 'Normal mode, may cause re-buffers', 'Lowest mode, may cause even more re-buffers'];
    STR_LOWLATENCY_ENABLE_ARRAY = [STR_LOW_LATENCY + ' - ' + STR_DISABLED, STR_LOW_LATENCY + ' - Normal mode', STR_LOW_LATENCY + ' - Lowest mode'];
    STR_VOD_SEEK = 'VOD fast backward/forward controls';
    STR_VOD_SEEK_SUMMARY =
        'Controls how fast the backwards/forward steps will work. When clicking and holding left/right, the step time will increase. After the increase timeout has passed, it will increase up to the maximum step time. Then, after releasing the key, and not clicking for one second, the step time will reset back to the minimum step time.<br><br>Pressing up will overwrite the mim/max value, allowing you to go through all the possible steps and lock the value until the progress bar is dismissed.<br><br>Doing single-clicks without holding the key will not increase the time.<br><br>These options only work with VODs. For clips, the step is always 1 second.';
    STR_VOD_SEEK_MIN = 'Minimum (starting) step time';
    STR_VOD_SEEK_MAX = 'Maximum step time';
    STR_VOD_SEEK_TIME = 'Increase timeout after holding for';
    STR_UP_LOCKED = 'press up to lock the step value';
    STR_LOCKED = 'locked press up to change';
    STR_IN_CHAT = 'In Chat';
    STR_IN_SHARED_CHAT = 'In Shared Chat';
    STR_SHOW_IN_CHAT = 'Show total logged in users on top of the chat or viewers';
    STR_SHOW_IN_CHAT_SUMMARY =
        'This helps identify if the offline chat has active users and shows the difference between total viewers and chat users.';
    STR_SHOW_IN_CHAT_VIEWERS = 'Show viewers';
    STR_SHOW_IN_CHAT_CHATTERS = 'Show chatters';
    STR_PLAYED = 'Played';
    STR_CHAPTERS = 'Chapters';
    STR_FROM_SIMPLE = 'from';
    STR_HIDE_MAIN_CLOCK = 'Hide main screen clock';
    STR_HIDE_PLAYER_CLOCK = 'Hide player clock';
    STR_HIDE_MAIN_SCREEN_TITLE = 'Hide main screen title';
    STR_HIDE_MAIN_SCREEN_TITLE_SUMMARY = 'The center title, lives, clips, settings etc ...';
    STR_HIDE_ETC_HELP_INFO = 'Hide on-screen navigation tips';
    STR_HIDE_ETC_HELP_INFO_SUMMARY = "Navigation tips, such as 'Hold a key for an action' and related.";
    STR_INACTIVE_SETTINGS = 'Automatically minimize the app when inactive for';
    STR_INACTIVE_SETTINGS_SUMMARY =
        'Prevent the app from keep running when no one is watching it. A warning will show up, giving the user 15 seconds to press any key to prevent the minimizing.';
    STR_INACTIVE_WARNING = 'The app will auto minimize due to inactivity in<br><br>%x<br><br>Press any key to cancel';
    STR_REMAINING = 'Remaining:';
    STR_PLAYER_INFO_VISIBILITY = 'Player status visibility';
    STR_PREVIEW_SET = 'Preview settings';
    STR_PREVIEW_SHOW = 'Show preview';
    STR_PREVIEW_SIZE_CONTROLS = 'Preview size';
    STR_OLED_BURN_IN = 'OLED Burn in protection';
    STR_OLED_BURN_IN_SUMMARY =
        'When this is enabled the screen will fully turn black for 50 ms once every 20 minutes. Only needed for devices with OLED displays that have issues of burn-ins.';
    STR_AS = 'as';
    STR_MILLISECONDS = 'milliseconds';
    STR_HOUR = 'hour';
    STR_HOURS = 'hours';
    STR_RIGHT = 'Right';
    STR_LEFT = 'Left';
    STR_BOTTOM = 'Bottom';
    STR_TOP = 'Top';
    STR_AVG = 'Avg';
    STR_OFFSET = 'Offset';

    STR_HISTORY_EMPTY_CONTENT = 'The app history shows what you have watched in the app only if history is enabled';
    STR_PREVIEW = 'the preview';

    STR_EMBED = 'Embed player ';
    STR_CLICK_EXIT = 'Click here to exit the player';
    STR_GO_FULL = 'Full screen';
    STR_GO_FULL_HELP = 'Click, press 9 or F11';
    STR_NOT_SUPPORT_BROWSER = 'This is not supported on a browser';

    STR_WARNING_BROWSER = 'Browser warning';
    STR_WARNING_BROWSER_SUMMARY =
        'This app is designed to be used mainly on TVs, the support for other devices is limited. You can control the app using a mouse but it works better using the keyboard keys up, down, left, right, enter and return controller (ESC works as a return).';
    STR_THUMB_OPTIONS_CLICK = 'Click twice above an action (to open or apply it), click outside the dialog to exit without applying';
    STR_CLOSE_THIS_BROWSER = 'Press return, enter or mouse click outside to close this';

    STR_DISABLE_EMBED = 'Enable Live and Vod Twitch player';
    STR_DISABLE_EMBED_SUMMARY =
        'This is only needed to disable if you want to see the Android player to check its strings and layout for testing proposes';

    STR_SPECIAL_FEATURE = 'Use the keyboard for this feature';
    STR_FAIL_VOD_INFO = 'Fail to load VOD info';

    STR_PROXY_DONATE_SUMMARY = 'If you wanna know more or thanks the proxy server maintainer use the link:';

    STR_TTV_LOL = 'TTV LOL';
    STR_K_TWITCH = 'K-Twitch-Bypass';
    STR_T1080 = 'T1080';

    STR_CUSTOM_PROXY = 'Custom Proxy';
    STR_CUSTOM_PROXY_SUMMARY = 'Use a custom proxy server URL, press enter to edit the URL';
    STR_CUSTOM_PROXY_URL = 'Custom Proxy URL';
    STR_CUSTOM_PROXY_URL_PROMPT = 'Enter the custom proxy URL (the URL must end with /):';
    STR_CUSTOM_PROXY_HAS_TOKEN = 'Custom proxy has token';
    STR_CUSTOM_PROXY_HAS_TOKEN_SUMMARY =
        'If the proxy URL already includes the token, disable this option so the token is not added again';
    STR_CUSTOM_PROXY_HAS_PARAMETER = 'Custom proxy has parameters';
    STR_CUSTOM_PROXY_HAS_PARAMETER_SUMMARY =
        'If the proxy URL already includes the parameters, enable this option so the parameters are appended as a query string';

    STR_PROXY_TIMEOUT = 'Proxy timeout (time in seconds)';
    STR_PROXY_TIMEOUT_SUMMARY =
        'If the proxy server is out this will be the time that will take to "give up" on the connection and fallback to default Twitch implementation';

    PROXY_SERVICE = 'Proxy: ';
    PROXY_SERVICE_STATUS = 'Enabled and working';
    PROXY_SERVICE_OFF = 'Disabled in settings';
    PROXY_SERVICE_FAIL = 'Not working, fail %x times';

    PROXY_SETTINGS = 'Proxy Settings (Internet censorship and related proxy)';
    PROXY_SETTINGS_SUMMARY =
        'Only one proxy can be enable, enables proxy server to get stream links from a different server, that may allow you to see content that is forbidden on yours region and avoid ads, disable this if you have any live stream issue too many or longer buffers, freezes or slow connection that may cause the stream quality to drop.';
    SEEK_PREVIEW = 'Seek Preview';
    SEEK_PREVIEW_SUMMARY =
        "Allows to control the VOD seek preview image that shows when rewind or fast forward, seek preview isn't available to all VODs.";
    SEEK_PREVIEW_SINGLE = 'Single image';
    SEEK_PREVIEW_CAROUSEL = 'Carousel of images';

    OPEN_NEW_ISSUE = '(Click New issue)';

    STR_CONFIRM = 'Confirm';

    STR_MATURE_NO_CHANGES = 'No changes to mature content due to missing password';
    STR_MATURE_PROTECT = 'Protect mature changes with a password';
    STR_MATURE_HELP_SET_PASS = 'Set an password and click Confirm, exit will reset the mature settings';
    STR_MATURE_HELP_CHECK_PASS = 'Enter the saved password and click Confirm, exit will reset the mature settings';

    STR_MATURE_DISABLED = 'Mature content is disabled';
    STR_ENABLE_MATURE = 'Mature content';
    STR_ENABLE_MATURE_SUMMARY =
        'When disabled the app will block all content marked as mature including followed content, that includes lives marked as mature, and all content from clip and VOD sections';

    STR_SCREEN_OFF = 'Screen off (Audio only)';

    STR_UNBLOCK_CHANNEL = 'Unblock channel';
    STR_UNBLOCK_GAME = 'Unblock game';
    STR_BLOCK_CHANNEL = 'Block channel';
    STR_BLOCK_GAME = 'Block game';
    STR_BLOCK_NO_USER = 'Add a user first before being able to block';
    STR_BLOCK_NO_CHANNEL = "Can't get the channel for this";
    STR_BLOCK_OVERWRITE = 'Show blocked';
    STR_BLOCK_SORT_DATE = 'Sorted by blocked date';
    STR_BLOCK_SORT_NAME = 'Sorted by name A to Z';
    STR_BLOCK_EMPTY_CONTENT = 'There is no blocked content of this type';

    STR_NO_TOKEN_WARNING = 'Without adding a user the app, may fail to load the content, this is a Twitch API limitation';
    STR_NO_TOKEN_WARNING_429 = 'The app is failing to load the content due to a Twitch API limitation, to fix this add a user.';

    STR_ADD_USER_TEXT = 'Visit %site on another device and enter the code: %code';
    STR_ADD_USER_TEXT_COUNTER = 'Checking access confirmation in %d...';
    STR_ADD_USER_TEXT_COUNTER_NOW = 'Checking now!';
    STR_ADD_ERROR = "Can't access the add user service";
    STR_USER_TOKEN_ERROR = 'Lost access to current user, please revise the user section';

    STR_WRONG_PASS = 'Wrong password!';
    STR_PASS_MATURE_ENABLED = 'Mature content is enabled, old password deleted';

    STR_PLAYER_EXTRA_CODEC = 'Enhanced Broadcasting HEVC, AV1, 1440p 4k support';
    STR_PLAYER_EXTRA_CODEC_SUMMARY = 'Most streams use AVC (H.264) up to 1080p60; HEVC/AV1 enable 1440p, 4K, and 60+fps where available.';

    STR_PLAYER_EXTRA_CODEC_SUMMARY1 =
        'This feature only works for logged-in users. Not all streams are supported — it depends on the streamer enabling it and whether Twitch provides it in your region.';

    STR_PLAYER_EXTRA_CODEC_SUMMARY_EXTRA = 'The app checks if your device supports HEVC or AV1 for higher-quality streams.';

    STR_PLAYER_EXTRA_CODEC_SUMMARY_EXTRA2 = 'Without device support, playback will be limited and may not work for enhanced streams.';

    STR_PLAYER_CODEC_AV1 = 'AV1';
    STR_PLAYER_CODEC_HEVC = 'HEVC';

    STR_PLAYER_CODEC_SUPPORTED = 'device supported';
    STR_PLAYER_CODEC_NOT_SUPPORTED = 'Device Not supported! Enabling this codec can cause playback errors.';

    STR_PLAYER_EXTRA_CODEC_SUMMARY_EXTRA3 = 'To better understand the device capability check the settings option: ';

    STR_BLOCKED_CODEC = 'Codec capability & Blocked codecs';
    STR_BLOCKED_CODEC_SUMMARY = 'List used codec capabilities and allow blocking codecs from being used.';

    STR_CODEC_DIALOG_SUMMARY_1 = 'This section lists all device-supported codec types AVC H.264, HEVC H.265, and AV1  used by this app.';

    STR_CODEC_DIALOG_SUMMARY_2 =
        'Software codecs (OMX.google) are disabled by default if a hardware codec is available, if you have a playback problem try to disable the software codec and enable the hardware or vice versa (A constant accumulation of skipped frames is indicative of a codec issue).';

    STR_CODEC_DIALOG_SUMMARY_3 = 'At least one codec of each type must be enabled at all times.';

    STR_SPEED_ADJUST = 'Catch-up with low latency';
    STR_SPEED_ADJUST_SUMMARY =
        'When low latency is enabled, auto-adjust the latency if it is off the expected target, by slowing or speeding the stream by 1%, the speed change can cause minor audio noise when the latency is being adjusted.';

    STR_SW_CODEC = 'Software codec';
    STR_HW_CODEC = 'Hardware codec';

    STR_LOAD_ALL_LANG = 'Auto Switch Content to "All" language';
    STR_LOAD_ALL_LANG_SUMMARY =
        'Auto Switch to All language when current language has no content, only applies to the no content screen and to only some screens (Games and Front page)';
    STR_LOAD_ALL_LANG_WARNING = STR_LOAD_ALL_LANG + ' due to empty content';

    STR_DISABLE_SHARED_CHAT = 'Disable shared chat';
    STR_DISABLE_SHARED_CHAT_SUMMARY = 'If set to yes will only show chat messages from the stream you open';

    STR_BACKUP_ACCOUNT_REMOVE = 'Remove Google Drive account';
    STR_BACKUP_ACCOUNT_ADD = 'Add Google Drive account for backup';
    STR_BACKUP_ACCOUNT_ADD_SUMMARY = 'To restore a backup, add an account and the app will show you available restore options.';
    STR_BACKUP_ACCOUNT_DIALOG_TITLE = 'Add Google drive account';

    STR_BACKUP_ACCOUNT_DIALOG_BODY = 'Retrieving API information please wait...';
    STR_BACKUP_ACCOUNT_DIALOG_CODE_FAIL = 'Access denied';
    STR_BACKUP_ACCOUNT_DIALOG_CODE_SUCCESS = 'Access success, Please wait while the app verifies...';

    STR_BACKUP_ACCOUNT_DIALOG_CODE_SUCCESS_END = 'The app will restore and close this dialog in a few';
    STR_BACKUP_NO_BACKUP_FOUND = 'No previously made backup found, backup created with success';
    STR_BACKUP_ACCOUNT_REFRESH_ERROR = 'Lost access the Backup and Sync account, backup account removed!';

    STR_BACKUP_SIZE = 'Backup size:';
    STR_BACKUP_NAME = 'Backup name:';
    STR_BACKUP_SYNC = 'Sync, Backup and Restore';
    STR_BACKUP_SYNC_SUMMARY =
        'The app will be able to view, create, edit, and delete only the specific Google Drive files it creates, it will NOT be able to view, modify, or delete any other files in your Google Drive.' +
        '<br><br>' +
        'It will also be able to read your email address and profile image to display the currently active account, This information will only be displayed and will NOT be modified.';

    STR_BACKUP_USER_INFO = '(User info: Users, history, blocked, and settings)';

    STR_BACKUP_SYNC_USER = 'Sync users';
    STR_BACKUP_SYNC_HISTORY = "Sync users' history and blocked list.";
    STR_BACKUP_SYNC_SETTINGS = 'Sync settings';
    STR_BACKUP_RESTORE_USER = 'Restore users';
    STR_BACKUP_RESTORE_HISTORY = "Restore users' history and blocked list.";
    STR_BACKUP_RESTORE_SETTINGS = 'Restore settings';
    STR_BACKUP_RESTORE_SUMMARY = 'If you experience issues after restoring, try clearing the app data and restoring with one option skipped.';

    STR_BACKUP_SYNC_SETTINGS_SUMMARY =
        'The backup has only one set of unified settings for all your devices. Any changes you make will be applied on your other devices the next time you open the app.';
    STR_BACKUP_SYNC_RESTORE = 'Backup found';
    STR_BACKUP_SYNC_RESTORE_SUMMARY = 'Backup found. Select items to restore, then press Return or Enter to confirm.';
    STR_BACKUP_SYNC_RESTORE_SUCCESS = 'Restore success!';
    STR_BACKUP_RESTORE_FAIL = 'Fail to restore backup';

    STR_BACKUP_ENABLE = 'Backup enable';
    STR_BACKUP_ENABLE_SUMMARY = 'If set to YES the app will keep a backup of all user info ' + STR_BACKUP_USER_INFO;

    STR_BACKUP_SYNC_ENABLE = 'Sync across devices';
    STR_BACKUP_SYNC_ENABLE_SUMMARY =
        "Enabling this will add a slight delay to the application's startup process, and is unnecessary if you are using the app in a single device. The app will sync all enabled options below between this device and others using the same Google Drive account. To switch devices and continue watching seamlessly, minimize the app on the current device by pressing the Home key. Then, make sure the app is fully closed on the other device before opening it.";

    STR_EXPORT_LOGS = 'Export App Logs';
    STR_PROXY_LOGS_EMPTY = 'No logs to export';

    // Spanish overrides

    // This is a false/true var change if day comes first in your language eg (27/12/2010) day 27 month 12 year 2010
    //Then copy this and set it to true, if doesn't don't copy it
    Main_IsDayFirst = false;

    // This is the size of side pannel a adjustments may be needed here so it can fit all words in the horizontal axis
    // If it need ajustment or yours language just copy the bellow line and change it value until it does
    Sidepannel_MoveldefaultMargin = 17;

    //Below are variables to translate
    STR_KEY_UP_DOWN = 'PG Arriba/Abajo';

    STR_REFRESH = 'Actualizar';
    STR_SEARCH = 'Buscar';
    STR_SETTINGS = 'Configuración';
    STR_CONTROLS = 'Controles';
    STR_ABOUT = 'Acerca de';
    STR_HIDE = 'Ocultar';
    STR_SEARCH_EMPTY = 'El texto que ingresaste está vacío.';
    STR_SEARCH_RESULT_EMPTY = 'El resultado de la búsqueda está vacío.';
    STR_SWITCH = 'Cambiar de pantalla';
    STR_SWITCH_USER = 'Cambiar pantalla de usuario';
    STR_SWITCH_VOD = 'Cambiar: Vods o Highlights';
    STR_SWITCH_CLIP = 'Cambiar: Periodo (24 h, 7 días, 30 días, todos)';
    STR_GO_TO = 'Ir a la pantalla';
    STR_USER = 'Usuario';
    STR_LIVE = 'En directo';
    STR_GAMES = 'Juegos';
    STR_PLAYING = 'Jugando';
    STR_FOR = 'para';
    STR_WATCHING = 'Viendo hace';
    STR_WAITING = 'Tiempo de espera';
    STR_SINCE = 'Desde';

    STR_PLACEHOLDER_SEARCH = 'Escriba su búsqueda ...';
    STR_PLACEHOLDER_OAUTH = 'Escriba su clave de autorización...';
    STR_PLACEHOLDER_USER = 'Escriba su nombre de usuario...';
    STR_PLACEHOLDER_PRESS = 'Presione la tecla Enter o Seleccionar para,';
    STR_CHANNELS = 'Canales';
    STR_CHANNEL = 'Canal';
    STR_GOBACK_START = 'Volver a la pantalla anterior: tecla de retorno';
    STR_IS_OFFLINE = 'ha terminado';
    STR_CHECK_HOST = ', comprobación de host';
    STR_IS_SUB_ONLY = 'Este video solo está disponible para suscriptores.';
    STR_IS_SUB_ONLY_ERROR = 'es contenido solo para suscriptores.';
    STR_REFRESH_PROBLEM = 'La conexión falló, no se pudo cargar el contenido. Presiona actualizar para volver a intentarlo';
    STR_NO = 'No';
    STR_FOR_THIS = 'for this';
    STR_PLAYER_PROBLEM = 'La conexión falló, no se pudo cargar el contenido de video saliendo...';
    STR_VODS = 'Vods';
    STR_HIGHLIGHTS = 'Destacados';
    STR_CLIPS = 'Clips';
    STR_CONTENT = 'Contenido';
    STR_STREAM_ON = 'Transmitido';
    STR_DURATION = 'Duración';
    STR_VIEWS = 'Vistas';
    STR_VIEWER = 'Espectadores';
    STR_EXIT_AGAIN = 'Haga clic de nuevo para salir!';
    STR_EXIT_AGAIN_PICTURE = 'Pulse de nuevo para salir de Imagen en Imagen!';
    STR_EXIT_AGAIN_MULTI = 'Pulse de nuevo para salir de MultiStream!';
    STR_EXIT_MESSAGE = '¿Quieres salir del Cliente SmartTV para Twitch?';
    STR_EXIT = 'Salir';
    STR_CHANGELOG = 'Cambios';
    STR_FULL_CHANGELOG = 'Registro de cambios completo';
    STR_CHANGELOG_SUMMARY = 'Estos son sólo los últimos cambios, para leer los cambios completos consulte el siguiente enlace:';
    STR_UPDATE = 'Haga clic para actualizar';
    STR_UPDATE_CHECK = 'Buscar actualizaciones';
    STR_UPDATE_MENU = 'Actualizar';
    STR_UPDATE_CHECKING = 'Buscando actualizaciones...';
    STR_UPDATE_CHECKING_FAIL = 'Error de comprobación de actualización';
    STR_NO_UPDATES = 'La aplicación está actualizada';
    //STR_UPDATE_CHANGELOG = 'Actualización & Cambios';
    STR_UPDATE_LATEST = 'Último cambio:';
    STR_UPDATE_FAIL = 'El proceso de actualización ha fallado, por favor, inténtelo manualmente!';
    STR_UPDATE_FAIL_DOWNLOAD = 'El proceso de actualización no logra descargar el APK, por favor inténtelo manualmente!';
    STR_UPDATE_AVAILABLE = 'Actualización de Apk disponible';
    STR_WEB_UPDATE_AVAILABLE = 'Actualización Web disponible';
    STR_UPDATE_CHECK_SIDE = ', comprobar en el panel lateral';
    STR_UPDATE_LAST_CHECK = 'Última comprobación:';
    STR_UPDATE_OPT = 'Opciones de actualización';
    STR_UPDATE_CHECK_FOR = 'Buscar actualizaciones en segundo plano';
    STR_UPDATE_SHOW = 'Mostrar el diálogo de actualizaciones cuando éstas están disponibles';
    STR_UPDATE_SHOW_ARRAY = ['Si', 'Sólo un mensaje de brindis', 'No'];
    STR_UPDATE_START = 'El proceso de actualización ha comenzado, esto puede tardar unos segundos, por favor espere!';
    STR_UPDATE_PLAY = 'Si Play Store no muestra la actualización inténtalo de nuevo después de unos minutos!';
    STR_UPDATE_ERROR = 'Necesitas la versión 3.0.303 o superior del APK para poder usar esto, por favor actualiza de la forma antigua';
    STR_UPDATE_WARNING_OK = 'Aplicación actualizada OK';
    STR_CLOSE = 'Cerrar';
    STR_MINIMIZE = 'Minimizar';
    STR_CANCEL = 'Cancelar';

    STR_LIVE_CHANNELS = 'Canales en directo';
    STR_LIVE_HOSTS = 'Hosts';
    STR_LIVE_GAMES = 'Juegos en Directo';
    STR_USER_CHANNEL = 'Canales seguidos';
    STR_USER_MY_CHANNEL = 'Mi canal';
    STR_USER_ADD = 'Agregar usuario';
    STR_USER_REMOVE = 'Remover usuario';
    STR_USER_ERROR = 'El usuario no existe';
    STR_USER_HOSTING = 'hosteando';
    STR_USER_SET = 'ya está configurado';
    STR_USER_MAKE_ONE = 'Cambiar a';
    STR_USER_NUMBER_ONE = 'El primer usuario puede seguir (al proporcionar una clave) y ver los canales en directo fuera de la pantalla del usuario';
    STR_ADD_USER_SH = 'Añade un usuario de Twitch para mostrar el contenido de los canales seguidos aquí';
    STR_CLIP_DAY = '24h';
    STR_CLIP_WEEK = '7d';
    STR_CLIP_MONTH = '30d';
    STR_CLIP_ALL = 'todo';
    STR_JUMP_TIME = 'Saltar';
    STR_JUMP_T0 = 'a';
    STR_JUMP_CANCEL = 'Salto cancelado';
    STR_JUMP_TIME_BIG = ', tiempo de salto mayor que la duración';
    STR_SEC = 'Seg';
    STR_MIN = 'Min';
    STR_MS = 'Ms';
    STR_HR = 'Hr';
    STR_SOURCE = 'Fuente';
    STR_TWITCH_TV = 'TwitchPlus';
    STR_CLOSE_THIS = 'Presione Regresar o Enter para cerrar este.';
    STR_CLOSE_THIS2 = 'Presione regresar para cerrar esto.';
    STR_CLOSE_THIS3 = 'Presione volver para mostrar el cuadro de diálogo de actualización o enter para cerrar este.';
    STR_PLAYER = 'Relacionado al Reproductor:';
    STR_CHAT = 'Relacionado al Chat:';
    STR_CHAT_SHOW = 'Mostrar chat';
    STR_CURRENT_VERSION = 'Versión actual instalada';
    STR_LATEST_VERSION = 'última versión disponible';
    STR_CONTROLS_MAIN_2 =
        'Reproduce un vídeo: Navega con el pad direccional (arriba/abajo/izquierda/derecha), pulsa enter o las teclas multimedia de reproducir/pausa o ver pista o 1 tecla';
    STR_CONTROLS_MAIN_3 = 'Actualizar el contenido de la pantalla:';
    STR_CONTROLS_MAIN_4 = 'Salir de la aplicación: desde el panel lateral haga clic en salir';
    STR_CONTROLS_MAIN_5 = 'Forzar el cierre de la aplicación: Mantenga la tecla de retorno hasta que se cierre automáticamente';
    STR_CONTROLS_MAIN_6 = 'Cambiar de pantalla: tecla de retorno y luego D-Pad arriba/abajo o' + STR_KEY_UP_DOWN + STR_KEY_MEDIA_FF;
    STR_CONTROLS_MAIN_10 =
        'Inicie una búsqueda: desde el panel lateral haga clic en buscar, escribiendo la búsqueda pulse la tecla Enter en el teclado virtual y elija una opción de búsqueda';
    STR_CONTROLS_MAIN_14 = 'Acerca de esta aplicación: en el panel lateral haga clic en Acerca de';
    STR_ABOUT_INFO_1 = 'Se trata de un cliente de Twitch para Android TV, liberado de forma gratuita para todo aquel que quiera utilizarlo';
    STR_ABOUT_INFO_2_SOURCE = 'Esta versión de la aplicación es sólo de prueba en el navegador!';
    STR_ABOUT_INFO_3 = 'Información de contacto:';
    STR_ABOUT_INFO_4 = 'Esta es una aplicación de código abierto licenciada bajo la Licencia Pública General GNU v3.0, consúltela en GitHub';
    STR_ABOUT_INFO_6 = 'Esta aplicación utiliza las siguientes dependencias:';

    STR_CONTROLS_PLAY_14 =
        'Chat y vídeo (lado a lado): tecla 2 o tecla multimedia avance rápido, también cambia entre los modos Picture in Picture y 50/50';
    STR_F_DISABLE_CHAT = 'Forzar deshabilitar el chat';
    STR_OAUTH_IN =
        'Añadir una clave permite que la aplicación acceda al chat usando tu usuario para enviar mensajes y obtener tu lista de emote (te permite obtener sub dones para el chat), seguir/deshacer canales y acceder a algunos contenidos de los usuarios más rápidamente<br><br>Añadir una clave no es exigente y puede hacerse en cualquier momento posterior<br><br>En caso de duda lee este enlace:<br><br>%x<br><br>Para algunos dispositivos es necesario un ratón para completar la acción de autorización ya que puede ser necesario pulsar manualmente un botón para confirmar.<br><br>Añadir clave para';
    STR_USER_CODE = 'Añadir clave de autorización';
    STR_USER_CODE_OK = 'Clave añadida OK';
    STR_KEY_BAD = 'La prueba de la llave ha fallado, hay que añadir una nueva';
    STR_OAUTH_WRONG = 'Intenta añadir una clave para el usuario';
    STR_OAUTH_WRONG2 = 'pero esta clave es para el usuario';
    STR_FOLLOWING = 'Siguiendo';
    STR_FOLLOW = 'Seguir';
    STR_IS_SUB_NOOAUTH = 'Y si no has añadido una clave de autorización, la aplicación no puede comprobar el estado de tu sub..';
    STR_IS_SUB_NOT_SUB = 'Y no eres un sub de este canal';

    STR_OAUTH_FAIL = 'Fallo en la comprobación de la autorización con la clave del proveedor, por favor, compruebe y vuelva a intentarlo';
    STR_OAUTH_FAIL_USER = 'La clave añadida no pertenece al usuario';
    STR_NOKEY = 'Ningún usuario';
    STR_NOKEY_WARN = 'Establecer un usuario y una clave de autorización para poder seguir o dejar de seguir';
    STR_NOKUSER_WARN = 'Añade primero un usuario';
    STR_RESET = 'Reinicie el';
    STR_CLIP = 'Clip';
    STR_CHANNEL_CONT = 'Contenido del canal';

    STR_FOLLOWERS = 'Seguidores';
    STR_CANT_FOLLOW = ', No se puede seguir o dejar de seguir';
    STR_GAME_CONT = 'Contenido del juego';
    STR_YES = 'Si';

    STR_GUIDE = 'Mantenga pulsado enter';
    STR_MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dec'];
    STR_DAYS = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];

    STR_VIDEOS = 'Vídeos';
    STR_REPLAY = 'Repetición';
    STR_STREAM_END = 'saliendo en';
    STR_STREAM_END_EXIT = 'pulse "Retorno" para salir';
    STR_CREATED_AT = 'Creado';

    STR_SHOW_ISLIVE_WARNING = 'Mostrar Advertencia de "Streamer en directo"';
    STR_SHOW_ISLIVE_WARNING_SUMMARY =
        'Al ver un clip o un VOD, la aplicación puede comprobar si ese streamer está en directo, si esto está configurado como SÍ, se mostrará una advertencia, para abrir el directo sólo tienes que utilizar la opción de controles inferiores del reproductor';

    STR_STAY_OPEN = 'Permanecer en el stream';

    STR_STAY_CHECK_LAST = 'Último resultado:';
    STR_STAY_CHECKING = 'Comprobando si la transmisión está en vivo...';
    STR_IS_NOW = 'es ahora';

    STR_SETTINGS_BUFFER_SIZE = 'Tamaño del buffer de inicio:';
    STR_SETTINGS_BUFFER_SIZE_SUMMARY =
        'Cuánto se necesita para almacenar en el buffer antes de comenzar la reproducción, esto no está relacionado con el tamaño máximo que puede alcanzar el buffer (el tamaño máximo del buffer se basa en el tamaño de la RAM del dispositivo), un valor más bajo aquí hará que la reproducción comience antes y eso es siempre recomendable. Cambiar este valor a un valor más grande en la mayoría de los casos no causará ninguna mejora pero sí contratiempos';
    STR_SETTINGS_BUFFER_LIVE = 'Buffer inicial de Streams en directo';
    STR_SETTINGS_BUFFER_VOD = 'Buffer inicial de Vídeos (Emisiones pasadas y destacados)';
    STR_SETTINGS_BUFFER_CLIP = 'Buffer inicial de Clips';
    STR_SETTINGS_LANG = 'Idioma';

    STR_CHAT_SEND_DELAY = 'El mensaje se envía, pero el retraso del chat está activado, el mensaje se mostrará en el chat después';
    STR_CHAT_DELAY = 'Chat: retraso';

    STR_VOD_HISTORY = STR_VOD_HISTORY_BASE + ' VOD?';

    STR_NOKEY_VIDEO_WARN = 'Añadir una clave de autorización de usuario para poder ver los vídeos seguidos';
    STR_SWITCH_TYPE = 'Cambiar: Más recientes o vistas';
    STR_ENABLE = 'Activar';
    STR_ENABLED = 'Activado';
    STR_DISABLE = 'Desactivar';
    STR_DISABLED = 'Desactivado';

    STR_RESTORE_PLAYBACK_WARN = 'La aplicación se cerró durante la reproducción, restaurando la reproducción';
    STR_RESTORE_PLAYBACK = 'Restaurar la reproducción';
    STR_RESTORE_PLAYBACK_SUMMARY =
        'La aplicación guarda lo que estaba reproduciendo en caso de que se cierre involuntariamente, al cambiar de aplicación el sistema puede quedarse sin memoria y cerrarla, en este caso la aplicación restaurará lo que estaba reproduciendo previamente en el siguiente inicio';
    STR_CHAT_FONT = 'Tamaño de la fuente del chat';
    STR_VIDEOS_ANIMATION = 'Las miniaturas animadas del vídeo';

    STR_JUMPING_STEP = 'Paso de salto';
    STR_SECOND = 'segundo';
    STR_SECONDS = 'segundos';
    STR_MINUTE = 'minuto';
    STR_MINUTES = 'minutos';
    STR_CLOCK_OFFSET = 'Desplazamiento del reloj';
    STR_CLOCK_OFFSET_SUMMARY = 'Ajustar el reloj de la aplicación principal en relación con su elección';
    STR_CLOCK_AM_PM = 'Estilo de reloj';
    STR_CLOCK_AM_PM_SUMMARY = 'Elige entre 24H, 12H con AM/PM o 12H sin AM/PM.';
    STR_CONTENT_LANG = 'Idioma del contenido';
    STR_CONTENT_LANG_SUMMARY = 'El idioma del contenido en su pantalla, directo, vods, clips';
    STR_APP_LANG = 'Idioma de la aplicación';
    STR_APP_LANG_SUMMARY = 'El idioma del texto de la aplicación';
    STR_ENTER_TO_OPEN = 'Presione enter para acceder';
    STR_LANG_ALL = 'Todas';

    STR_CHAT_BRIGHTNESS = 'Brillo del fondo del chat';

    STR_PLAY_ALL = 'Reproducir Todo';
    STR_AUTO_PLAY_NEXT = 'Reproducción automática del siguiente clip';
    STR_SIDE_PANEL_BACK_MAIN_MENU = 'Volver al Menú principal';

    STR_HOLD_UP = 'Mantenga pulsado arriba';

    STR_VOD_DIALOG = 'Diálogo de inicio de VOD';
    STR_VOD_DIALOG_SUMMARY =
        'Elija el comportamiento por defecto, cuando reproduzca un VOD si la información está presente en el historial del usuario puede ser reproducido desde donde usted dejó de ver por última vez, si establece esto como "siempre desde el principio" este comportamiento también se aplicará a la vista previa del VOD';
    STR_VOD_DIALOG_START = 'Siempre desde el principio';
    STR_VOD_DIALOG_LAST = 'Siempre desde la última parada';
    STR_VOD_DIALOG_SHOW = 'Pregunte siempre';
    STR_END_DIALOG_OPT = 'Opciones de diálogo en fin de reprodución';
    STR_END_DIALOG_SETTINGS = 'Tiempo de diálogo en fin de reprodución';
    STR_END_DIALOG_SETTINGS_SUMMARY =
        'Cuando un Directo/VOD/Clip termina se muestra un diálogo con la opción de qué hacer a continuación, establezca el tiempo (en segundos) que tardará la opción por defecto en actuar';
    STR_END_DIALOG_DISABLE = 'Disable the timer';
    STR_CHAT_SIZE = 'Tamaño del chat';
    STR_CHAT_POS = 'Posición de chat';
    STR_CHAT_VIDEO_MODE = 'Modo de vídeo';
    STR_CHAT_SIDE_FULL = 'Pantalla completa';

    STR_CHAT_SIDE = 'Lado a lado, video y chat';
    STR_CHAT_5050 = '50/50 y chats';
    STR_SPEED = 'Velocidad';
    STR_QUALITY = 'Calidad';
    STR_NORMAL = 'Normal';
    STR_AUTO = 'Auto';
    STR_VERY_LOW = 'Muy baja';
    STR_LOW = 'Baja';
    STR_HIGH = 'Alta';
    STR_VERY_HIGH = 'Muy alta';
    STR_THUMB_RESOLUTION = 'Calidad de las miniaturas';
    STR_THUMB_RESOLUTION_SUMMARY =
        'Resolución de las miniaturas por defecto para el directo, los vídeos y los juegos (no se puede aplicar a los clips) un valor más bajo ayudará a que la aplicación cargue más rápido pero la miniatura puede verse borrosa';

    STR_PLAYER_BITRATE = 'Calidad automática máxima permitida Resolución/Tasa de bits';
    STR_PLAYER_BITRATE_SUMMARY =
        'Esto se utilizará para evitar retrasos en los dispositivos de gama baja cuando se reproduzcan varios vídeos al mismo tiempo (la mayoría de los dispositivos se retrasarán saltándose fotogramas en esa situación, ya que sólo están hechos para reproducir un único vídeo), también ayuda a limitar el uso del ancho de banda de Internet en caso de que necesites limitarlo, también establece la "Calidad predeterminada del reproductor" en Auto, la resolución/velocidad de transmisión recomendada para todos los reproductores pequeños es 720p/3 Mbps e ilimitada para el reproductor principal o grande para la mayoría de los dispositivos de gama baja';
    STR_PLAYER_BITRATE_SUMMARY_ETC =
        'Diferentes valores aquí para la resolución y la tasa de bits del reproductor principal y del pequeño, puede causar un corto buffering/carga cuando se cambia el reproductor principal en el modo Picture Picture (presionando hacia abajo se cambian los reproductores), para prevenir esto ponga ambos valores iguales a costa de un posible lag, el mejor indicativo de un bitrate demasiado alto es una constante acumulación de cuadros saltados o un constante buffering del stream.';
    STR_PLAYER_MAIN = 'Reproductor principal, reproductor de Picture in Picture o el reproductor principal 50/50';
    STR_PLAYER_RES_SMALL = 'Reproductores pequeños, reproductor pequeño del modo Picture in Picture y todos los reproductores Multistream';
    STR_PLAYER_BITRATE_MAIN = 'Tasa de bits - ' + STR_PLAYER_MAIN;
    STR_PLAYER_BITRATE_SMALL = 'Tasa de bits - ' + STR_PLAYER_RES_SMALL;
    STR_PLAYER_RES_MAIN = 'Resolución - ' + STR_PLAYER_MAIN;
    STR_PLAYER_RES_SMALL = 'Resolución - ' + STR_PLAYER_RES_SMALL;
    STR_BLOCK_RES = 'Resoluciones bloqueadas';
    STR_BLOCK_RES_SUMMARY =
        'Cuando se utiliza la calidad automática es posible bloquear una o más resoluciones para que no se utilicen nunca, esto es utilizable para los dispositivos que se retrasan en la reproducción de una resolución en particular, ya que los clips no se pueden reproducir en modo automático esto también bloqueará la sección automática de esta resolución en un clip.';
    STR_BLOCK_RES_SUMMARY_EXTRA =
        'El usuario puede sobrescribir la selección manualmente durante la reproducción<br><br>XX significa que todas las resoluciones que empiecen por ese valor antes de XX no podrán ser utilizadas, si la resolución está marcada como bloqueada';
    STR_BLOCKED = 'Bloqueada';
    STR_BLOCKED_NOT = 'No Bloqueada';

    STR_AUDIO = 'Audio -';
    STR_DEF_QUALITY = 'Calidad del reproductor por defecto';
    STR_DEF_QUALITY_SUMMARY =
        'Esta opción siempre será respetada cuando se reproduzca un solo video, en el modo de Imagen o Multistream la reproducción necesita usar la calidad Auto, para el por qué es eso, revisa la opción de ajustes "' +
        STR_PLAYER_BITRATE +
        '"';

    STR_PLAYER_INFO_VISIBILITY_ARRAY = ['Cuando la información del reproductor es visible', 'Siempre visible', 'Nunca visible'];
    STR_SINGLE_EXIT = 'Pulsar una sola tecla de retorno';
    STR_SINGLE_EXIT_SUMMARY = 'Salir del reproductor, del modo picture in picture, 50/50 o Multistream con un solo clic de retorno de la tecla';
    STR_NOTIFICATION_OPT = 'Opciones de notificación';
    STR_NOW_LIVE_SHOW = 'Mostrar la notificación "Streamer está en directo" para los canales seguidos';
    STR_TITLE_CHANGE_SHOW = 'Mostrar la notificación "Streamer cambio de título" para los canales seguidos';
    STR_GAME_CHANGE_SHOW = 'Mostrar la notificación "Streamer cambió de juego" para los canales seguidos';
    STR_NOW_LIVE_GAME_SHOW = 'Mostrar la notificación "Juego en directo" para los juegos seguidos';
    STR_NOTIFICATION_BACKGROUND = 'Notificación sobre otras aplicaciones, cuando la aplicación está en segundo plano';
    STR_NOTIFICATION_BACKGROUND_SUMMARY =
        'Para activar esta función, asegúrate de que la aplicación tenga permiso para mostrar notificaciones en la configuración de Android. En dispositivos con Android 11 o versiones posteriores, la app mostrará una notificación simple de una sola línea cuando se ejecute en segundo plano.';
    STR_NOTIFICATION_BACKGROUND_WARNING = '¡Falta el permiso de notificaciones del sistema Android!';
    STR_NOTIFICATION_REPEAT = 'Cuántas veces hay que mostrar la notificación individual';
    STR_NOTIFICATION_REPEAT_SUMMARY =
        'El tiempo de espera de las notificaciones individuales es de unos 3 segundos, y no se puede cambiar porque este tiempo de espera está controlado por el sistema, pero se puede establecer el número de veces que se mostrará la misma notificación';
    STR_NOTIFICATION_SINCE =
        'Evitar que se muestre la notificación "Streamer está en directo" para las transmisiones que están en directo hace más de';
    STR_NOTIFICATION_SINCE_SUMMARY =
        'Esto es útil para evitar que la aplicación muestre una larga lista de notificaciones cuando la aplicación no se utiliza durante algún tiempo, por ejemplo, cuando se apaga el dispositivo o la pantalla está apagada (la aplicación no mostrará notificaciones cuando el dispositivo está encendido pero la pantalla está apagada)';
    STR_GLOBAL_FONT = 'Tamaño de la fuente en la aplicación';
    STR_GLOBAL_FONT_SUMMARY =
        'Esto cambiará el tamaño de todo el texto y la mayoría de los iconos en la aplicación (menos el tamaño de la fuente del chat, porque tiene su propio control), un valor demasiado pequeño puede no ser visible un valor demasiado grande desbordará el soporte de la caja de texto, esa es la forma en que este valor está limitado, cambiar esto refrescará todas las pantallas';
    STR_MAIN_MENU = 'Menú principal';
    STR_USER_MENU = 'Menú de usuario';

    STR_ROUND_IMAGES = 'Imágenes de canales redondeadas';
    STR_ROUND_IMAGES_SUMMARY = 'Como la mayoría de las imágenes de los canales son cuadradas, algunas imágenes pueden no verse bien';
    STR_SCREEN_COUNTER = 'Ocultar Posición/Contador total';
    STR_SCREEN_COUNTER_SUMMARY =
        'Hay un contador de posiciones que informa de la posición actual y del contenido total cargado en las pantallas que tienen contenido jugable, a medida que se desplaza se carga más contenido y el total se actualiza';

    STR_MAIN_USER = 'Usuario principal';
    STR_USER_TOP_LABEL = 'Haga clic en un usuario para ver las opciones';
    STR_USER_EXTRAS = 'Usuario: Cambiar, añadir, llave';
    STR_LOW_LATENCY = 'Baja Latencia';

    STR_LIVE_FEED_SORT = 'Panel lateral o reproductor Clasificación previa';
    STR_LIVE_FEED_SORT_SUMMARY =
        'Ordena el panel lateral en directo y la vista previa del reproductor, en la vista previa esto sólo se aplica al usuario en directo y destacado (todos los que no son historia son base de vistas, la historia es la última vista primero, y vod es la más reciente)';

    STR_APP_ANIMATIONS = 'Activar las animaciones de la aplicación';
    STR_APP_ANIMATIONS_SUMMARY = 'Activa el panel lateral, el desplazamiento y las animaciones relacionadas';
    STR_UI_SETTINGS = 'Personalización de la interfaz, estilo de color, animaciones y otros aspectos';
    STR_GENERAL_CUSTOM = 'Personalización de contenidos, ordenación, actualización automática, tiempos de espera y otros';

    STR_PRESS_ENTER_TO_CHANGE = 'Pulse Enter para cambiar a -';
    STR_CLICK_UNFOLLOW = '(Pulsa enter para dejar de seguir)';
    STR_CLICK_FOLLOW = '(Pulsa enter para seguir)';
    STR_TODAY = 'Hoy';
    STR_DROOPED_FRAMES = 'Fotogramas omitidos:';
    STR_BUFFER_HEALT = 'Tamaño buffer (Seg):';
    STR_NET_ACT = 'Actividad de red (Mb):';
    STR_NET_SPEED = 'Velocidad de red (Mb):';
    STR_LATENCY_TO_BROADCASTER = 'Latencia de transmisión';
    STR_LATENCY = 'Latencia de transmisión (Seg):';
    STR_CHAT_DELAY_LATENCY_TO_BROADCASTER = 'Base en la ' + STR_LATENCY_TO_BROADCASTER;
    STR_PING = 'Ping a Twitch (Ms):';
    STR_WARNINGS = 'Advertencias';

    STR_DPAD_POSTION = 'Posición de la pantalla del D-pad';
    STR_DPAD_OPACITY = 'Opacidad del D-pad';
    STR_DPAD_OPT = 'Opciones del D-pad';
    STR_BLOCKED_CODEC = 'Codecs bloqueados';
    STR_BLOCKED_CODEC_SUMMARY = 'Lista de los códecs utilizados y permite bloquear el uso de un códec';

    STR_MAX_RES = 'Resolución máxima:';
    STR_MAX_BIT = 'Tasa de bits máxima:';
    STR_MAX_LEVEL = 'Nivel máximo:';
    STR_MAX_FPS = 'Max fps per resolution:';
    STR_MAX_INSTANCES = 'Instancias máximas:';
    STR_UNKNOWN = 'Desconocido';

    STR_HISTORY = 'Historial';

    STR_HISTORY_LIVE_DIS = 'Habilitar el historial en directo';

    STR_OPEN_GAME = 'Abrir el juego';
    STR_OPEN_CHANNEL = 'Abrir el canal';
    STR_THUMB_OPTIONS_KEY = 'Pulse enter encima de una acción (para abrirla o aplicarla), volver para salir sin aplicarla';

    STR_THUMB_OPTIONS_TOP = 'Mantenga pulsado izquierda para ver las opciones de las miniaturas';

    STR_4_WAY_MULTI = '4 directos simultaneos';

    STR_PICTURE_LIVE_FEED = 'Picture in Picture: Mantén pulsado Enter y utiliza el D-Pad para mover o cambiar los vídeos';

    STR_SHOW_LIVE_PLAYER = 'Mostrar la vista previa en las pantallas de emisión en directo';
    STR_SHOW_VOD_PLAYER_WARNING = 'Iniciar la reproducción desde donde se detuvo por última vez:';
    STR_SHOW_VOD_PLAYER = 'Mostrar la vista previa en las pantallas de VOD';
    STR_SHOW_CLIP_PLAYER = 'Mostrar la vista previa en las pantallas de CLIP';
    STR_PREVIEW_CLIP_NEXT = 'Cuando la vista previa de un clip termina, el siguiente clip disponible cambia automáticamente';
    STR_SHOW_SIDE_PLAYER = 'Mostrar la vista previa en el panel lateral';
    STR_SHOW_FEED_PLAYER = 'Mostrar la vista previa en las miniaturas del reproductor';
    STR_SHOW_FEED_PLAYER_SUMMARY = 'Si no quieres o tu dispositivo se retrasa cuando hay más de un reproductor activo, ponlo en NO';
    STR_DISABLED_FEED_PLAYER_MULTI = 'Desactivar la vista previa cuando se activa el multistream';
    STR_DISABLED_FEED_PLAYER_MULTI_SUMMARY =
        'Por razones de rendimiento, algunos dispositivos pueden tener un retraso con múltiples reproductores, si tu está bien para el multistream pero cuando el reproductor de vista previa y el multistream están activos el dispositivo se retrasa establece esto en NO';
    STR_PREVIEW_ERROR_LOAD = 'La vista previa no se carga:';
    STR_PREVIEW_ERROR_LINK = 'inalcanzable';

    STR_PREVIEW_END = 'La vista previa del vídeo ha terminado';
    STR_PLAYER_LAG_ERRO = 'El reproductor no puede reproducir debido a un problema de conexión a la red';
    STR_PLAYER_ERROR = 'El reproductor no puede reproducir debido a un error del reproductor';

    STR_PREVIEW_SIZE = 'Tamaño de la vista previa del reproductor';
    STR_PREVIEW_SIZE_SUMMARY = 'Establecer el tamaño de la vista previa del reproductor de las miniaturas de la vista previa';
    STR_PREVIEW_SIZE_ARRAY = ['Pequeño', 'Mediano', 'Grande', 'Extra grande'];
    STR_PREVIEW_SIZE_SCREEN = 'Tamaño de la vista previa de las pantallas';
    STR_PREVIEW_SIZE_SCREEN_SUMMARY = 'Establecer el tamaño de la vista previa';
    STR_PREVIEW_SIZE_SCREEN_ARRAY = ['Tamaño de la miniatura', 'Más grande'];
    STR_SIDE_PANEL_PLAYER_DELAY = 'Retraso de la vista previa';
    STR_SIDE_PANEL_PLAYER_DELAY_SUMMARY =
        'Establezca el tiempo de retraso que la vista previa tardará en comenzar a cargar después de seleccionar una miniatura, esto ayuda con los dispositivos lentos que se retrasan al desplazarse';
    STR_PREVIEW_VOLUME = 'Volumen de la vista previa';
    STR_PREVIEW_VOLUME_SUMMARY = 'Permitir establecer lo que será el volumen de vista previa de la alimentación';
    STR_PREVIEW_OTHERS_VOLUME = 'Volumen de los principales reproductores';
    STR_PREVIEW_OTHERS_VOLUME_SUMMARY =
        'El volumen del reproductor principal (Todos los reproductores picture in picture, reproductores multistream) puede ser más bajo cuando se muestra el reproductor de vista previa';
    STR_SIDE_PANEL_PLAYER = 'Vista previa de la configuración de los reproductores de miniaturas';
    STR_START_AT_USER = 'Inicie siempre la aplicación en la pantalla del usuario';
    STR_START_AT_USER_SUMMARY = 'Esto evitará que funcione la reproducción de Restaurar, pero permite elegir el usuario al inicio de la aplicación';
    STR_START_AT_FEED = 'Inicie siempre mostrando el feed de canales seguidos';
    STR_START_AT_FEED_SUMMARY = 'Esta opción abre el panel lateral con los canales seguidos en vivo y una vista previa del stream al iniciar la app. Desactiva "Restaurar reproducción".';

    STR_CUSTOM_PROXY = 'Proxy Personalizado';
    STR_CUSTOM_PROXY_SUMMARY = 'Usar una URL de servidor proxy personalizada, presione enter para editar la URL';
    STR_CUSTOM_PROXY_URL = 'URL del Proxy Personalizado';
    STR_CUSTOM_PROXY_URL_PROMPT = 'Ingrese la URL del proxy personalizado (la URL debe terminar con /):';
    STR_CUSTOM_PROXY_HAS_TOKEN = 'El proxy personalizado tiene token';
    STR_CUSTOM_PROXY_HAS_TOKEN_SUMMARY =
        'Si la URL del proxy ya incluye el token, desactive esta opción para que el token no se agregue de nuevo';
    STR_CUSTOM_PROXY_HAS_PARAMETER = 'El proxy personalizado tiene parámetros';
    STR_CUSTOM_PROXY_HAS_PARAMETER_SUMMARY =
        'Si la URL del proxy ya incluye los parámetros, active esta opción para que los parámetros se agreguen como una cadena de consulta';

    STR_LAST_REFRESH = 'última actualización:';

    STR_SETTINGS_ACCESSIBILITY = 'Mostrar "un servicio de accesibilidad se está ejecutando"';
    STR_SETTINGS_ACCESSIBILITY_SUMMARY =
        'Si el dispositivo tiene un servicio de accesibilidad activado la aplicación mostrará una advertencia, es un problema conocido de android que el servicio de accesibilidad puede retrasar algunos dispositivos y causar congelaciones o retrasos en esta aplicación.';
    STR_ACCESSIBILITY_WARN = 'Servicio(s) de accesibilidad detectado(s)';
    STR_AUTO_REFRESH = 'Tiempo de refresco automático';
    STR_AUTO_REFRESH_SUMMARY =
        'Cuando esta opción está activada, la aplicación refrescará automáticamente una pantalla o una pantalla de vista previa de miniaturas, el refresco se produce sólo cuando la pantalla está seleccionada, si quieres un refresco en segundo plano activa la opción de abajo';
    STR_AUTO_REFRESH_BACKGROUND = 'Actualización automática en segundo plano';
    STR_AUTO_REFRESH_BACKGROUND_SUMMARY =
        'Cuando "Actualización automática en segundo plano" está configurado y está activado, el refresco automático ocurrirá en segundo plano (pero con la aplicación visible, android no permite que se ejecute sin restricciones en segundo plano para evitar el retraso de otra aplicación) cuando la pantalla no es visible o cuando vuelves a una pantalla que el refresco no se ejecutó antes, ten en cuenta que debido a que la aplicación tiene demasiadas pantallas cuando esta opción está activada el refresco automático puede causar retraso aleatorio en algunos dispositivos de gama baja.';
    STR_SOURCE_CHECK = 'Cambiar automáticamente la calidad del reproductor de Fuente a Auto cuando el reproductor se retrasa';
    STR_SOURCE_CHECK_SUMMARY =
        'Cuando esta opción está activada y no se utiliza la calidad automática, si el reproductor se retrasa cambiará a la calidad automática y advertirá de ello, un retraso en el reproductor es, por ejemplo, cuando el reproductor es incapaz de jugar durante más de 15 segundos (el algoritmo es más complejo que el tiempo, por supuesto), después de este cambio, el reproductor volverá automáticamente a la fuente cuando se inicie un nuevo flujo de vod.';
    STR_CHAT_WRITE = 'Escribir para chatear';
    STR_CHAT_EXTRA = 'Ajustes adicionales del chat';
    STR_CHAT_ROOMSTATE = 'Chat ROOMSTATE:';
    STR_CHAT_NO_RESTRICTIONS = 'Sin restricciones';
    STR_OPTIONS = 'Opciones';
    STR_CHAT_DELL_ALL = 'Borrar todo';
    STR_CHAT_FOLLOWER_ONLY = 'El chat está en modo "Solo seguidores", y usted no es un seguidor de';
    STR_CHAT_FOLLOWER_ONLY_USER_TIME = 'y sólo estáis siguiendo para';
    STR_CHAT_EMOTE_ONLY = 'Modo Twitch solo Emote';
    STR_CHAT_CHOOSE = 'Elija el chat al que desea escribir o pulse Retorno para cerrarlo';
    STR_NOKEY_CHAT_WARN = 'Añadir una clave de autorización de usuario para poder registrar y escribir en el chat';
    STR_CHAT_NOT_READY = 'El chat no está listo para ser enviado. Inténtelo de nuevo en uno o dos segundos.';
    STR_CHAT_FIRST_MESSAGE_HIGH = 'PRIMER MENSAJE';
    STR_CHAT_OPTIONS = 'Opciones del chat';
    STR_CHAT_HIGHLIGHT_REDEEMED = 'Resaltar los mensajes de recompensa (sólo el mensaje de fondo púrpura)';
    STR_CHAT_HIGHLIGHT_FIRST = 'Resaltar Primer Usuario en el Chat (Fondo rosa oscuro)';
    STR_CHAT_HIGHLIGHT_STREAMER = 'Resaltar los mensajes de @streamer (fondo rojo oscuro, la @ es azul)';
    STR_CHAT_HIGHLIGHT_USER = 'Resalte sus mensajes de @nombredeusuario (fondo verde oscuro, la @ es azul)';
    STR_CHAT_HIGHLIGHT_USER_SEND = 'Resalte sus mensajes enviados (fondo verde oscuro)';
    STR_CHAT_SHOW_SUB = 'Mostrar mensajes sub en el chat (fondo naranja oscuro)';
    STR_CHAT_HIGHLIGHT_BIT = 'Mostrar mensaje de bits (fondo amarillo oscuro)';
    STR_CHAT_HIGHLIGHT_ACTIONS = 'Mostrar mensajes de Acciones (normalmente son de Bots de flujo)';
    STR_CHAT_HIGHLIGHT_ACTIONS_SUMMARY =
        'Estos mensajes suelen ser iguales a los mensajes Sub, pero enviados a través de un bot de flujo, por lo que si usted tiene "Mostrar sub..." activar esto es redundante';
    STR_CHAT_INDIVIDUAL_BACKGROUND = 'Diferencia de color de fondo de los mensajes individuales';
    STR_CHAT_INDIVIDUAL_BACKGROUND_SUMMARY =
        'Los modos son deshabilitar, habilitar (modo automático), brillante o más oscuro, En el modo automático si el chat está por encima de la corriente que el mensaje impar tendrá un color de acento de fondo más oscuro de la par, si el chat no está por encima (lado a lado, por ejemplo) el color será claro';
    STR_CHAT_INDIVIDUAL_LINE = 'Insertar una línea para separar los mensajes de chat individuales';
    STR_CHAT_LOGGING = 'Iniciar sesión en el chat con el usuario actual';
    STR_CHAT_LOGGING_SUMMARY =
        'La aplicación siempre iniciará sesión en el chat con el usuario actual cuando se proporcione una clave de autorización, a menos que el chat esté desactivado en los controles inferiores del reproductor, pero si esta opción está configurada en NO, evitará el inicio de sesión con el nombre de usuario actual y en su lugar, iniciará sesión como anónimo, incluso proporcionando una clave de autorización. Esto no evita que se envíe un mensaje de chat para este usuario si se agrega una clave, pero evita que se sepa si está prohibido en el chat y evita que se conozca el estado del chat ROOMSTATE';
    STR_CHAT_TIMESTAMP = 'Mostrar la marca de tiempo del mensaje';
    STR_CHAT_USER_NOTICE = 'Mostrar advertencia de notificación indirecta en el chat';
    STR_CHAT_USER_NOTICE_SUMMARY =
        'Mostrar una advertencia en pantalla cuando el chat reciba una notificación indirecta. Ej.: Chat: Esta sala ahora está en modo solo emoticonos.';
    STR_CHAT_NICK_COLOR = 'Colores de nick legibles';
    STR_CHAT_NICK_COLOR_SUMMARY =
        'En lugar de usar el color de nick predeterminado que algunas veces no se puede leer sobre un fondo oscuro, use un color personalizado fácil de ver';
    STR_CHAT_CLEAR_MSG = 'Limpiar el chat, eliminar los mensajes del usuario';
    STR_CHAT_SHOW_BADGES = 'Mostrar insignias de usuarios (excepto las siguientes)';
    STR_CHAT_SHOW_BADGES_MOD = 'Mostrar insignias de moderadores';
    STR_CHAT_SHOW_BADGES_VIP = 'Mostrar insignias VIP';
    STR_CHAT_SHOW_BADGES_SHARED = 'Mostrar insignias del chat compartido';
    STR_CHAT_MESSAGE_DELETED = 'Se solicitó la eliminación de este mensaje de usuario único';
    STR_CHAT_MESSAGE_DELETED_ALL = 'Se solicitó la eliminación de todos los mensajes de este usuario';
    STR_CHAT_CLEAR_MSG_SUMMARY =
        'Borrar los mensajes de chat de un usuario específico (típicamente después de haber recibido un tiempo de espera o un baneo), los mensajes borrados siempre tendrán un fondo azul, el mensaje será borrado si esto se establece en sí, si no sólo el color de fondo cambiará';
    STR_OPEN_HOST_SETTINGS = 'Siempre abra el host en un extremo de la transmisión si está disponible';
    STR_ALWAYS_STAY = 'Permanecer siempre con el reproductor abierto después de un final en directo';
    STR_PING_WARNING = 'Mostrar "Aviso de fallo de ping a Twitch""';
    STR_PING_WARNING_SUMMARY =
        'La aplicación está constantemente comprobando la conexión con Twitch a través de un ping, si eso falla demasiado se mostrará una advertencia, si esa advertencia se muestra involuntariamente establece esto en NO';
    STR_KEY_UP_TIMEOUT = 'Tiempo de espera de la tecla (en milisegundos)';
    STR_KEY_UP_TIMEOUT_SUMMARY =
        'Cuánto tiempo hay que mantener una tecla para que ocurra una acción de retención, las acciones son refrescar una pantalla, mostrar opciones de miniaturas, etc.';
    STR_THUMB_STYLE = 'Estilo de miniatura seleccionado';
    STR_OPEN_EXTERNAL_PLAYER = 'Abrir en un reproductor externo';
    STR_CHAT_BASE_ARRAY = [
        'Abajo a la derecha',
        'Centro a la derecha',
        'Arriba a la derecha',
        'Centro arriba',
        'Arriba a la izquierda',
        'Centro a la izquierda',
        'Abajo a la izquierda',
        'Centro abajo'
    ];
    STR_CHAT_100_ARRAY = ['Derecha", "Centro", "Izquierda'];
    STR_NOTIFICATION_POS = 'Posición de la notificación en la pantalla';
    STR_NOTIFICATION_POS_ARRAY = [
        'Arriba a la derecha", "Arriba al centro", "Arriba a la izquierda", "Abajo a la izquierda", "Abajo al centro", "Abajo a la derecha'
    ];
    STR_LOWLATENCY_ARRAY = [STR_DISABLE, 'Modo normal, puede provocar re-buffers', 'El modo más bajo, puede causar aún más re-buffers'];
    STR_VOD_SEEK = 'Controles de avance/retroceso rápido de VOD';
    STR_VOD_SEEK_SUMMARY =
        'Controla la velocidad de los pasos hacia atrás/adelante, al pulsar y mantener pulsada la tecla izquierda/derecha el tiempo de paso aumentará después de que el tiempo de aumento haya pasado, aumentará hasta el tiempo de paso máximo, después de soltar la tecla y no hacer clic durante un segundo el tiempo de paso se restablecerá al tiempo de paso mínimo. <br><br>Pulsando arriba se sobreescribirá el valor mim/máximo permitiéndole pasar por todos los pasos posibles y bloqueará el valor hasta que la barra de progreso sea descartada<br><br>Haciendo clics simples sin mantener la tecla no se incrementará el tiempo<br><br>Estas opciones sólo funcionan en VODs para Clip el paso es siempre de 1 segundo';
    STR_VOD_SEEK_MIN = 'Tiempo de paso mínimo (inicial)';
    STR_VOD_SEEK_MAX = 'Tiempo máximo de paso';
    STR_VOD_SEEK_TIME = 'Aumentar el tiempo de espera después de mantener';
    STR_UP_LOCKED = 'pulse arriba para bloquear el valor del paso';
    STR_LOCKED = 'bloqueado pulse arriba para cambiar';
    STR_IN_CHAT = 'En el chat';
    STR_IN_SHARED_CHAT = 'En Chat Compartido';
    STR_SHOW_IN_CHAT = 'Mostrar el total de usuarios conectados en la parte superior del chat o de los espectadores';
    STR_SHOW_IN_CHAT_SUMMARY =
        'Esto es muy útil para saber, por ejemplo, si el chat fuera de línea tiene algún usuario con el que hablar, también permite al usuario saber la diferencia de espectador total VS usuario total del chat';
    STR_SHOW_IN_CHAT_VIEWERS = 'Mostrar a los espectadores';
    STR_SHOW_IN_CHAT_CHATTERS = 'Mostrar los chats';
    STR_HIDE_MAIN_CLOCK = 'Ocultar el reloj de la pantalla principal';
    STR_HIDE_PLAYER_CLOCK = 'Ocultar el reloj en el reproductor';
    STR_HIDE_MAIN_SCREEN_TITLE = 'Ocultar el título de la pantalla principal';
    STR_HIDE_MAIN_SCREEN_TITLE_SUMMARY = 'El título del centro, Directo, Clip, Ajustes, etc...';
    STR_HIDE_ETC_HELP_INFO = 'Ocultar los consejos de navegación en pantalla';
    STR_HIDE_ETC_HELP_INFO_SUMMARY = 'Consejos de navegación como, mantener una tecla para una acción y relacionada';
    STR_INACTIVE_SETTINGS = 'Minimizar automáticamente la aplicación cuando está inactiva';
    STR_INACTIVE_SETTINGS_SUMMARY =
        'Evita que la aplicación se ejecute cuando no se está utilizando, se mostrará una advertencia dando al usuario 15 segundos para presionar cualquier tecla para evitar la minimización';
    STR_PLAYER_INFO_VISIBILITY = 'Visibilidad del estado del reproductor';
    STR_PREVIEW_SET = 'Ajustes de la vista previa';
    STR_PREVIEW_SHOW = 'Mostrar vista previa';
    STR_PREVIEW_SIZE_CONTROLS = 'Tamaño de la vista previa';
    STR_OLED_BURN_IN = 'Protección contra quemaduras de OLED';
    STR_OLED_BURN_IN_SUMMARY =
        'Cuando esta opción está activada, la pantalla se volverá completamente negra durante 50 a 20 minutos, sólo es necesario para los dispositivos con pantallas OLED que tienen problemas de quemaduras';
    STR_MILLISECONDS = 'milisegundos';
    STR_HOUR = 'hora';
    STR_HOURS = 'horas';
    STR_RIGHT = 'Derecha';
    STR_LEFT = 'Izquierda';
    STR_TOP = 'Arriba';
    STR_AVG = 'Avg';

    STR_LOAD_ALL_LANG = 'Cambiar automáticamente el contenido al idioma "Todos"';
    STR_LOAD_ALL_LANG_SUMMARY =
        'Cambiar automáticamente al idioma "Todos" cuando el idioma actual no tiene contenido. Solo se aplica a la pantalla de "sin contenido" y a algunas pantallas específicas (Juegos y Página Principal).';
    STR_LOAD_ALL_LANG_WARNING = STR_LOAD_ALL_LANG + ' debido al contenido vacío';

    STR_DISABLE_SHARED_CHAT = 'Desactivar chat compartido';
    STR_DISABLE_SHARED_CHAT_SUMMARY = 'Si se establece en "sí", solo mostrará los mensajes del chat del stream que abriste';

    STR_PLAYER_EXTRA_CODEC = 'Transmisión Mejorada: soporte para HEVC, AV1, 1440p y 4K';
    STR_PLAYER_EXTRA_CODEC_SUMMARY =
        'La mayoría de las transmisiones usan AVC (H.264) hasta 1080p60; HEVC/AV1 permite 1440p, 4K y más de 60fps cuando está disponible (No todas las transmisiones son compatibles, depende de que el streamer lo habilite y que Twitch lo ofrezca en tu región).';
    STR_PLAYER_EXTRA_CODEC_SUMMARY1 =
        'Esta función solo funciona para usuarios con sesión iniciada. No todas las transmisiones son compatibles — depende de que el streamer lo habilite y que Twitch lo ofrezca en tu región.';

    STR_PLAYER_EXTRA_CODEC_SUMMARY_EXTRA =
        'La aplicación verifica si tu dispositivo es compatible con HEVC o AV1 para transmisiones de mayor calidad.';

    STR_PLAYER_EXTRA_CODEC_SUMMARY_EXTRA2 =
        'Sin compatibilidad en el dispositivo, la reproducción será limitada y puede que no funcione en transmisiones mejoradas.';

    STR_PLAYER_CODEC_AV1 = 'AV1';
    STR_PLAYER_CODEC_HEVC = 'HEVC';

    STR_PLAYER_CODEC_SUPPORTED = 'dispositivo compatible';
    STR_PLAYER_CODEC_NOT_SUPPORTED = '¡Dispositivo no compatible! Activar este códec puede causar errores de reproducción.';

    STR_PLAYER_EXTRA_CODEC_SUMMARY_EXTRA3 = 'Para comprender mejor las capacidades del dispositivo, revisa la opción de configuración: ';

    STR_BACKUP_ACCOUNT_REMOVE = 'Eliminar cuenta de Google Drive';
    STR_BACKUP_ACCOUNT_ADD = 'Añadir cuenta de Google Drive para copia de seguridad';
    STR_BACKUP_ACCOUNT_ADD_SUMMARY = 'Para restaurar una copia de seguridad, agrega una cuenta y la aplicación te mostrará las opciones disponibles.';

    STR_BACKUP_ACCOUNT_DIALOG_TITLE = 'Cuenta de Google Drive añadida';
    STR_BACKUP_ACCOUNT_DIALOG_BODY = 'Recuperando información de la API, por favor espera...';
    STR_BACKUP_ACCOUNT_DIALOG_CODE_FAIL = 'Acceso denegado';
    STR_BACKUP_ACCOUNT_DIALOG_CODE_SUCCESS = 'Acceso exitoso, espere mientras la aplicación verifica...';

    STR_BACKUP_ACCOUNT_DIALOG_CODE_SUCCESS_END = 'La aplicación restaurará y cerrará este diálogo en breve';
    STR_BACKUP_NO_BACKUP_FOUND = 'No se encontró copia de seguridad previa, copia de seguridad creada con éxito';
    STR_BACKUP_ACCOUNT_REFRESH_ERROR =
        '¡Se perdió el acceso a la cuenta de Copia de seguridad y Sincronización, cuenta de copia de seguridad eliminada!';

    STR_BACKUP_SIZE = 'Tamaño de la copia de seguridad:';
    STR_BACKUP_NAME = 'Nombre de la copia de seguridad:';
    STR_BACKUP_SYNC = 'Sincronización, Copia de seguridad y Restauración';
    STR_BACKUP_SYNC_SUMMARY =
        'La aplicación podrá ver, crear, editar y eliminar solo los archivos específicos de Google Drive que crea, NO podrá ver, modificar o eliminar ningún otro archivo en su Google Drive.' +
        '<br><br>' +
        'También podrá leer su dirección de correo electrónico e imagen de perfil para mostrar la cuenta activa actualmente. Esta información solo se mostrará y NO se modificará.';

    STR_BACKUP_USER_INFO = '(Información del usuario: Usuarios, historial, bloqueados y configuración)';

    STR_BACKUP_SYNC_USER = 'Sincronizar usuarios';
    STR_BACKUP_SYNC_HISTORY = 'Sincronizar el historial y la lista de bloqueados de los usuarios.';
    STR_BACKUP_SYNC_SETTINGS = 'Sincronizar configuración';
    STR_BACKUP_RESTORE_USER = 'Restaurar usuarios';
    STR_BACKUP_RESTORE_HISTORY = 'Restaurar historial y lista de bloqueados de los usuarios.';
    STR_BACKUP_RESTORE_SETTINGS = 'Restaurar configuración';
    STR_BACKUP_RESTORE_SUMMARY =
        'Si tienes problemas después de restaurar, intenta borrar los datos de la aplicación y restaurar omitiendo una de las opciones.';

    STR_BACKUP_SYNC_SETTINGS_SUMMARY =
        'La copia de seguridad tiene solo un conjunto de configuraciones unificadas para todos sus dispositivos. Cualquier cambio que realice se aplicará en sus otros dispositivos la próxima vez que abra la aplicación.'; // New line to add
    STR_BACKUP_SYNC_RESTORE = 'Copia de seguridad encontrada';
    STR_BACKUP_SYNC_RESTORE_SUMMARY = 'Copia de seguridad encontrada. Elige qué restaurar ahora, luego presiona Return o Enter para confirmar.';
    STR_BACKUP_SYNC_RESTORE_SUCCESS = '¡Restauración exitosa!';
    STR_BACKUP_RESTORE_FAIL = 'Error al restaurar la copia de seguridad';

    STR_BACKUP_ENABLE = 'Habilitar copia de seguridad';
    STR_BACKUP_ENABLE_SUMMARY =
        'Si se establece en SÍ, la aplicación mantendrá una copia de seguridad de toda la información del usuario ' + STR_BACKUP_USER_INFO;

    STR_BACKUP_SYNC_ENABLE = 'Habilitar sincronización';
    STR_BACKUP_SYNC_ENABLE_SUMMARY =
        'Si se establece en SÍ, la aplicación sincronizará automáticamente la información del usuario entre dispositivos';
    STR_OPEN_REWIND = 'Abrir retroceso';
    STR_OPEN_REWIND_SUMMARY = 'Abrir el VOD con retroceso completo';
    STR_OPEN_REWIND_FAIL = 'Sin retroceso para esta transmisión en vivo';

    STR_EXPORT_LOGS = 'Exportar logs de la app';
    STR_PROXY_LOGS_EMPTY = 'No hay logs para exportar';

    // Traducciones finales unificadas (sin fallbacks en inglés visibles)
    STR_VIEW = 'reproducción';
    STR_VIEWERS = 'espectadores';
    STR_VIWES = ', más vistos';
    STR_SETTINGS_PLAYER = 'Reproductor';
    STR_SET_GENERAL = 'General';
    STR_SET_MORE = 'Más opciones';
    STR_START_SCREEN = 'Pantalla de inicio';
    STR_START_SCREEN_SUMMARY = 'Elige qué pantalla mostrar al abrir la app: Directo, Feed, Usuario, Restaurar o Inicio.';
    STR_ENABLE_MATURE = 'Contenido para adultos';
    STR_ENABLE_MATURE_SUMMARY = 'Si está desactivado, bloqueará todo el contenido marcado para adultos.';
    STR_CHAT_OPTIONS = 'Opciones del chat';
    STR_ALWAYS_STAY = 'Mantener el reproductor abierto al finalizar un directo';
    STR_AUTO_PLAY_NEXT = 'Reproducir siguiente clip automáticamente';
    STR_PLAY_NEXT = 'Reproducir siguiente';
    STR_PLAY_NEXT_IN = 'Siguiente en ';
    STR_AVG = 'prom';
    PROXY_SERVICE_OFF = 'Desactivado en ajustes';
    STR_AUDIO_SOURCE = 'Fuente de audio';
    STR_SIDE_PANEL = 'Menú lateral: pulsa izquierda o atrás';
    STR_LIVE_FEED = 'En directo';
    STR_CH_IS_OFFLINE = 'Está desconectado';
    STR_NO_GAME = 'Sin juego';
    STR_EMPTY = 'Vacío';
}

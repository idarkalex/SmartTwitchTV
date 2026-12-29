/*
 * Copyright (c) 2017-∞ Felipe de Leon <fglfgl27@gmail.com>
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
var version = {
    VersionBase: '3.0',
    publishVersionCode: 415, //Always update (+1 to current value) Main_version_java after update publishVersionCode or a major update of the apk is released
    ApkUrl: 'https://github.com/idarkalex/SmartTwitchTV/releases/download/v415/TwitchPlus_415.apk',
    WebVersion: 'December 29 2026',
    WebTag: 762, //Always update (+1 to current value) Main_version_web after update Main_minversion or a major update of the web part of the app
    changelog: [
        {
            title: 'December 29 2026',
            changes: [
                'Channel: hide topbar, move header up, enlarge preview video (1152x648), clean Apple TV action pills and transparent partner badge',
                'Updater: fix stuck key handler after Update press, add 12s check timeout, follow GitHub redirects and use 32KB download buffer with integrity check',
                'UI: fix broken square arrows in Settings, refine Settings spacing/contrast, unify white pill focus in dialogs/search and polish sidebar active indicator'
            ]
        },
        {
            title: 'December 29 2026',
            changes: [
                'Home: fix duplicated preview image/layer, restore 698px hero preview, hide next row below fold with no bottom gap or clipping',
                'Home: lock followed-live list position (independent of title length), show up to 12 compact clean rows, fix refresh lock with 8s timeout and clear feedback'
            ]
        },
        {
            title: 'December 29 2026',
            changes: [
                'Home: fix bottom row text clipping (full 1080p canvas), redesign followed-live list as clean 2-line rows (7 visible)',
                'Player: center SVG icons in control dock, make pause/next/prev circular, brighten following heart, raise tooltip pill and soften side info card'
            ]
        },
        {
            title: 'December 29 2026',
            changes: [
                'Home: reuse hero DOM and followed-live list on navigation, defer secondary rows, lazy-load card images and refresh live uptime every minute',
                'Home: align followed-live panel (10 rows max, position counter and refresh hint), add live pill/accent category in hero, live dot on card badges and smoother preview transition'
            ]
        },
        {
            title: 'December 29 2026',
            changes: [
                'Home: live time (time since stream started) shown next to game and viewers in hero info and followed channels list'
            ]
        },
        {
            title: 'December 29 2026',
            changes: [
                'Home: compact followed-live list (12 rows, active channel highlight, +N more)',
                'Home: press Up on the top row to refresh followed channels, top row and preview',
                'New TwitchPlus logo across launcher icons, adaptive icon, TV banner, splash, favicon and store art',
                'Fixed empty-state banner image (now uses a local TwitchPlus logo asset)'
            ]
        },
        {
            title: 'December 15 2026',
            changes: [
                'New TwitchPlus splash screen, held until Home live rows are ready',
                'APK download/installer now uses the TwitchPlus icon and name; release file renamed to TwitchPlus_<code>.apk'
            ]
        },
        {
            title: 'December 15 2026',
            changes: ['Home: double Back now closes the app instead of minimizing it']
        },
        {
            title: 'December 15 2026',
            changes: ['Fixed invisible Updates popup: restore z-index above the main scene']
        },
        {
            title: 'December 15 2026',
            changes: [
                'Redesigned channel page: banner hero, large preview, live info and About panels',
                'Channel actions as pills: Videos, Clips and Follow with clear focus states',
                'Fixed channel viewers/uptime labels and escaped channel text',
                'Left side panel now has an Updates entry to check for updates'
            ]
        },
        {
            title: 'December 15 2026',
            changes: [
                'Fixed in-app updater: version check now runs inside the APK too',
                'Redesigned Updates dialog matching the app glass theme',
                'Removed the About entry from the side panel'
            ]
        },
        {
            title: 'December 15 2026',
            changes: [
                'Long-press a live, VOD or clip card to open the channel directly',
                'Home: more reliable loading, stable focus/hero and preserved content on refresh',
                'Player: Up opens the live user feed again for multistream selection',
                'Build: no more console windows flashing on Windows'
            ]
        },
        {
            title: 'December 14 2026',
            changes: [
                'Rebranded app to TwitchPlus with new Play Store icon and Android TV banner',
                'Home set as default primary screen with double-tap Back to minimize',
                'Added login landing page (Twitch or Google Drive restore) replacing guest mode',
                'Home VOD rows: followed latest VODs and followed popular VODs (14 days) with channel names',
                'Redesigned Updates & Changelog modal, HUD tooltips, exit toast and Settings scroll',
                'Fixed fullscreen player black screen and Home preview border artifacts'
            ]
        },
        {
            title: 'December 13 2026',
            changes: [
                'New Netflix-style Home with hero preview and mixed rows (live, games, videos, clips)',
                'Added Following - Videos (most recent) and Populares rows',
                'Player: Apple TV style control bar with new line icons and white seek bar',
                'Unified dark glass theme for sidebar and dialogs',
                'Removed dead code, duplicated bundles and unused assets',
                'General performance improvements and bug fixes'
            ]
        },
        {
            title: 'September 21 2026',
            changes: [
                'Player menu performance: GPU/rendering fixes for low-end devices (Xiaomi TV 4S)',
                'Replaced filter:drop-shadow with text-shadow (was forcing expensive rasterization)',
                'Replaced player gradient with solid color (was causing GPU compositing stalls)',
                'Removed 35+ unnecessary compositor layers from control buttons',
                'Fixed ad-filter URL malformed (http// -> http://)',
                'Fixed async token request crash (was using anonymous headers causing 401)'
            ]
        },
        {
            title: 'August 22 2026',
            changes: [
                'Feed cards match the native preview slot size and sit flush with the bottom edge',
                'Player control bar: buttons resized so all icons fit on one row',
                'General performance improvements and bug fixes'
            ]
        },
        {
            title: 'August 22 2026',
            changes: [
                'Multi-view: stream preview now aligns with the focused card (16:9 cards)',
                'Feed thumbnails: fixed collapsed image area, thumbnails fill the card',
                'Screen switch buttons (Switch/Play All) moved into the top bar, no longer break screen height',
                'General performance improvements and bug fixes'
            ]
        },
        {
            title: 'July 28 2026',
            changes: ['Fixed APK update getting stuck in a loop when downloading', 'Fixed update check stuck on "Checking for Updates..." when fetch fails', 'General performance improvements and bug fixes']
        },
        {
            title: 'July 28 2026',
            changes: ['Removed sidebar icon strip, integrated icons into floating menu with user avatar', 'Unified dark purple background theme across all screens', 'Game grid redesigned: 7 columns with portrait cards, space-evenly gaps', 'Settings page: full width redesign with modern purple accents', 'General performance improvements and bug fixes']
        },
        {
            title: 'July 26 2026',
            changes: ['New modern dark/purple theme with narrow sidebar', 'Transparent backgrounds for hardware video overlay compatibility', 'Scenefeed covers sidebar when active', 'General performance improvements and bug fixes']
        },
        {
            title: 'March 17 2026',
            changes: [
                "Allow devices running android 7.0 and older to run the app again (5.0 and up only), GitHub update they encryption done on the application page, the new encryption wasn't supported by old devices."
            ]
        },
        {
            title: 'January 27 2026',
            changes: ['Add more fast forward speeds', 'General performance improvements and bug fixes']
        },
        {
            title: 'Version December 30',
            changes: ['Add French application language by @UnicodeApocalypse', 'General performance improvements and bug fixes']
        },
        {
            title: 'Version June 17',
            changes: ['Add Turkish application language by @G-35']
        },
        {
            title: 'Version June 13',
            changes: [
                'Added Sync across devices, Backup, and Restore using Google Drive',
                'Sync across devices is disabled by default. It is recommended to enable it only if you use the app on multiple devices with the same Google Drive account',
                'Notifications: Added background notification support for Android 11 and above. This uses a simplified single-line text notification while running in the background',
                'Chat VOD: Improved chat synchronization when starting playback. For VODs of an ongoing live stream, there was a chance the chat could take a long time to load and/or sync',
                'Player: Added rewind button for live streams. This plays the VOD of the current live (when available) stream starting from the most recent point',
                'User Live Feed (accessed by pressing Up on the player): Live history now shows the last 100 watched channels that are Live',
                'User Live Feed (accessed by pressing Up on the player): Re-added the User VODs section',
                'Player: Removed buffer settings since they no longer provide any benefit in the current player version',
                'Updated Ukrainian language translation by @sladkOy',
                'General performance improvements and bug fixes'
            ]
        },
        {
            title: 'Version June 07',
            changes: ['Add Ukraine application language by @sladkOy']
        }
    ]
};

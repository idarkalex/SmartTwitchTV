#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const SRC = path.join(ROOT, 'release', 'githubio');
const DEST = path.join(ROOT, 'apk', 'app', 'src', 'main', 'assets', 'app', 'githubio');
const SRC_HTML = path.join(ROOT, 'release', 'index.html');
const DEST_HTML = path.join(ROOT, 'apk', 'app', 'src', 'main', 'assets', 'app', 'index.html');

// Files that live in release/githubio for the GitHub Pages / store listing but
// are never requested by the web app at runtime. Skipping them keeps the APK small.
const SKIP_IN_APK = new Set([
    // debug-only concatenated bundle (no <script> tag references it)
    'js/main_uncompressed.js',
    // store art (icons and banners), not used by the UI
    'images/icon_512.png',
    'images/icon_512_yelow.png',
    'images/icon_black.png',
    'images/icon_black_round_corner.png',
    'images/icon_circle.png',
    'images/icon_circle_debug.png',
    'images/icon_yelow.png',
    'images/banner_store.png',
    'images/banner_store_500.png',
    'images/w_90d.png',
    'images/joy.png',
    'images/free-banner-background.jpg',
    'images/free-banner-background-1639360.jpg'
].map((p) => path.join(SRC, p)));

console.log('1. Running release build...');
execSync('node release/scripts/build.js', { cwd: ROOT, stdio: 'inherit' });

console.log('2. Cleaning old APK web assets at:', DEST);
fs.rmSync(DEST, { recursive: true, force: true });
fs.mkdirSync(path.dirname(DEST), { recursive: true });

console.log('3. Copying fresh release/githubio + index.html -> APK assets...');
let skipped = 0;
fs.cpSync(SRC, DEST, {
    recursive: true,
    filter: (src) => {
        if (SKIP_IN_APK.has(src)) {
            skipped++;
            return false;
        }
        return true;
    }
});
fs.copyFileSync(SRC_HTML, DEST_HTML);

console.log(`Done! APK assets synced cleanly without nesting (${skipped} dev/store files skipped).`);

#!/usr/bin/env node
/*
 * SmartTwitchTV - Audit metrics
 *
 * Usage: node release/scripts/metrics.js [label]
 * Writes the report to docs/audit/metrics-<label>.txt and prints a summary.
 *
 * No dependencies: it only walks the source folders with fs.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const LABEL = process.argv[2] || new Date().toISOString().slice(0, 10);
const OUT_DIR = path.join(ROOT, 'docs', 'audit');

// Source only. Generated bundles and vendored code are reported apart.
const SOURCE_DIRS = ['app/specific', 'app/general', 'app/languages', 'app/Extrapage', 'app/css'];
const SKIP_DIR = /(node_modules|specific_backup|githubio)/i;

// The repo accumulated "folder/folder" duplicates (general/general, etc/etc...).
const isNestedDuplicate = full => path.basename(full) === path.basename(path.dirname(full));

const BUNDLES = [
    'release/githubio/js/main.js',
    'release/githubio/js/main_uncompressed.js',
    'release/githubio/css/app.min.css',
    'release/githubio/css/icons.min.css',
    'release/index.html',
    'release/extrapageindex.html'
];

function walk(dir, out) {
    if (!fs.existsSync(dir)) return out;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            if (SKIP_DIR.test(full.replace(/\\/g, '/')) || isNestedDuplicate(full)) continue;
            walk(full, out);
        } else if (/\.(js|css|html)$/i.test(entry.name)) {
            out.push(full);
        }
    }
    return out;
}

const count = (text, re) => (text.match(re) || []).length;
const kb = bytes => (bytes / 1024).toFixed(1);

function main() {
    const files = [];
    for (const d of SOURCE_DIRS) walk(path.join(ROOT, d), files);
    files.push(path.join(ROOT, 'app/index.html'));

    const rows = files.map(file => {
        const text = fs.readFileSync(file, 'utf8');
        return {
            file: path.relative(ROOT, file).replace(/\\/g, '/'),
            lines: text.split('\n').length,
            kb: fs.statSync(file).size / 1024,
            functions: count(text, /^\s*function\s+[A-Za-z_$][\w$]*/gm),
            important: count(text, /!important/g),
            es6: count(text, /^\s*(?:let|const)\s/gm),
            timers: count(text, /set(?:Timeout|Interval)\s*\(/g)
        };
    }).sort((a, b) => b.lines - a.lines);

    const totals = rows.reduce((acc, r) => {
        acc.lines += r.lines;
        acc.kb += r.kb;
        acc.functions += r.functions;
        acc.important += r.important;
        acc.es6 += r.es6;
        acc.timers += r.timers;
        return acc;
    }, { lines: 0, kb: 0, functions: 0, important: 0, es6: 0, timers: 0 });

    const bundleLines = BUNDLES.map(rel => {
        const full = path.join(ROOT, rel);
        if (!fs.existsSync(full)) return `  ${rel.padEnd(46)} MISSING`;
        return `  ${rel.padEnd(46)} ${String(kb(fs.statSync(full).size)).padStart(9)} KB`;
    });

    const lines = [];
    lines.push(`SmartTwitchTV audit metrics - ${LABEL}`);
    lines.push(`generated: ${new Date().toISOString()}`);
    lines.push('');
    lines.push('== Source files (sorted by lines) ==');
    lines.push('  lines    KB  funcs  !imp  es6  timers  file');
    for (const r of rows) {
        lines.push(
            `  ${String(r.lines).padStart(5)} ${String(r.kb.toFixed(1)).padStart(6)} ` +
            `${String(r.functions).padStart(6)} ${String(r.important).padStart(5)} ` +
            `${String(r.es6).padStart(4)} ${String(r.timers).padStart(7)}  ${r.file}`
        );
    }
    lines.push('');
    lines.push(`  TOTAL ${totals.lines} lines, ${totals.kb.toFixed(1)} KB, ${totals.functions} functions, ` +
        `${totals.important} !important, ${totals.es6} let/const, ${totals.timers} timers`);
    lines.push(`  files: ${rows.length}`);
    lines.push('');
    lines.push('== Generated bundles ==');
    lines.push(...bundleLines);
    lines.push('');

    const report = lines.join('\n');
    fs.mkdirSync(OUT_DIR, { recursive: true });
    const outFile = path.join(OUT_DIR, `metrics-${LABEL}.txt`);
    fs.writeFileSync(outFile, report, 'utf8');
    console.log(report);
    console.log(`report -> ${path.relative(ROOT, outFile)}`);
}

main();

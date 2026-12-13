#!/usr/bin/env node
/*
 * Syntax gate for the legacy ES5 sources: compiles every app script with
 * vm.Script (parse only, nothing executes) and reports parse errors.
 *
 * The codebase uses global functions across files, so undefined-variable
 * linting is not meaningful here; this catches syntax breakage, which is
 * what a refactor like the module splits needs as a fast safety net.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
const APP = path.join(ROOT, 'app');
const SKIP_DIRS = new Set(['githubio', 'node_modules', 'prototype', 'testing', 'etc']);

const files = [];
(function collect(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            if (!SKIP_DIRS.has(entry.name)) collect(full);
        } else if (entry.name.endsWith('.js')) {
            files.push(full);
        }
    }
})(APP);

let failures = 0;
for (const file of files) {
    const code = fs.readFileSync(file, 'utf8');
    try {
        new vm.Script(code, { filename: path.relative(ROOT, file) });
    } catch (err) {
        failures++;
        console.error(`FAIL ${path.relative(ROOT, file)}:${err.stack.split('\n')[0].split(':').pop() || ''} ${err.message}`);
    }
}

if (failures > 0) {
    console.error(`\n${failures} of ${files.length} files failed to parse.`);
    process.exit(1);
}
console.log(`Lint OK: ${files.length} files parse cleanly.`);

#!/usr/bin/env node
/*
 * Static analysis of the CSS cascade to find !important flags that cannot
 * change anything: a declaration needs !important only to beat (1) an inline
 * style, (2) a more specific rule, or (3) another !important.
 *
 * The script decides per PROPERTY (all-or-nothing, so intra-file ordering for
 * that property is untouched) and prints the candidates plus a JSON report.
 */
const fs = require('fs');
const path = require('path');
const crass = require('crass');

const CSS_DIR = path.join(__dirname, '..', '..', 'app', 'css');
const MODULES_DIR = path.join(CSS_DIR, 'modules');
const THEME = path.join(MODULES_DIR, '_theme-a.css');

function specificity(sel) {
    // (#ids, .classes/[attr]/:pseudo-class, elements/::pseudo-element)
    let s = sel.replace(/\s*>\s*|\s+\s*|\s*\+\s*|\s*~\s*/g, ' ');
    const ids = (s.match(/#[\w-]+/g) || []).length;
    const attrs = (s.match(/\[[^\]]*\]/g) || []).length;
    const classes = (s.match(/\.[\w-]+/g) || []).length;
    const pseudoClasses = (s.match(/:(?!:)[\w-]+/g) || []).length;
    const pseudoElements = (s.match(/::[\w-]+/g) || []).length;
    const stripped = s
        .replace(/#[\w-]+/g, ' ')
        .replace(/\[[^\]]*\]/g, ' ')
        .replace(/\.[\w-]+/g, ' ')
        .replace(/::[\w-]+/g, ' ')
        .replace(/:(?!:)[\w-]+/g, ' ')
        .replace(/\*/g, ' ');
    const elements = stripped.split(/\s+/).filter((t) => /^[a-zA-Z][\w-]*$/.test(t)).length;
    return ids * 10000 + (classes + attrs + pseudoClasses) * 100 + elements + pseudoElements;
}

function maxSpec(selectorText) {
    return Math.max(...selectorText.split(',').map((s) => specificity(s.trim())));
}

function walk(rules, cb, media) {
    for (const r of rules || []) {
        if (r.selector) cb(r, media);
        else if (r.media || r.supports || r.document) {
            const ctx = r.media ? (media ? media + ' | ' + r.media : String(r.media)) : media;
            walk(r.content || [], cb, ctx);
        }
        // @keyframes and other at-rules: ignored on purpose
    }
}

function parse(file) {
    const src = fs.readFileSync(file, 'utf8');
    const ast = crass.parse(src);
    const decls = [];
    walk(ast.content, (rule, media) => {
        const sel = String(rule.selector);
        const spec = maxSpec(sel);
        for (const d of rule.content || []) {
            if (!d.ident) continue;
            decls.push({
                property: String(d.ident).toLowerCase(),
                important: !!d.important,
                specificity: spec,
                selector: sel.trim().replace(/\s+/g, ' ')
            });
        }
    });
    return { src, decls };
}

const appCss = fs.readFileSync(path.join(CSS_DIR, 'app.css'), 'utf8');
const order = [...appCss.matchAll(/modules\/([\w-]+\.css)/g)].map((m) => m[1]);

const perModule = {};
for (const m of order) {
    perModule[m] = parse(path.join(MODULES_DIR, m));
}

// properties written from JS/HTML inline styles
const propSet = new Set();
const scanDirs = [path.join(__dirname, '..', '..', 'app')];
const files = [];
(function collect(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) {
            if (['githubio', 'node_modules', 'prototype', 'testing'].includes(e.name)) continue;
            collect(p);
        } else if (/\.(js|html)$/.test(e.name)) files.push(p);
    }
})(scanDirs[0]);

for (const f of files) {
    const src = fs.readFileSync(f, 'utf8');
    for (const m of src.matchAll(/\.style\.([A-Za-z]+)\s*=/g)) {
        propSet.add(m[1].replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()));
    }
    for (const m of src.matchAll(/style\s*=\s*\\?["']([^"']*)/g)) {
        for (const d of m[1].matchAll(/([a-z-]+)\s*:/g)) propSet.add(d[1]);
    }
    for (const m of src.matchAll(/Main_SetStyle\w*\([^,]+,\s*\\?['"]([a-z-]+)/g)) propSet.add(m[1]);
}

const themeName = '_theme-a.css';
const theme = perModule[themeName];
const others = order.filter((m) => m !== themeName);

const otherMax = {};
const otherImportant = new Set();
for (const m of others) {
    for (const d of perModule[m].decls) {
        const cur = otherMax[d.property];
        if (cur === undefined || d.specificity > cur) otherMax[d.property] = d.specificity;
        if (d.important) otherImportant.add(d.property);
    }
}

const themeProps = new Map();
for (const d of theme.decls) {
    if (!d.important) continue;
    if (!themeProps.has(d.property)) themeProps.set(d.property, []);
    themeProps.get(d.property).push(d);
}

const removable = [];
const kept = [];
for (const [prop, list] of [...themeProps.entries()].sort()) {
    const maxThemeSpec = Math.max(...list.map((d) => d.specificity));
    const inline = propSet.has(prop);
    const importantElsewhere = otherImportant.has(prop);
    const beatenBySpecificity = otherMax[prop] !== undefined && otherMax[prop] >= maxThemeSpec;
    const ok = !inline && !importantElsewhere && !beatenBySpecificity;
    const entry = {
        property: prop,
        declarations: list.length,
        themeMaxSpec: maxThemeSpec,
        otherMaxSpec: otherMax[prop] || 0,
        inline,
        importantElsewhere
    };
    if (ok) removable.push(entry);
    else kept.push(entry);
}

const sum = (a) => a.reduce((x, y) => x + y.declarations, 0);
console.log(`theme declarations with !important: ${sum([...removable, ...kept])}`);
console.log(`  removable (${sum(removable)} flags, ${removable.length} properties):`);
console.log('    ' + removable.map((e) => `${e.property}(${e.declarations})`).join(', '));
console.log(`  kept (${sum(kept)} flags, ${kept.length} properties):`);
console.log('    ' + kept.map((e) => `${e.property}(${e.declarations}${e.inline ? ',inline' : ''}${e.importantElsewhere ? ',imp-elsewhere' : ''}${e.otherMaxSpec >= e.themeMaxSpec ? ',specificity' : ''})`).join(', '));

fs.writeFileSync(
    path.join(__dirname, 'important-report.json'),
    JSON.stringify({ removable, kept, inlineProps: [...propSet].sort() }, null, 2)
);

// Builds javascripts/dist/fwcc.js and lock.js (for the code in the head and the banner tag): node build.mjs PATH_TO_ESBUILD
// The header carries a checksum of the sources, so a test notices a forgotten build.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const sources = createHash('sha256');
readdirSync(join(here, 'src')).sort().forEach((name) => sources.update(readFileSync(join(here, 'src', name))));
// Not esbuild's own wrapper: it reads the properties of all objects, and stops when a script of the page has put something there.
const module = execFileSync(process.argv[2], [join(here, 'src/index.js'), '--bundle', '--minify', '--format=esm', '--target=es2019', '--charset=ascii', '--legal-comments=none'], { encoding: 'utf8' });
const [, body, start] = /^([^]*?);?export\{([\w$]+) as start\};\s*$/.exec(module);
const code = `var fwConsentRuntime=(()=>{${body};return{start:${start}}})();\n`;
const header = `/*!
 * Feinwerk Consent Control: consent banner
 * Copyright (c) 2026 Feinwerk, Peter Boehlke, https://feinwerk.io
 * License: BSD-3-Clause, https://opensource.org/license/bsd-3-clause
 * sources: ${sources.digest('hex')}
 */
`;
mkdirSync(join(here, '../javascripts/dist'), { recursive: true });
writeFileSync(join(here, '../javascripts/dist/fwcc.js'), header + code);
// without "export" the file holds nothing but the function
const lock = readFileSync(join(here, 'src/lock.js'), 'utf8').replace('export function', 'function');
writeFileSync(join(here, '../javascripts/dist/lock.js'), execFileSync(process.argv[2], ['--minify', '--target=es2015', '--charset=ascii', '--loader=js'], { input: lock }));

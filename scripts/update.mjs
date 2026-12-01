import { readFile, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { moduleSystem } from './module-system.mjs';

const docsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const workspace = path.resolve(process.env.GELL_WORKSPACE ?? path.join(docsRoot, '..'));
const documentPath = path.join(docsRoot, 'PACKAGES.md');
const registry = (process.env.NPM_REGISTRY ?? 'https://registry.npmjs.org').replace(/\/$/, '');

const ROW = /^\| `([^`]+)` \| (.*) \|$/;
const HEADER = '| Package | npm | Local | Module | Summary |';
const SEPARATOR = '| --- | --- | --- | --- | --- |';
const UNPUBLISHED = 'unpublished';
const NONE = '—';

async function npmVersion(name) {
  const response = await fetch(`${registry}/${encodeURIComponent(name)}`, {
    headers: { accept: 'application/vnd.npm.install-v1+json' },
  });
  if (response.status === 404) return UNPUBLISHED;
  if (!response.ok) throw new Error(`${name}: npm registry responded ${response.status}`);
  const metadata = await response.json();
  return metadata['dist-tags']?.latest ?? UNPUBLISHED;
}

async function workspaceManifests() {
  const entries = await readdir(workspace, { withFileTypes: true });
  const manifests = new Map();
  for (const entry of entries) {
    if (!entry.isDirectory() || !/^gell(-|$)/.test(entry.name) || entry.name === 'gell-docs') continue;
    const file = path.join(workspace, entry.name, 'package.json');
    if (!existsSync(file)) continue;
    const manifest = JSON.parse(await readFile(file, 'utf8'));
    manifests.set(manifest.name ?? entry.name, { directory: entry.name, version: manifest.version ?? NONE });
  }
  return manifests;
}

const manifests = await workspaceManifests();
const localVersion = (name) => manifests.get(name)?.version ?? NONE;

function sourceDirectory(name) {
  const candidates = [
    manifests.get(name)?.directory,
    name,
    path.join('gell-promote', name),
  ].filter(Boolean).map((directory) => path.join(workspace, directory));
  return candidates.find((directory) => existsSync(directory));
}

async function localModule(name) {
  const directory = sourceDirectory(name);
  return (directory && (await moduleSystem(directory))) ?? NONE;
}

function parseRow(line) {
  const match = line.match(ROW);
  if (!match) return null;
  const cells = match[2].split(' | ');
  const [npm, local] = cells;
  const module = cells.length > 3 ? cells[2] : NONE;
  const summary = cells.slice(cells.length > 3 ? 3 : 2).join(' | ');
  return { name: match[1], npm, local, module, summary };
}

const lines = (await readFile(documentPath, 'utf8')).split('\n');
const names = lines.map((line) => parseRow(line)?.name).filter(Boolean);

const versions = new Map(
  await Promise.all(
    names.map(async (name) => {
      const npm = await npmVersion(name).catch((error) => {
        console.warn(`warning: ${error.message}; keeping existing npm version`);
        return null;
      });
      const local = localVersion(name);
      const module = await localModule(name);
      return [name, { npm, local, module }];
    }),
  ),
);

const changes = [];
const updated = lines.map((line) => {
  if (/^\| Package \|/.test(line)) return HEADER;
  if (/^\| ---( \| ---)+ \|$/.test(line)) return SEPARATOR;
  const row = parseRow(line);
  if (!row) return line;
  const { npm, local, module } = versions.get(row.name);
  const newNpm = npm ?? row.npm;
  if (newNpm !== row.npm) changes.push(`${row.name} npm: ${row.npm} -> ${newNpm}`);
  if (local !== row.local) changes.push(`${row.name} local: ${row.local} -> ${local}`);
  if (module !== row.module) changes.push(`${row.name} module: ${row.module} -> ${module}`);
  return `| \`${row.name}\` | ${newNpm} | ${local} | ${module} | ${row.summary} |`;
});

await writeFile(documentPath, updated.join('\n'));

console.log(changes.length ? changes.join('\n') : `No changes across ${names.length} packages.`);

const documented = new Set(names);
const missing = [...manifests].filter(([name]) => !documented.has(name));
if (missing.length) {
  console.log(`\nPackages in ${workspace} not yet in PACKAGES.md (add them to a section by hand):`);
  for (const [name, { directory }] of missing) console.log(`  ${name}${name === directory ? '' : ` (${directory}/)`}`);
}

const mismatched = names.filter((name) => {
  const { npm, local } = versions.get(name);
  return npm && npm !== UNPUBLISHED && local !== NONE && npm !== local;
});
if (mismatched.length) {
  console.log('\nLocal version differs from npm:');
  for (const name of mismatched) {
    const { npm, local } = versions.get(name);
    console.log(`  ${name}: npm ${npm}, local ${local}`);
  }
}

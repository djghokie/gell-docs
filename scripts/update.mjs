import { readFile, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const docsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const workspace = path.resolve(process.env.GELL_WORKSPACE ?? path.join(docsRoot, '..'));
const documentPath = path.join(docsRoot, 'PACKAGES.md');
const registry = (process.env.NPM_REGISTRY ?? 'https://registry.npmjs.org').replace(/\/$/, '');

const ROW = /^\| `([^`]+)` \| ([^|]*?) \| ([^|]*?) \| (.*)$/;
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

const lines = (await readFile(documentPath, 'utf8')).split('\n');
const names = lines.map((line) => line.match(ROW)?.[1]).filter(Boolean);

const versions = new Map(
  await Promise.all(
    names.map(async (name) => {
      const npm = await npmVersion(name).catch((error) => {
        console.warn(`warning: ${error.message}; keeping existing npm version`);
        return null;
      });
      const local = localVersion(name);
      return [name, { npm, local }];
    }),
  ),
);

const changes = [];
const updated = lines.map((line) => {
  const match = line.match(ROW);
  if (!match) return line;
  const [, name, oldNpm, oldLocal, rest] = match;
  const { npm, local } = versions.get(name);
  const newNpm = npm ?? oldNpm;
  if (newNpm !== oldNpm) changes.push(`${name} npm: ${oldNpm} -> ${newNpm}`);
  if (local !== oldLocal) changes.push(`${name} local: ${oldLocal} -> ${local}`);
  return `| \`${name}\` | ${newNpm} | ${local} | ${rest}`;
});

await writeFile(documentPath, updated.join('\n'));

console.log(changes.length ? changes.join('\n') : `No version changes across ${names.length} packages.`);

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

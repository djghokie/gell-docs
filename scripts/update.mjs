import { readFile, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { moduleSystem } from './module-system.mjs';
import { pageLink, writePackagePages } from './package-pages.mjs';

const docsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const workspace = path.resolve(process.env.GELL_WORKSPACE ?? path.join(docsRoot, '..'));
const documentPath = path.join(docsRoot, 'PACKAGES.md');
const pagesPath = path.join(docsRoot, 'packages');
const registry = (process.env.NPM_REGISTRY ?? 'https://registry.npmjs.org').replace(/\/$/, '');

const COLUMNS = ['Package', 'npm', 'Local', 'Module', 'gell', 'Summary'];
const GENERATED = ['npm', 'Local', 'Module', 'gell'];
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

function gellDependency(manifest) {
  if (manifest.name === 'gell') return NONE;
  if (manifest.dependencies?.gell) return manifest.dependencies.gell;
  if (manifest.peerDependencies?.gell) return `peer ${manifest.peerDependencies.gell}`;
  if (manifest.devDependencies?.gell) return `dev ${manifest.devDependencies.gell}`;
  return 'No';
}

async function workspaceManifests() {
  const entries = await readdir(workspace, { withFileTypes: true });
  const manifests = new Map();
  for (const entry of entries) {
    if (!entry.isDirectory() || !/^gell(-|$)/.test(entry.name) || entry.name === 'gell-docs') continue;
    const file = path.join(workspace, entry.name, 'package.json');
    if (!existsSync(file)) continue;
    const manifest = JSON.parse(await readFile(file, 'utf8'));
    manifests.set(manifest.name ?? entry.name, {
      directory: entry.name,
      version: manifest.version ?? NONE,
      gell: gellDependency(manifest),
      description: manifest.description,
      dependencies: Object.entries({ ...manifest.peerDependencies, ...manifest.dependencies })
        .filter(([name]) => /^gell(-|$)/.test(name))
        .sort(([a], [b]) => a.localeCompare(b)),
    });
  }
  return manifests;
}

const manifests = await workspaceManifests();

function sourceDirectories(name) {
  const own = manifests.get(name)?.directory ?? name;
  return [own, path.join('gell-promote', name)].filter(
    (directory, index, all) => all.indexOf(directory) === index && existsSync(path.join(workspace, directory)),
  );
}

async function localModule(name) {
  const [directory] = sourceDirectories(name);
  return (directory && (await moduleSystem(path.join(workspace, directory)))) ?? NONE;
}

const splitCells = (line) => line.slice(2, -2).split(/(?<!\\) \| /);
const joinCells = (cells) => `| ${cells.join(' | ')} |`;
const escapeCell = (value) => value.replace(/(?<!\\)\|/g, '\\|');
const isHeader = (line) => line.startsWith('| Package |');
const isSeparator = (line) => /^\| ---( \| ---)+ \|$/.test(line);
const packageName = (line) => line.match(/^\| \[?`([^`]+)`/)?.[1];

const lines = (await readFile(documentPath, 'utf8')).split('\n');
const names = lines.map(packageName).filter(Boolean);

const facts = new Map(
  await Promise.all(
    names.map(async (name) => {
      const npm = await npmVersion(name).catch((error) => {
        console.warn(`warning: ${error.message}; keeping existing npm version`);
        return null;
      });
      return [name, {
        npm,
        Local: manifests.get(name)?.version ?? NONE,
        Module: await localModule(name),
        gell: escapeCell(manifests.get(name)?.gell ?? NONE),
      }];
    }),
  ),
);

const changes = [];
const pages = [];
let columns = COLUMNS;
let section = null;
let subsection = null;
const updated = lines.map((line) => {
  if (line.startsWith('## ')) [section, subsection] = [line.slice(3).trim(), null];
  if (line.startsWith('### ')) subsection = line.slice(4).trim();
  if (isHeader(line)) {
    columns = splitCells(line);
    return joinCells(COLUMNS);
  }
  if (isSeparator(line)) return joinCells(COLUMNS.map(() => '---'));
  const name = packageName(line);
  if (!name) return line;
  const cells = splitCells(line);
  const old = Object.fromEntries(columns.map((column, index) => [column, cells[index]]));
  const found = facts.get(name);
  const row = { ...old, ...found, npm: found.npm ?? old.npm };
  for (const column of GENERATED) {
    if (row[column] !== (old[column] ?? NONE)) changes.push(`${name} ${column}: ${old[column] ?? NONE} -> ${row[column]}`);
  }
  row.Package = `[\`${name}\`](${pageLink(name)})`;
  pages.push({
    ...row,
    name,
    summary: row.Summary,
    group: subsection ? `${section} › ${subsection}` : section,
    directories: sourceDirectories(name),
    description: manifests.get(name)?.description,
    dependsOn: manifests.get(name)?.dependencies ?? [],
    usedBy: [...manifests]
      .filter(([, manifest]) => manifest.dependencies.some(([dependency]) => dependency === name))
      .map(([dependent]) => dependent)
      .sort(),
  });
  return joinCells(COLUMNS.map((column) => row[column] ?? NONE));
});

await writeFile(documentPath, updated.join('\n'));
const { written, stale } = await writePackagePages(pagesPath, pages);

console.log(changes.length ? changes.join('\n') : `No changes across ${names.length} packages.`);
if (written.length) console.log(`\nWrote ${written.length} package page(s) in packages/.`);
if (stale.length) {
  console.log('\nPages in packages/ for packages no longer in PACKAGES.md (delete them by hand):');
  for (const name of stale) console.log(`  ${name}`);
}

const documented = new Set(names);
const missing = [...manifests].filter(([name]) => !documented.has(name));
if (missing.length) {
  console.log(`\nPackages in ${workspace} not yet in PACKAGES.md (add them to a section by hand):`);
  for (const [name, { directory }] of missing) console.log(`  ${name}${name === directory ? '' : ` (${directory}/)`}`);
}

const mismatched = names.filter((name) => {
  const { npm, Local } = facts.get(name);
  return npm && npm !== UNPUBLISHED && Local !== NONE && npm !== Local;
});
if (mismatched.length) {
  console.log('\nLocal version differs from npm:');
  for (const name of mismatched) {
    const { npm, Local } = facts.get(name);
    console.log(`  ${name}: npm ${npm}, local ${Local}`);
  }
}

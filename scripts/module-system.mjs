import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

export const ESM = 'ESM';
export const COMMONJS = 'CommonJS';
export const MIXED = 'Mixed';

const ESM_SYNTAX = /^\s*(import\s+[\w{*'"]|export\s)/m;
const COMMONJS_SYNTAX = /\brequire\(|\bmodule\.exports\b|^\s*exports\.\w+\s*=/m;

async function sourceFiles(directory, root = directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
      if (full !== root && existsSync(path.join(full, 'package.json'))) continue;
      files.push(...(await sourceFiles(full, root)));
    } else if (/\.(c|m)?js$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

async function fileSystem(file) {
  if (file.endsWith('.mjs')) return ESM;
  if (file.endsWith('.cjs')) return COMMONJS;
  const source = await readFile(file, 'utf8');
  if (ESM_SYNTAX.test(source)) return ESM;
  if (COMMONJS_SYNTAX.test(source)) return COMMONJS;
  return null;
}

export async function moduleSystem(directory) {
  const systems = new Set();
  for (const file of await sourceFiles(directory)) {
    const system = await fileSystem(file);
    if (system) systems.add(system);
  }
  if (systems.size > 1) return MIXED;
  return [...systems][0] ?? null;
}

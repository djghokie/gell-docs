import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const START = '<!-- generated:start -->';
const END = '<!-- generated:end -->';
const DEFAULT_TAIL = '\n\n## Notes\n';
const UNPUBLISHED = 'unpublished';

export const pageLink = (name) => `packages/${name}.md`;

function npmCell(name, npm) {
  return npm === UNPUBLISHED ? UNPUBLISHED : `[${npm}](https://www.npmjs.com/package/${name})`;
}

function dependencyList(entries, documented) {
  if (!entries.length) return 'None';
  return entries
    .map(([name, range]) => {
      const label = documented.has(name) ? `[${name}](${name}.md)` : name;
      return `- ${label}${range ? ` \`${range}\`` : ''}`;
    })
    .join('\n');
}

function generated(page, documented) {
  const facts = [
    ['Group', page.group],
    ['npm', npmCell(page.name, page.npm)],
    ['Local version', page.Local],
    ['Module', page.Module],
    ['gell', page.gell],
    ['Location', page.directories.length ? page.directories.map((directory) => `\`${directory}/\``).join(', ') : '—'],
  ];
  if (page.description) facts.push(['package.json description', page.description]);
  return [
    START,
    `[All packages](../PACKAGES.md)`,
    '',
    `# ${page.name}`,
    '',
    page.summary,
    '',
    ...facts.map(([label, value]) => `- **${label}:** ${value}`),
    '',
    '## Depends on',
    '',
    dependencyList(page.dependsOn, documented),
    '',
    '## Used by',
    '',
    dependencyList(page.usedBy.map((name) => [name]), documented),
    END,
  ].join('\n');
}

export async function writePackagePages(directory, pages) {
  await mkdir(directory, { recursive: true });
  const documented = new Set(pages.map((page) => page.name));
  const written = [];
  for (const page of pages) {
    const file = path.join(directory, `${page.name}.md`);
    const existing = existsSync(file) ? await readFile(file, 'utf8') : null;
    const tail = existing?.includes(END) ? existing.slice(existing.indexOf(END) + END.length) : DEFAULT_TAIL;
    const content = generated(page, documented) + tail;
    if (content !== existing) {
      await writeFile(file, content);
      written.push(page.name);
    }
  }
  const stale = (await readdir(directory))
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.slice(0, -3))
    .filter((name) => !documented.has(name));
  return { written, stale };
}

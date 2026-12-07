import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const data = JSON.parse(await readFile(path.join(root, 'story-data.json'), 'utf8'));
const markdown = await readFile(path.join(root, 'ALL_POWER_Narrative_Bible_V5.md'), 'utf8');
const ids = new Set();
for (const mission of data.missions) {
  if (ids.has(mission.id)) throw new Error(`Duplicate mission: ${mission.id}`);
  ids.add(mission.id);
  for (const id of mission.characterIds) {
    if (!data.characters.some(c => c.id === id)) throw new Error(`Unknown character: ${id}`);
  }
  for (const id of mission.historyIds) {
    if (!data.histories.some(h => h.id === id)) throw new Error(`Unknown history: ${id}`);
  }
}
for (const h of data.histories) for (const id of h.missionIds) {
  if (!ids.has(id)) throw new Error(`Unknown mission: ${id}`);
}
for (const r of data.relationships) {
  if (![r.from, r.to].every(id => data.characters.some(c => c.id === id))) throw new Error(`Unknown relationship endpoint: ${r.id}`);
}
const counts = ['main', 'branch', 'epilogue'].map(type => data.missions.filter(m => m.type === type).length);
if (counts.join(',') !== '60,21,8') throw new Error(`Unexpected mission counts: ${counts}`);
if (data.routes.map(r => r.missionIds.length).join(',') !== '3,3,4,5,6') throw new Error('Unexpected branch counts');
if (data.histories.length !== 43 || data.characters.length !== 54) throw new Error('Unexpected index counts');
await mkdir(dist, { recursive: true });
const serialized = JSON.stringify({ ...data, documentMarkdown: markdown }, null, 2).replace(/</g, '\\u003c');
const dataScript = `window.ALL_POWER_DATA = ${serialized};\n`;
await writeFile(path.join(dist, 'data.js'), dataScript);
await writeFile(path.join(dist, 'ALL_POWER_Narrative_Bible_V5.md'), markdown);
const html = await readFile(path.join(dist, 'index.html'), 'utf8');
const css = await readFile(path.join(dist, 'styles.css'), 'utf8');
const app = await readFile(path.join(dist, 'app.js'), 'utf8');
const singleFile = html.replace('<link rel="stylesheet" href="styles.css">', `<style>${css}</style>`)
  .replace('<script src="data.js"></script>', `<script>${dataScript.replace(/<\/script/gi, '<\\/script')}</script>`)
  .replace('<script src="app.js"></script>', `<script>${app.replace(/<\/script/gi, '<\\/script')}</script>`);
await writeFile(path.join(dist, 'ALL_POWER_Interactive.html'), singleFile);
console.log(JSON.stringify({ main: counts[0], branches: counts[1], epilogues: counts[2], characters: data.characters.length, historicalMappings: data.histories.length, relationships: data.relationships.length, singleFile: 'dist/ALL_POWER_Interactive.html', status: 'validated' }));

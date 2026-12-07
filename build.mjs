import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const license = await readFile(path.join(root, 'LICENSE'), 'utf8');
const rightsNotice = '> © 2026 Pannic17。保留所有权利。原创剧情未经书面授权不得复制、改编或再发布；法定例外及平台权限见项目 LICENSE。\n\n';
const data = JSON.parse(await readFile(path.join(root, 'story-data.json'), 'utf8'));
const storylineSource = JSON.parse(await readFile(path.join(root, 'content/storylines.json'), 'utf8'));
data.storylines = storylineSource.lines;
for (const m of data.missions) m.storylineIds = data.storylines.filter(l => l.stages.some(s => s.missionIds.includes(m.id))).map(l => l.id);
const storylineIds = new Set();
const storylineSlugs = new Set();
for (const line of data.storylines) {
  if (storylineIds.has(line.id) || storylineSlugs.has(line.slug)) throw new Error(`Duplicate storyline: ${line.id}`);
  storylineIds.add(line.id);
  storylineSlugs.add(line.slug);
  const seenMissions = new Set();
  for (const stage of line.stages) for (const id of stage.missionIds) {
    const m = data.missions.find(m => m.id === id);
    if (!m || seenMissions.has(id)) throw new Error(`Invalid storyline mission: ${line.id}/${id}`);
    if (m.type === 'branch') throw new Error(`Mutually exclusive branch flattened into storyline: ${id}`);
    seenMissions.add(id);
  }
  for (const id of line.routeIds) if (!data.routes.some(r => r.id === id)) throw new Error(`Unknown storyline route: ${id}`);
}
const coveredMissions = new Set(data.storylines.flatMap(l => l.stages.flatMap(s => s.missionIds)));
for (const m of data.missions.filter(m => m.type !== 'branch')) {
  if (!coveredMissions.has(m.id)) throw new Error(`Mission not covered by any storyline: ${m.id}`);
}
let expansion;
try { expansion = JSON.parse(await readFile(path.join(root, 'content/narrative-expansion.json'), 'utf8')); } catch (error) { if (error.code !== 'ENOENT') throw error; }
if (expansion) for (const m of data.missions) Object.assign(m, expansion.missions[m.id] || {});
let markdown = await readFile(path.join(root, 'ALL_POWER_Narrative_Bible_V5.md'), 'utf8');
const narrativeStart = '<!-- NARRATIVE_EXPANSION_START -->';
const narrativeEnd = '<!-- NARRATIVE_EXPANSION_END -->';
if (expansion) {
  const missing = data.missions.filter(m => !m.story || m.story.length < 4 || !m.dialogue?.length || !m.aftermath);
  if (missing.length) throw new Error(`Incomplete narratives: ${missing.map(m => m.id).join(', ')}`);
  const narrative = m => `### ${m.id} — ${m.titleEn} / ${m.title}\n\n${m.story.join('\n\n')}\n\n${m.dialogue.map(q => `> **${q.speaker}：** ${q.text}`).join('\n>\n')}\n\n**收束：** ${m.aftermath}\n\n`;
  const chapterData = data.acts.concat([{ id: 'E', label: '尾声', title: '最后的幸存者', titleEn: 'The Last Survivor', years: '1972及以后' }]);
  await mkdir(path.join(root, 'docs', 'chapters'), { recursive: true });
  let appendix = `${narrativeStart}\n\n<a id="expanded-narrative"></a>\n\n## 14. 逐任务完整剧情扩写\n\n> 依据V5.0固定设定扩写，参考用户提供V1.0的连续场景、人物互动与城市变化方式。新增场景与对白为本次扩写草案，并非声称恢复了旧版原文。旧版1971年终章、Elijah与Marcus X旧名、主角可死亡等内容不覆盖V5.0。\n\n`;
  for (const a of chapterData) {
    const missions = data.missions.filter(m => m.actId === a.id && m.type !== 'branch');
    let chapter = `# ${a.label} — ${a.titleEn} / ${a.title}\n\n${a.years}\n\n> V5.0剧情扩写草案，固定人物设定与历史边界保持不变。\n\n`;
    if (a.id === 'VII') {
      chapter += '## 分支结构\n\nM55 → M56 → M57 → M58 → M59 → 五条互斥路线之一 → M60 → E01及相应个人尾声 → E08。\n\n';
      chapter += missions.filter(m => m.id !== 'M60').map(narrative).join('');
      for (const r of data.routes) chapter += `## ${r.id} — ${r.titleEn} / ${r.title}\n\n${r.summary}\n\n` + r.missionIds.map(id => narrative(data.missions.find(m => m.id === id))).join('');
      chapter += narrative(data.missions.find(m => m.id === 'M60'));
    } else chapter += missions.map(narrative).join('');
    const file = a.id === 'P' ? 'prologue.md' : a.id === 'E' ? 'epilogue.md' : `act-${['I','II','III','IV','V','VI','VII'].indexOf(a.id)+1}.md`;
    await writeFile(path.join(root, 'docs', 'chapters', file), rightsNotice + chapter.trimEnd() + '\n');
    appendix += `## ${a.label} · ${a.title}\n\n` + chapter.split('> V5.0剧情扩写草案，固定人物设定与历史边界保持不变。\n\n')[1];
  }
  appendix += '\n<a id="storyline-paths"></a>\n\n## 15. 按故事线阅读\n\n人物与主题线可以交叉，五条终章路线互斥。下列阶段为同一任务全文的不同阅读编排，不改变V5.0固定事实。每条线另见docs/storylines下的独立文档。\n\n';
  for (const line of data.storylines) {
    appendix += `### ${line.id} — ${line.title} / ${line.subtitle}\n\n${line.opening}\n\n`;
    appendix += '| 阶段 | 剧情走向 | 对应任务 |\n|---|---|---|\n' + line.stages.map(s => `| ${s.title}（${s.years}） | ${s.summary} | ${s.missionIds.join('、')} |`).join('\n') + '\n\n';
    appendix += `**最终去向：** ${line.ending}\n\n`;
  }
  appendix += `${narrativeEnd}\n`;
  if (markdown.includes(narrativeStart)) markdown = markdown.slice(0, markdown.indexOf(narrativeStart)) + appendix;
  else markdown += '\n' + appendix;
  if (!markdown.includes('[逐任务完整剧情扩写]')) markdown = markdown.replace('- [史实核对来源](#sources)', '- [史实核对来源](#sources)\n- [逐任务完整剧情扩写](#expanded-narrative)');
  if (!markdown.includes('[按故事线阅读]')) markdown = markdown.replace('- [逐任务完整剧情扩写](#expanded-narrative)', '- [逐任务完整剧情扩写](#expanded-narrative)\n- [按故事线阅读](#storyline-paths)');
  await writeFile(path.join(root, 'ALL_POWER_Narrative_Bible_V5.md'), markdown);
}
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
await writeFile(path.join(dist, '.nojekyll'), '');
await writeFile(path.join(dist, 'LICENSE.txt'), license);
const escapeHtml = text => text.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const licensePage = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>版权与使用限制 | ALL POWER</title><style>body{margin:0;background:#f4f3eb;color:#222b25;font:16px/1.85 system-ui,sans-serif}main{max-width:850px;margin:auto;padding:32px 24px}a{color:#a4322c}pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere}h1{font-size:28px}</style></head><body><main><a href="index.html">← 返回叙事档案</a><h1>版权与使用限制</h1><p>本项目采用专有许可，保留所有权利。公开展示不代表授权复用。</p><p><a href="LICENSE.txt" download>下载完整许可声明</a></p><pre>${escapeHtml(license)}</pre></main></body></html>\n`;
await writeFile(path.join(dist, 'license.html'), licensePage);
const serialized = JSON.stringify({ ...data, documentMarkdown: markdown }, null, 2).replace(/</g, '\\u003c');
const dataScript = `window.ALL_POWER_DATA = ${serialized};\n`;
await writeFile(path.join(dist, 'data.js'), dataScript);
await writeFile(path.join(dist, 'ALL_POWER_Narrative_Bible_V5.md'), markdown);
const html = await readFile(path.join(dist, 'index.html'), 'utf8');
await writeFile(path.join(dist, 'storylines.html'), html.replace('<body>', '<body data-view="storylines">').replace(/<title>.*?<\/title>/, '<title>按故事线阅读 | ALL POWER V5.0</title>'));
await mkdir(path.join(root, 'docs', 'storylines'), { recursive: true });
const fullNarrative = m => `### ${m.id} — ${m.titleEn} / ${m.title}\n\n${m.story.join('\n\n')}\n\n${m.dialogue.map(q => `> **${q.speaker}：** ${q.text}`).join('\n>\n')}\n\n**收束：** ${m.aftermath}\n\n`;
let storylineIndex = '# 按故事线阅读\n\n人物与主题线可以交叉；五条终章路线互斥。全文复用V5.0任务扩写，固定设定与历史边界保持不变。\n\n';
for (const line of data.storylines) {
  const file = `storyline-${line.slug}.html`;
  await writeFile(path.join(dist, file), html.replace('<body>', `<body data-storyline="${line.slug}">`).replace(/<title>.*?<\/title>/, `<title>${line.title} · ${line.subtitle} | ALL POWER V5.0</title>`));
  let text = `# ${line.title}\n\n## ${line.subtitle}\n\n${line.opening}\n\n## 最终去向\n\n${line.ending}\n\n`;
  for (const stage of line.stages) {
    text += `## ${stage.title}（${stage.years}）\n\n${stage.summary}\n\n` + stage.missionIds.map(id => fullNarrative(data.missions.find(m => m.id === id))).join('');
    if (stage.kind === 'fork') text += '### 终章分流\n\n' + line.routeIds.map(id => { const r = data.routes.find(r => r.id === id); return `- [${r.title}](route-${id.toLowerCase()}.md)：${r.summary}`; }).join('\n') + '\n\n';
  }
  await writeFile(path.join(root, 'docs', 'storylines', `${line.slug}.md`), rightsNotice + text.trimEnd() + '\n');
  storylineIndex += `- [${line.title}：${line.subtitle}](${line.slug}.md)\n`;
}
storylineIndex += '\n## 五条终章路线\n\n';
for (const r of data.routes) {
  await writeFile(path.join(dist, `route-${r.id.toLowerCase()}.html`), html.replace('<body>', `<body data-route="${r.id}">`).replace(/<title>.*?<\/title>/, `<title>${r.title} · 终章路线 | ALL POWER V5.0</title>`));
  const missionIds = ['M55', 'M56', 'M57', 'M58', 'M59', ...r.missionIds, 'M60'];
  let text = `# ${r.id} — ${r.titleEn} / ${r.title}\n\n革命高点：${r.peak}\n\n${r.summary}\n\n> 本页只串联本条路线。其他四条互斥，不是后续章节。所有路线汇入M60，E01固定，其余个人结局按条件组合。\n\n`;
  text += missionIds.map(id => fullNarrative(data.missions.find(m => m.id === id))).join('');
  text += '## 尾声候选\n\n' + data.missions.filter(m => m.type === 'epilogue').map(fullNarrative).join('');
  await writeFile(path.join(root, 'docs', 'storylines', `route-${r.id.toLowerCase()}.md`), rightsNotice + text.trimEnd() + '\n');
  storylineIndex += `- [${r.title}](route-${r.id.toLowerCase()}.md)\n`;
}
await writeFile(path.join(root, 'docs', 'storylines', 'README.md'), storylineIndex);
for (const a of data.acts.concat([{ id: 'E', title: '最后的幸存者', label: '尾声' }])) {
  const file = a.id === 'P' ? 'prologue.html' : a.id === 'E' ? 'epilogue.html' : `act-${['I','II','III','IV','V','VI','VII'].indexOf(a.id)+1}.html`;
  const page = html.replace('<body>', `<body data-chapter="${a.id}">`).replace(/<title>.*?<\/title>/, `<title>${a.label} · ${a.title} | ALL POWER V5.0</title>`);
  await writeFile(path.join(dist, file), page);
}
const css = await readFile(path.join(dist, 'styles.css'), 'utf8');
const app = await readFile(path.join(dist, 'app.js'), 'utf8');
const storylineApp = await readFile(path.join(dist, 'storylines.js'), 'utf8');
const singleFile = html.replace('<body>', '<body data-single="true">').replace('<link rel="stylesheet" href="styles.css">', `<style>${css}</style>`)
  .replace('href="license.html"', `href="data:text/plain;charset=utf-8,${encodeURIComponent(license).replace(/'/g, '%27')}" download="LICENSE.txt"`)
  .replace('<script src="data.js"></script>', `<script>${dataScript.replace(/<\/script/gi, '<\\/script')}</script>`)
  .replace('<script src="storylines.js"></script>', `<script>${storylineApp.replace(/<\/script/gi, '<\\/script')}</script>`)
  .replace('<script src="app.js"></script>', `<script>${app.replace(/<\/script/gi, '<\\/script')}</script>`);
await writeFile(path.join(dist, 'ALL_POWER_Interactive.html'), singleFile);
console.log(JSON.stringify({ main: counts[0], branches: counts[1], epilogues: counts[2], storylines: data.storylines.length, routePages: data.routes.length, characters: data.characters.length, historicalMappings: data.histories.length, relationships: data.relationships.length, singleFile: 'dist/ALL_POWER_Interactive.html', status: 'validated' }));

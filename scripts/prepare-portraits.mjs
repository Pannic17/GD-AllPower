import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
const root = fileURLToPath(new URL("../", import.meta.url));
const manifest = JSON.parse(await readFile(process.argv[2], "utf8"));
await mkdir(`${root}/public/portraits`, { recursive: true });
await mkdir(`${root}/art/portraits`, { recursive: true });
await mkdir(`${root}/docs/assets`, { recursive: true });
const profiles = JSON.parse(
  await readFile(root + "/content/people.json", "utf8"),
).characters;
const portraitPath = (id) => profiles.find((p) => p.id === id).portrait.src;
let total = 0;
for (const item of manifest.images) {
  const out = `${root}/public/${portraitPath(item.id)}`;
  await copyFile(
    item.source,
    `${root}/art/${portraitPath(item.id).replace(/\.webp$/, ".png")}`,
  );
  const info = await sharp(item.source)
    .resize({ width: item.id === "C05" ? 1000 : 768, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(out);
  total += info.size;
}
let doc =
  "# 人物肖像生成记录\n\n使用内置 image_gen 生成。全部均为虚构角色概念图，不是历史照片、真实人物肖像或定稿外观。网页一般使用768像素宽WebP；Simone专属肖像使用1000像素宽WebP；原始选定PNG保留在本地 art/portraits/，不随Git发布。\n\n## 共用提示词\n\n" +
  manifest.commonPrompt +
  "\n\n## 各角色提示词\n\n";
for (const item of manifest.images)
  doc += `### ${item.id}\n\n${item.subject}\n\n${item.backgroundPrompt ? `背景编辑提示词：${item.backgroundPrompt}\n\n` : ""}网页资产：public/${portraitPath(item.id)}\n\n`;
doc =
  doc
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trimEnd() + "\n";
await writeFile(`${root}/docs/assets/Character_Portrait_Prompts.md`, doc);
const width = 900,
  height = Math.ceil(manifest.images.length / 6) * 220;
const pieces = [];
for (let i = 0; i < manifest.images.length; i++) {
  const item = manifest.images[i],
    x = (i % 6) * 150,
    y = Math.floor(i / 6) * 220;
  const thumb = await sharp(
    `${root}/public/${portraitPath(item.id)}`,
  )
    .resize(140, 187, { fit: "cover" })
    .png()
    .toBuffer();
  pieces.push({ input: thumb, left: x + 5, top: y });
  const label = Buffer.from(
    `<svg width="150" height="30"><text x="75" y="20" fill="#ddd8d2" font-size="15" text-anchor="middle">${item.id}</text></svg>`,
  );
  pieces.push({ input: label, left: x, top: y + 187 });
}
await sharp({ create: { width, height, channels: 3, background: "#2c2c2c" } })
  .composite(pieces)
  .png()
  .toFile(process.argv[3]);
console.log({ portraits: manifest.images.length, webpBytes: total });

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
const root = fileURLToPath(new URL("../", import.meta.url));
const manifest = JSON.parse(await fs.readFile(process.argv[2], "utf8"));
const data = JSON.parse(
  await fs.readFile(path.join(root, "content/chapter-art.json"), "utf8"),
);
const planned = data.chapters.flatMap((group) =>
  group.artworks.map((art, index) => ({
    ...art,
    chapterId: group.chapterId,
    index: index + 1,
  })),
);
if (
  manifest.length !== planned.length ||
  new Set(manifest.map((a) => a.id)).size !== planned.length
)
  throw new Error("Expected a complete, unique chapter art manifest");
let doc =
  "# 逐幕主题概念图生成记录\n\n使用内置image_gen生成，按9组30张逐幅制作。普通章节3张，第七幕共同前奏1张及五条互斥路线各1张。网页为1600像素宽WebP；原始选定PNG保存于本地art/chapters，不随Git发布。所有画面为本作原创虚构概念，非历史照片，环境人物不作为核心人物外貌定案。\n\n";
const thumbs = [];
for (let i = 0; i < planned.length; i++) {
  const art = planned[i],
    input = manifest.find((m) => m.id === art.id);
  if (!input?.source || !input.prompt)
    throw new Error("Missing generated source: " + art.id);
  if (!/^chapters\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/.test(art.src))
    throw new Error("Invalid chapter asset path");
  const out = path.join(root, "public", art.src),
    raw = path.join(root, "art", art.src.replace(/\.webp$/, ".png"));
  await fs.mkdir(path.dirname(out), { recursive: true });
  await fs.mkdir(path.dirname(raw), { recursive: true });
  await fs.copyFile(input.source, raw);
  await sharp(input.source)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(out);
  doc +=
    "## " +
    art.chapterId +
    " / " +
    art.title +
    "\n\n关联任务：" +
    art.missionIds.join("、") +
    (art.routeId ? "；互斥路线：" + art.routeId : "") +
    "。\n\n" +
    input.prompt +
    "\n\n网页资产：public/" +
    art.src +
    "\n\n原始PNG：art/" +
    art.src.replace(/\.webp$/, ".png") +
    "\n\n";
  const thumbnail = await sharp(out)
    .resize(320, 180, { fit: "contain", background: "#2c2c2c" })
    .png()
    .toBuffer();
  thumbs.push({
    input: thumbnail,
    left: (i % 5) * 320,
    top: Math.floor(i / 5) * 210,
  });
  const label = Buffer.from(
    '<svg width="320" height="30"><text x="10" y="20" fill="#ddd8d2" font-family="Arial" font-size="14">' +
      art.chapterId +
      " / " +
      art.index +
      " " +
      (art.routeId || art.missionIds.join(", ")) +
      "</text></svg>",
  );
  thumbs.push({
    input: label,
    left: (i % 5) * 320,
    top: Math.floor(i / 5) * 210 + 180,
  });
}
await fs.writeFile(
  path.join(root, "docs/assets/Chapter_Art_Prompts.md"),
  doc.trimEnd() + "\n",
);
if (process.argv[3])
  await sharp({
    create: {
      width: 1600,
      height: Math.ceil(planned.length / 5) * 210,
      channels: 3,
      background: "#2c2c2c",
    },
  })
    .composite(thumbs)
    .jpeg({ quality: 88 })
    .toFile(process.argv[3]);
console.log(
  JSON.stringify({ prepared: planned.length, groups: data.chapters.length }),
);

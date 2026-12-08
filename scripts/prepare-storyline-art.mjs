import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("../", import.meta.url));
const manifest = JSON.parse(await fs.readFile(process.argv[2], "utf8"));
const data = JSON.parse(
  await fs.readFile(path.join(root, "content/storyline-art.json"), "utf8"),
);
const planned = data.lines.flatMap((g) =>
  g.artworks.map((art, index) => ({
    ...art,
    storylineId: g.storylineId,
    index: index + 1,
  })),
);
if (
  manifest.length !== planned.length ||
  new Set(manifest.map((m) => m.id)).size !== planned.length
)
  throw new Error("Expected a complete, unique storyline artwork manifest");
let doc =
  "# 不同故事线主题概念图生成记录\n\n2026-12-08，使用内置image_gen逐幅生成7组21张原创图。概览页保持精简，图片仅在各故事线详情页展示。网页副本等比例缩放至1600像素宽并压缩为WebP；选定原始PNG保存在art/storylines，不随Git发布。环境人物不作为核心人物外貌定案。\n\n";
const thumbs = [];
for (let i = 0; i < planned.length; i++) {
  const art = planned[i],
    input = manifest.find((m) => m.id === art.id);
  if (!input?.source || !input.prompt)
    throw new Error("Missing generated source: " + art.id);
  if (!/^storylines\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/.test(art.src))
    throw new Error("Invalid asset path");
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
    art.storylineId +
    " / " +
    art.title +
    "\n\n阶段：" +
    art.stageId +
    "；关联任务：" +
    art.missionIds.join("、") +
    "。\n\n" +
    input.prompt +
    "\n\n网页资产：public/" +
    art.src +
    "\n\n原始PNG：art/" +
    art.src.replace(/\.webp$/, ".png") +
    "\n\n";
  if (process.argv[3]) {
    thumbs.push({
      input: await sharp(out)
        .resize(400, 225, { fit: "contain", background: "#2c2c2c" })
        .png()
        .toBuffer(),
      left: (i % 3) * 400,
      top: Math.floor(i / 3) * 255,
    });
    const label = Buffer.from(
      '<svg width="400" height="30"><text x="10" y="20" fill="#ddd8d2" font-family="Arial" font-size="14">' +
        art.storylineId +
        " / " +
        art.index +
        " / " +
        art.missionIds.join(", ") +
        "</text></svg>",
    );
    thumbs.push({
      input: label,
      left: (i % 3) * 400,
      top: Math.floor(i / 3) * 255 + 225,
    });
  }
}
await fs.writeFile(
  path.join(root, "docs/assets/Storyline_Art_Prompts.md"),
  doc.trimEnd() + "\n",
);
if (process.argv[3])
  await sharp({
    create: {
      width: 1200,
      height: Math.ceil(planned.length / 3) * 255,
      channels: 3,
      background: "#2c2c2c",
    },
  })
    .composite(thumbs)
    .jpeg({ quality: 88 })
    .toFile(process.argv[3]);
console.log(
  JSON.stringify({ prepared: planned.length, groups: data.lines.length }),
);

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export async function generatePartyLab(root, archive) {
  const data = JSON.parse(
    await readFile(path.join(root, "content/party-dynamics.json"), "utf8"),
  );
  const votes = JSON.parse(
    await readFile(path.join(root, "content/party-votes.json"), "utf8"),
  );
  const missionIds = new Set(archive.missions.map((mission) => mission.id));
  const keys = ["community", "autonomy", "pressure", "organization", "strain"];
  if (
    data.milestones.length < 10 ||
    new Set(data.milestones.map((point) => point.id)).size !==
      data.milestones.length
  )
    throw new Error("Invalid interactive party milestones");
  for (const point of data.milestones) {
    if (
      !point.missionIds.length ||
      point.missionIds.some((id) => !missionIds.has(id))
    )
      throw new Error("Invalid party lab mission: " + point.id);
    for (const key of keys) {
      const value = point.values[key];
      if (value === null && key === "strain") continue;
      if (
        typeof value !== "number" ||
        !Number.isFinite(value) ||
        value < 0 ||
        value > 100
      )
        throw new Error("Invalid illustrative trend: " + point.id + "." + key);
    }
  }
  if (
    data.milestones[0].values.organization !== 0 ||
    data.milestones.at(-1).values.organization !== 0 ||
    data.milestones.at(-1).values.community <= 0
  )
    throw new Error("Party and community must have different ending states");
  if (
    data.routes.length !== archive.routes.length ||
    new Set(data.routes.map((route) => route.id)).size !==
      archive.routes.length ||
    data.routes.some(
      (route) => !archive.routes.some((existing) => existing.id === route.id),
    )
  )
    throw new Error("Incomplete mutually exclusive route previews");
  if (
    votes.party.options.some(
      (option) =>
        option.trey <= 50 ||
        option.trey + option.robert + option.abstain !== 100,
    )
  )
    throw new Error("Illustrative votes must preserve the M47 decision");
  const guide = await readFile(
    path.join(root, "docs/Party_Interaction_Lab.md"),
    "utf8",
  );
  if (!guide.startsWith("# ALL POWER") || !guide.includes("M60"))
    throw new Error("Party lab guide missing");
  await writeFile(
    path.join(root, "public/ALL_POWER_Party_Interaction_Lab.md"),
    guide,
  );
  const markdown = guide
    .replace(/^> ©[^\n]*\n\n/m, "")
    .replace(/^(#{1,5}) /gm, "#$1 ");
  return {
    markdown,
    milestoneCount: data.milestones.length,
    routeCount: data.routes.length,
  };
}

import source from "../../content/party-timeline.json";
import { archive } from "./archive";
import { chapterConceptGallery } from "./chapter-art";
import { party } from "./parties";

export const partyTimeline = source.map((entry) => {
  const phase = party.phases.find((item) => item.id === entry.phaseId);
  const leadership = archive.leadership.find(
    (item) => item.missions === entry.leadershipMissions,
  );
  const art = chapterConceptGallery.find((item) => item.id === entry.artId);
  if (!phase || !leadership || !art)
    throw new Error(`Incomplete party timeline entry: ${entry.phaseId}`);
  return { ...entry, phase, leadership, art };
});

import source from "../../content/party-timeline.json";
import events from "../../content/party-era-events.json";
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

type EraEntry = (typeof partyTimeline)[number];
type EventEntry = (typeof events)[number];
export type PartyEraScreen =
  | { kind: "era"; id: string; entry: EraEntry }
  | { kind: "event"; id: string; event: EventEntry; art: EraEntry["art"] };

// A turning point is its own reading screen, never an additional leadership term.
export const partyEraScreens: PartyEraScreen[] = [];
for (const entry of partyTimeline) {
  partyEraScreens.push({ kind: "era", id: entry.phaseId, entry });
  for (const event of events.filter(
    (item) => item.afterPhaseId === entry.phaseId,
  )) {
    const art = chapterConceptGallery.find((item) => item.id === event.artId);
    if (!art) throw new Error(`Missing party event illustration: ${event.id}`);
    partyEraScreens.push({ kind: "event", id: event.id, event, art });
  }
}

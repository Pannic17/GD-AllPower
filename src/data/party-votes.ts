import source from "../../content/party-votes.json";

export const partyVotes = source;
export type PartyVoteChoice = "trey" | "robert" | "both";
export type CityInputKey =
  "services" | "coalition" | "mobilization" | "pressure";
export type CityInputs = Record<CityInputKey, number>;
export type ElectionOutcome = "window" | "no-majority" | "tied";
export const municipalInputs: CityInputs = {
  ...source.municipal.defaultInputs,
};

for (const option of source.party.options) {
  const values = [option.trey, option.robert, option.abstain];
  if (
    values.some((value) => !Number.isFinite(value) || value < 0) ||
    values.reduce((total, value) => total + value, 0) !== 100 ||
    option.trey <= 50
  )
    throw new Error(`Invalid canonical party vote illustration: ${option.id}`);
}
if (
  source.municipal.groups.reduce((total, group) => total + group.weight, 0) !==
  100
)
  throw new Error("Illustrative voter group weights must sum to 100");

const clamp = (value: number, minimum = 0, maximum = 100) =>
  Math.min(maximum, Math.max(minimum, Number.isFinite(value) ? value : 0));
const round = (value: number) => Math.round(value * 10) / 10;

export function simulatePartyVote(choice: PartyVoteChoice) {
  const option =
    source.party.options.find((item) => item.id === choice) ||
    source.party.options.find(
      (item) => item.id === source.party.defaultChoice,
    )!;
  return {
    choice: option.id,
    votes: {
      trey: option.trey,
      robert: option.robert,
      abstain: option.abstain,
    },
    consequence: option.consequence,
    winner: "trey" as const,
    robertRemainsInCity: true,
  };
}

export function summarizeVotes(upfUnits: number, otherUnits: number) {
  const upf = Math.max(0, Number.isFinite(upfUnits) ? upfUnits : 0);
  const other = Math.max(0, Number.isFinite(otherUnits) ? otherUnits : 0);
  const total = upf + other;
  const upfShare = total > 0 ? (upf / total) * 100 : 50;
  const otherShare = 100 - upfShare;
  const outcome: ElectionOutcome =
    upf > other ? "window" : upf < other ? "no-majority" : "tied";
  const displayUpf = round(upfShare);
  return {
    upf: upfShare,
    other: otherShare,
    outcome,
    display: { upf: displayUpf, other: round(100 - displayUpf) },
    roundedTie: outcome !== "tied" && displayUpf === 50,
    hasVotes: total > 0,
  };
}

export function simulateCityElection(input: CityInputs) {
  const normalized = Object.fromEntries(
    Object.keys(municipalInputs).map((key) => [
      key,
      clamp(input[key as CityInputKey]) / 100,
    ]),
  ) as CityInputs;
  const groups = source.municipal.groups.map((group) => {
    const support = clamp(
      group.supportBase +
        group.serviceEffect * normalized.services +
        group.coalitionEffect * normalized.coalition -
        group.pressureEffect * normalized.pressure,
      5,
      95,
    );
    const turnout = clamp(
      group.turnoutBase +
        group.mobilizationEffect * normalized.mobilization +
        group.coalitionTurnoutEffect * normalized.coalition -
        group.pressureTurnoutEffect * normalized.pressure,
      5,
      95,
    );
    const participated = (group.weight * turnout) / 100;
    return {
      id: group.id,
      label: group.label,
      weight: group.weight,
      support,
      turnout,
      participated,
      upfUnits: (participated * support) / 100,
      otherUnits: (participated * (100 - support)) / 100,
    };
  });
  const weight = groups.reduce((total, group) => total + group.weight, 0);
  const participated = groups.reduce(
    (total, group) => total + group.participated,
    0,
  );
  return {
    groups,
    shares: summarizeVotes(
      groups.reduce((total, group) => total + group.upfUnits, 0),
      groups.reduce((total, group) => total + group.otherUnits, 0),
    ),
    support:
      weight > 0
        ? groups.reduce(
            (total, group) => total + group.weight * group.support,
            0,
          ) / weight
        : 0,
    turnout: weight > 0 ? (participated / weight) * 100 : 0,
    partyCollapses: true,
  };
}

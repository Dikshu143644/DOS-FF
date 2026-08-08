export type LiveMatch = {
  id: string;
  team: string;
  opponent: string;
  score: string;
  map: string;
  status: "LIVE" | "REVIEW" | "LOCKED";
};

export const liveMatches: LiveMatch[] = [
  {
    id: "alpha-omega",
    team: "Team Alpha",
    opponent: "Team Omega",
    score: "1-0",
    map: "Erangel",
    status: "LIVE"
  },
  {
    id: "vortex-origin",
    team: "Team Vortex",
    opponent: "Team Origin",
    score: "0-1",
    map: "Bermuda",
    status: "REVIEW"
  },
  {
    id: "infinity-dynasty",
    team: "Team Infinity",
    opponent: "Team Dynasty",
    score: "1-1",
    map: "Erangel",
    status: "LOCKED"
  }
];

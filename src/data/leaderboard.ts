export type LeaderboardTeam = {
  rank: number;
  name: string;
  game: "BGMI" | "FREE_FIRE";
  points: number;
  wins: number;
  integrity: number;
};

export const leaderboardTeams: LeaderboardTeam[] = [
  { rank: 1, name: "Team Alpha", game: "BGMI", points: 12540, wins: 15, integrity: 100 },
  { rank: 2, name: "Team Origin", game: "FREE_FIRE", points: 11880, wins: 13, integrity: 99 },
  { rank: 3, name: "Team Vortex", game: "BGMI", points: 10720, wins: 11, integrity: 100 },
  { rank: 4, name: "Team Dynasty", game: "FREE_FIRE", points: 9840, wins: 9, integrity: 98 },
  { rank: 5, name: "Team Infinity", game: "BGMI", points: 9360, wins: 8, integrity: 99 }
];

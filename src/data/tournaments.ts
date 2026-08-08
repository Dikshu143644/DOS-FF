import { dosArenaAssets } from "@/data/assets";

export type GameCode = "BGMI" | "FREE_FIRE";

export type TournamentStatus =
  | "LIVE"
  | "UPCOMING"
  | "REGISTRATION_OPEN"
  | "COMPLETED"
  | "STARTING_SOON";

export type Tournament = {
  id: string;
  slug: string;
  title: string;
  game: GameCode;
  mode: string;
  status: TournamentStatus;
  teamsRegistered: number;
  teamCapacity: number;
  prizePool: number;
  entryFee?: number;
  map?: string;
  deadline?: string;
  imageSrc: string;
  artworkSrc: string;
  organizer: {
    name: string;
    verified: boolean;
    logoSrc: string;
  };
  summary: string;
  schedule: string[];
  rules: string[];
  evidenceRequirements: string[];
};

export const tournaments: Tournament[] = [
  {
    id: "dos-cup-5",
    slug: "dos-arena-cup",
    title: "DOS Arena Cup",
    game: "BGMI",
    mode: "Squad TPP",
    status: "LIVE",
    teamsRegistered: 32,
    teamCapacity: 32,
    prizePool: 1250000,
    entryFee: 399,
    map: "Erangel",
    deadline: "Today, 18:30 IST",
    imageSrc: dosArenaAssets.maps.erangel,
    artworkSrc: dosArenaAssets.characters.bgmi.classicSoldier,
    organizer: {
      name: "DOS Arena Esports",
      verified: true,
      logoSrc: dosArenaAssets.brand.logo
    },
    summary:
      "A verified squad battle with check-in, match-room release controls, evidence windows and human-reviewed fair-play enforcement.",
    schedule: ["Qualifiers - Today 7:30 PM IST", "Finals - Tomorrow 8:00 PM IST"],
    rules: ["Squad TPP only", "Server time is authoritative", "No account sharing"],
    evidenceRequirements: [
      "Submit gameplay recording within 15 minutes when requested",
      "Keep device and UID visible during disputes",
      "Appeals are protected and reviewed by humans"
    ]
  },
  {
    id: "free-fire-arena",
    slug: "free-fire-arena",
    title: "Free Fire Arena",
    game: "FREE_FIRE",
    mode: "Clash Squad",
    status: "REGISTRATION_OPEN",
    teamsRegistered: 104,
    teamCapacity: 128,
    prizePool: 750000,
    entryFee: 249,
    map: "Bermuda",
    deadline: "Jul 18, 2026 20:00 IST",
    imageSrc: dosArenaAssets.maps.bermuda,
    artworkSrc: dosArenaAssets.characters.freeFire.chrono,
    organizer: {
      name: "DOS Arena Esports",
      verified: true,
      logoSrc: dosArenaAssets.brand.logo
    },
    summary:
      "Fast bracket play for verified Free Fire squads with secure lobby handling and audited results.",
    schedule: ["Registration closes Jul 18", "Round 1 starts Jul 19 7:00 PM IST"],
    rules: ["Registered UID required", "Captain confirms roster", "One appeal per match"],
    evidenceRequirements: [
      "Final scoreboard screenshot",
      "Short gameplay clip for reported rounds",
      "Human reviewer decision log"
    ]
  },
  {
    id: "rush-hour",
    slug: "rush-hour",
    title: "Rush Hour",
    game: "BGMI",
    mode: "Duo TPP",
    status: "STARTING_SOON",
    teamsRegistered: 62,
    teamCapacity: 64,
    prizePool: 350000,
    entryFee: 149,
    map: "Erangel",
    deadline: "Server release in 45 minutes",
    imageSrc: dosArenaAssets.hero.background,
    artworkSrc: dosArenaAssets.weapons.bgmiAkmGlacier,
    organizer: {
      name: "DOS Arena Labs",
      verified: true,
      logoSrc: dosArenaAssets.brand.logo
    },
    summary:
      "A compact duo sprint with locked credentials and server-authoritative countdowns.",
    schedule: ["Check-in opens 6:30 PM IST", "Room releases 7:15 PM IST"],
    rules: ["Duo only", "Room credentials remain locked until release", "No emulator mixing"],
    evidenceRequirements: [
      "Match result screenshot",
      "Replay clip when a dispute is raised",
      "Two-reviewer requirement for high-impact decisions"
    ]
  }
];

export function getTournamentBySlug(slug: string) {
  return tournaments.find((tournament) => tournament.slug === slug);
}

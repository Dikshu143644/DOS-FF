export type NavigationItem = {
  label: string;
  href: string;
};

export const mainNavigation: NavigationItem[] = [
  { label: "Tournaments", href: "/tournaments" },
  { label: "Leaderboard", href: "/leaderboard" },
  { label: "Teams", href: "/teams" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Fair Play", href: "/fair-play" }
];

export const bottomNavigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Tournaments", href: "/tournaments" },
  { label: "Leaderboard", href: "/leaderboard" },
  { label: "Teams", href: "/teams" },
  { label: "Profile", href: "/dashboard" }
];

export const footerNavigation = {
  platform: [
    { label: "Tournaments", href: "/tournaments" },
    { label: "Brackets", href: "/brackets" },
    { label: "Leaderboard", href: "/leaderboard" },
    { label: "Team Lobby", href: "/team-lobby" }
  ],
  trust: [
    { label: "Fair Play", href: "/fair-play" },
    { label: "Integrity Console", href: "/integrity" },
    { label: "Organizer Tools", href: "/organizer" },
    { label: "Help Center", href: "/help" }
  ]
};

import { dosArenaAssets } from "@/data/assets";

export type Reward = {
  id: string;
  title: string;
  category: "Weapon skin" | "Character outfit" | "Vehicle skin" | "Map access" | "Crate reward";
  rarity: "Elite" | "Epic" | "Legendary";
  imageSrc: string;
  fit: "contain" | "cover";
  description: string;
};

export const rewards: Reward[] = [
  {
    id: "akm-glacier",
    title: "AKM Glacier",
    category: "Weapon skin",
    rarity: "Legendary",
    imageSrc: dosArenaAssets.weapons.bgmiAkmGlacier,
    fit: "contain",
    description: "A sharp BGMI weapon skin for podium finishers."
  },
  {
    id: "mp40-cobra",
    title: "MP40 Cobra",
    category: "Weapon skin",
    rarity: "Epic",
    imageSrc: dosArenaAssets.weapons.freeFireMp40Cobra,
    fit: "contain",
    description: "Free Fire reward with tournament-only drop eligibility."
  },
  {
    id: "chrono-outfit",
    title: "Chrono Outfit",
    category: "Character outfit",
    rarity: "Elite",
    imageSrc: dosArenaAssets.characters.freeFire.chrono,
    fit: "contain",
    description: "Character reward preview preserved from supplied art."
  },
  {
    id: "uaz-skullcrusher",
    title: "UAZ Skullcrusher",
    category: "Vehicle skin",
    rarity: "Legendary",
    imageSrc: dosArenaAssets.vehicles.bgmiUaz,
    fit: "contain",
    description: "BGMI vehicle skin for high-integrity season leaders."
  },
  {
    id: "bermuda-map",
    title: "Bermuda Access",
    category: "Map access",
    rarity: "Epic",
    imageSrc: dosArenaAssets.maps.bermuda,
    fit: "cover",
    description: "Priority slots for featured Free Fire map events."
  }
];

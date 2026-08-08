export const dosArenaAssets = {
  brand: {
    name: "DOS Arena",
    logo: "/assets/dos-arena/logos/dos-arena-logo.svg"
  },
  hero: {
    background: "/assets/dos-arena/backgrounds/hero-background.webp",
    mapBackground: "/assets/dos-arena/backgrounds/map-background.webp",
    trophy: "/assets/dos-arena/trophy/dos-arena-trophy.png",
    bgmiCharacter: "/assets/dos-arena/characters/bgmi/classic-soldier.png",
    freeFireCharacter: "/assets/dos-arena/characters/free-fire/chrono.png"
  },
  characters: {
    bgmi: {
      classicSoldier: "/assets/dos-arena/characters/bgmi/classic-soldier.png"
    },
    freeFire: {
      chrono: "/assets/dos-arena/characters/free-fire/chrono.png"
    }
  },
  weapons: {
    bgmiAkmGlacier: "/assets/dos-arena/weapons/bgmi/akm-glacier.png",
    freeFireMp40Cobra: "/assets/dos-arena/weapons/free-fire/mp40-cobra.png"
  },
  vehicles: {
    bgmiUaz: "/assets/dos-arena/vehicles/bgmi/uaz-skullcrusher.png",
    freeFireJeep: "/assets/dos-arena/vehicles/free-fire/purple-jeep.png"
  },
  maps: {
    erangel: "/assets/dos-arena/maps/erangel.png",
    bermuda: "/assets/dos-arena/maps/bermuda.png"
  }
} as const;

export type DosArenaAssetMap = typeof dosArenaAssets;

// Character types
export interface Character {
  id: string;
  name: string;
  english_name: string;
  role: string;
  type: string;
  voice_actor?: string;
  actor_tv?: string;
  age?: {
    outbreak_day?: number;
    main_game?: number | string;
    death?: number;
  };
  occupation?: string;
  background: string;
  personality: string[];
  relationships?: {
    character: string;
    relation: string;
  }[];
  skills?: string[];
  abilities?: string[];
  first_appearance: string;
  status: string;
  death?: {
    chapter: string;
    cause: string;
  };
}

// Weapon types
export interface Weapon {
  id: string;
  name: string;
  english_name: string;
  category: string;
  type: string;
  description: string;
  stats: {
    damage?: string;
    accuracy?: string;
    rate_of_fire?: string;
    reload_speed?: string;
    clip_size?: number;
    durability?: string;
    speed?: string;
  };
  ammunition?: string;
  location?: string;
  upgradable: boolean;
  upgrade_tiers?: {
    tier: number;
    requires: string;
    upgrades: {
      type: string;
      levels: number;
      cost_parts: number[];
    }[];
  }[];
  first_obtained?: string;
  features?: string[];
  notes?: string;
}

// Enemy types
export interface Enemy {
  id: string;
  name: string;
  english_name?: string;
  category: string;
  stage?: number;
  infection_time?: string;
  description: string;
  appearance?: string[];
  behavior?: string[];
  weaknesses?: string[];
  threat_level?: string;
  strategy?: string;
  first_encounter?: string;
  tactics?: {
    stealth?: string;
    combat?: string;
    group?: string;
    distraction?: string;
    melee?: string;
    fire?: string;
    ranged?: string;
  };
  special?: string;
  special_attacks?: string[];
  locations?: string[];
  leader?: string;
}

// Chapter types
export interface Chapter {
  id: string;
  number: number;
  name: string;
  subtitle: string;
  english_name: string;
  location: string;
  description: string;
  year: number;
  playable_characters: string[];
  sections?: string[];
  enemies?: string[];
  collectibles: {
    artifacts: number;
    firefly_pendants: number;
    training_manuals: number;
    comics: number;
    tools: number;
  };
  weapons_obtained?: string[];
  notable_events?: string[];
  new_character?: string;
  new_characters?: string[];
}

// Location types
export interface Location {
  name: string;
  type: string;
  description: string;
}

// Collectible types
export interface CollectibleType {
  id: string;
  name: string;
  description: string;
  total_count: number;
  categories?: string[];
  locations?: string;
  effects?: string[];
  series?: string[];
}

export interface Safe {
  id: string;
  name: string;
  location: string;
  chapter: string;
  code: string;
  code_hint: string;
  contents: string[];
}

export interface FireflyPendant {
  name: string;
  chapter: string;
}

// Item types
export interface CraftingMaterial {
  id: string;
  name: string;
  english_name: string;
  description: string;
  category: string;
  crafting_uses: {
    item: string;
    materials: string[];
  }[];
  max_carry: number;
}

export interface CraftableItem {
  id: string;
  name: string;
  english_name: string;
  category: string;
  description: string;
  crafting_requirements: Record<string, number>;
  max_carry: number;
  use_time?: string;
  effect?: string;
  damage_type?: string;
  uses?: string[];
  durability?: string;
  upgrade?: string;
}

export interface TrainingManual {
  id: string;
  name: string;
  location: string;
  effect: string;
}

// Search result type
export interface SearchResult {
  id: string;
  title: string;
  content: string;
  type: "character" | "weapon" | "enemy" | "chapter" | "location" | "item";
  slug: string;
}

// Game info
export interface GameInfo {
  version: string;
  game: {
    title: string;
    original_title: string;
    english_title: string;
    genre: string[];
    developer: string;
    publisher: string;
    platforms: {
      platform: string;
      release_date: string;
      version?: string;
    }[];
    creators: {
      creative_director: string;
      game_director: string;
      writer: string[];
      composer: string;
    };
    story: {
      setting: string;
      premise: string;
      themes: string[];
    };
    gameplay: {
      perspective: string;
      player_count: string;
      esrb_rating: string;
      main_features: string[];
    };
    reception: {
      metacritic_ps3: number;
      metacritic_ps4: number;
      metacritic_ps5: number;
      metacritic_pc: number;
      sales: string;
      awards: string[];
    };
  };
}

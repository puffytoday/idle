export interface Building {
  id: string;
  name: string;
  description: string;
  baseCost: number;
  baseProduction: number;
}

export interface Resources {
  ore: number;
  credits: number;
}

export interface GameState {
  resources: Resources;
  buildings: Record<string, number>;
  lastSaveTime: number;
}

export const buildings: Building[] = [
  {
    id: 'drill',
    name: 'Auto-Drill',
    description: 'A basic mechanical drill to chip away at the bedrock.',
    baseCost: 15,
    baseProduction: 0.5, // Ore per second
  },
  {
    id: 'crusher',
    name: 'Ore Crusher',
    description: 'Heavy machinery to pulverize rocks efficiently.',
    baseCost: 100,
    baseProduction: 3,
  },
  {
    id: 'excavator',
    name: 'Excavator',
    description: 'Moves massive amounts of earth.',
    baseCost: 500,
    baseProduction: 10,
  },
  {
    id: 'mining_rig',
    name: 'Deep Mining Rig',
    description: 'Advanced tech for deep-crust operations.',
    baseCost: 2000,
    baseProduction: 50,
  },
];

export const initialState: GameState = {
  resources: {
    ore: 0,
    credits: 0,
  },
  buildings: {
    drill: 0,
    crusher: 0,
    excavator: 0,
    mining_rig: 0,
  },
  lastSaveTime: Date.now(),
};

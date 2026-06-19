export type ExpansionId = 'base' | 'branch-and-claw' | 'jagged-earth';

export interface Expansion {
  id: ExpansionId;
  name: string;
  required: boolean;
}

export interface Spirit {
  id: string;
  name: string;
  expansion: ExpansionId;
}

export interface Scenario {
  id: string;
  name: string;
  expansion: ExpansionId;
  difficulty: number;
}

export interface AdversaryLevel {
  label: string;
  difficulty: number;
}

export interface Adversary {
  id: string;
  name: string;
  expansion: ExpansionId;
  levels: AdversaryLevel[];
}

export type BoardPair = [string, string];

export interface StandardBoardPair {
  id: string;
  boards: BoardPair;
  expansionsRequired: ExpansionId[];
}

export interface LayoutPosition {
  first: string;
  second: string;
}

export interface StandardLayout {
  id: string;
  description: string;
  difficulty: number;
  orientation: 'top-bottom' | 'side-by-side';
}

export interface ThematicSetup {
  id: string;
  name: string;
  boards: [string, string];
  difficulty: number;
  expansionsRequired: ExpansionId[];
}

export interface BoardConfigSet {
  standardPairs: StandardBoardPair[];
  standardLayouts: StandardLayout[];
  thematicSetups: ThematicSetup[];
}

export type BoardConfigsByPlayerCount = Record<string, BoardConfigSet>;

export interface GameData {
  expansions: Expansion[];
  spirits: Spirit[];
  scenarios: Scenario[];
  adversaries: Adversary[];
  boardConfigs: BoardConfigsByPlayerCount;
}

export interface SetupInput {
  playerCount: number;
  ownedExpansions: ExpansionId[];
  targetDifficulty: number;
  excludeScenarios: boolean;
}

export interface BoardResult {
  type: 'standard' | 'thematic';
  boards: [string, string];
  layoutDescription: string;
  difficulty: number;
}

export interface ScenarioResult {
  id: string | null;
  name: string | null;
  difficulty: number;
}

export interface AdversaryResult {
  id: string;
  name: string;
  level: string;
  difficulty: number;
}

export interface SpiritsResult {
  player1: Spirit[];
  player2: Spirit[];
}

export interface DifficultyBreakdown {
  board: number;
  scenario: number;
  adversary: number;
  total: number;
  target: number;
}

export interface SetupResult {
  board: BoardResult;
  scenario: ScenarioResult;
  adversary: AdversaryResult;
  spirits: SpiritsResult;
  difficultyBreakdown: DifficultyBreakdown;
}

export interface SetupError {
  error: string;
}

export type SetupOutput = SetupResult | SetupError;

export function isSetupError(output: SetupOutput): output is SetupError {
  return 'error' in output;
}

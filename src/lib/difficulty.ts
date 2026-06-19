import type {
  Adversary,
  BoardConfigSet,
  GameData,
  Scenario,
} from '../types/game';

export function maxAdversaryDifficulty(adversaries: Adversary[]): number {
  if (adversaries.length === 0) {
    return 0;
  }
  return Math.max(...adversaries.flatMap((a) => a.levels.map((l) => l.difficulty)));
}

export function maxScenarioDifficulty(scenarios: Scenario[]): number {
  if (scenarios.length === 0) {
    return 0;
  }
  return Math.max(...scenarios.map((s) => s.difficulty));
}

export function maxBoardDifficulty(boardConfig: BoardConfigSet): number {
  const standardMax = Math.max(...boardConfig.standardLayouts.map((l) => l.difficulty));
  const thematicMax = Math.max(...boardConfig.thematicSetups.map((t) => t.difficulty));
  return Math.max(standardMax, thematicMax);
}

export function computeMaxDifficulty(data: GameData, playerCount = 2): number {
  const boardConfig = data.boardConfigs[String(playerCount)];
  if (!boardConfig) {
    return 0;
  }

  return (
    maxBoardDifficulty(boardConfig) +
    maxScenarioDifficulty(data.scenarios) +
    maxAdversaryDifficulty(data.adversaries)
  );
}

import type {
  GameData,
  SetupInput,
  SetupOutput,
} from '../types/game';

import {
  normalizeOwnedExpansions,
} from './filters';
import { AdversarySelector } from './adversarySelector';
import { BoardSelector } from './boardSelector';
import { ScenarioSelector } from './scenarioSelector'
import { SpiritSelector } from './spiritSelector';

export function generateSetup(
    data: GameData,
    input: SetupInput
): SetupOutput {
  const ownedExpansions = normalizeOwnedExpansions(input.ownedExpansions);
  let remainingBudget = input.targetDifficulty;

  const board = new BoardSelector(data, input, ownedExpansions).selectBoard();
  if (!board) {
      return {
          error: `Board configurations are not defined for ${input.playerCount} players.`,
      };
  }

  remainingBudget -= board.difficulty;
  const scenario = new ScenarioSelector(data, input, ownedExpansions, remainingBudget).selectScenario();  
  if (!scenario) {
      return {
          error: 'No valid setup at this difficulty — try raising target or adding expansions.',
      };
  }

  remainingBudget -= scenario.difficulty;
  const adversary = new AdversarySelector(data, input, ownedExpansions, remainingBudget).selectAdversary();
  if (!adversary) {
      return {
          error: 'No valid setup at this difficulty — try raising target or adding expansions.',
      };
  }

  const spirits = new SpiritSelector(data, input, ownedExpansions).selectSpirits();
  if (!spirits) {
    return {
      error: `Not enough spirits available from selected expansions.`,
    };
  }

  const total = board.difficulty + scenario.difficulty + adversary.difficulty;

  return {
    board,
    scenario: {
      id: scenario.id,
      name: scenario.name,
      difficulty: scenario.difficulty,
    },
    adversary,
    spirits,
    difficultyBreakdown: {
      board: board.difficulty,
      scenario: scenario.difficulty,
      adversary: adversary.difficulty,
      total,
      target: input.targetDifficulty,
    },
  };
}

import expansions from './expansions.json';
import spirits from './spirits.json';
import scenarios from './scenarios.json';
import adversaries from './adversaries.json';
import boardConfigs from './boardConfigs.json';
import type { GameData } from '../types/game';

export const gameData = {
  expansions,
  spirits,
  scenarios,
  adversaries,
  boardConfigs,
} as unknown as GameData;

import { pickRandom } from "mathjs"

import type {
    Adversary,
    AdversaryLevel,
    AdversaryResult,
    GameData,
    ExpansionId,
    SetupInput,
} from '../types/game';

export class AdversarySelector {
    private data: GameData;
    private input: SetupInput;
    private ownedExpansions: ExpansionId[];
    private remainingBudget: number;

    constructor(data: GameData, input: SetupInput, ownedExpansions: ExpansionId[], remainingBudget: number) {
        this.data = data;
        this.input = input;
        this.ownedExpansions = ownedExpansions;
        this.remainingBudget = remainingBudget;
    }

    selectAdversary(): AdversaryResult | null {
        let validAdversaries = this.filterAdversariesByExpansions(this.data.adversaries);
        validAdversaries = this.filterAdversariesWithValidLevels(validAdversaries);

        if (validAdversaries.length === 0) {
            return null;
        }

        const selectedAdversary = pickRandom(validAdversaries);
        const selectedLevel = this.pickHighestFittingLevel(selectedAdversary);
        if (!selectedLevel) {
          return null;
        }

        return {
            id: selectedAdversary.id,
            name: selectedAdversary.name,
            level: selectedLevel.label,
            difficulty: selectedLevel.difficulty,
        };
    }

    private filterAdversariesByExpansions(adversaries: Adversary[]): Adversary[] {
        return adversaries.filter((adversary) => this.ownedExpansions.includes(adversary.expansion));
    }
      
    private filterAdversariesWithValidLevels(adversaries: Adversary[]): Adversary[] {
        return adversaries.filter((adversary) =>
            adversary.levels.some((level) => level.difficulty <= this.remainingBudget),
        );
    }

    private pickHighestFittingLevel(adversary: Adversary): AdversaryLevel | null {
        const validLevels = adversary.levels.filter((level) => level.difficulty <= this.remainingBudget);
        if (validLevels.length === 0) {
          return null;
        }

        return validLevels.reduce((best, current) =>
          current.difficulty > best.difficulty ? current : best,
        );
      }
}

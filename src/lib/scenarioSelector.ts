import { pickRandom } from "mathjs"

import type {
    GameData,
    ExpansionId,
    Scenario,
    ScenarioResult,
    SetupInput,
} from '../types/game';

const NO_SCENARIO: ScenarioResult = { id: "no_scenario", name: "No Scenario", difficulty: 0 };
const NO_SCNENARIO_WEIGHT = 0.50;

export class ScenarioSelector {
    private data: GameData;
    private input: SetupInput;
    private ownedExpansions: ExpansionId[];
    private remainingBudget: number;

    constructor(data: GameData, input: SetupInput, ownedExpansions: ExpansionId[], remainingBudget: number) {
        this.data = data;
        this.input = input;
        this.ownedExpansions = ownedExpansions;
        this.remainingBudget = remainingBudget - 1;
    }

    selectScenario(): ScenarioResult {
        if (this.input.excludeScenarios) return NO_SCENARIO;

        let validScenarios = this.filterScenariosByExpansions(this.data.scenarios);
        validScenarios = this.filterScenariosByBudget(validScenarios);

        if (!validScenarios || validScenarios.length === 0) return NO_SCENARIO;

        const options: ScenarioResult[] = [NO_SCENARIO, ...validScenarios];
        const optionWeights = this.buildWeights(options);
        
        return pickRandom(options, 1, optionWeights)[0];
    }

    private filterScenariosByExpansions(scenarios: Scenario[]): Scenario[] {
        return scenarios.filter((scenario) => this.ownedExpansions.includes(scenario.expansion));
    }

    private filterScenariosByBudget(scenarios: Scenario[]): Scenario[] {
        return scenarios.filter((scenario) => scenario.difficulty <= this.remainingBudget);
    }

    private buildWeights(options: ScenarioResult[]): number[] {
        const totalOptions = options.length;
        const optionWeight = (1 - NO_SCNENARIO_WEIGHT) / totalOptions;

        let weights: number[] = [];

        for(let i = 0; i < totalOptions; i++) {
            if (i === 0) {
                weights.push(NO_SCNENARIO_WEIGHT);
            } else {
                weights.push(optionWeight)
            }
        }

        return weights;
    }
}

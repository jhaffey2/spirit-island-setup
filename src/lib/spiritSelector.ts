import { shuffle } from "lodash";

import type {
    GameData,
    ExpansionId,
    SetupInput,
    Spirit,
    SpiritsResult,
} from '../types/game';

const SPIRITS_PER_PLAYER = 3;

export class SpiritSelector {
    private data: GameData;
    private input: SetupInput;
    private ownedExpansions: ExpansionId[];

    constructor(data: GameData, input: SetupInput, ownedExpansions: ExpansionId[]) {
        this.data = data;
        this.input = input;
        this.ownedExpansions = ownedExpansions;
    }

    selectSpirits(): SpiritsResult | null {
        const playerSpirits = [];
        const validSpirits = this.filterSpiritsByExpansions(this.data.spirits);

        const requiredSpirits = this.input.playerCount * SPIRITS_PER_PLAYER;

        if (validSpirits.length < requiredSpirits) {
            return null;
        }

        const spiritOptions = shuffle(validSpirits);
        for (let i = 0; i < this.input.playerCount; i++) {
            const start = i * SPIRITS_PER_PLAYER;
            playerSpirits.push(spiritOptions.slice(start, start + SPIRITS_PER_PLAYER));
        }

        return {
            player1: playerSpirits[0] ?? [],
            player2: playerSpirits[1] ?? [],
        };
    }

    private filterSpiritsByExpansions(spirits: Spirit[]): Spirit[] {
        return spirits.filter((spirit) => this.ownedExpansions.includes(spirit.expansion));
    }
}
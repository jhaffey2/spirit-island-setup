import { pickRandom } from "mathjs"

import type {
  BoardConfigSet,
  BoardPair,
  BoardResult,
  GameData,
  ExpansionId,
  LayoutPosition,
  SetupInput,
  StandardLayout,
  StandardBoardPair,
  ThematicSetup
} from '../types/game';
import {
  hasRequiredExpansions
} from './filters';
import { shuffle } from "lodash";

const STANDARD_BOARD_TYPE = "standard";
const THEMATIC_BOARD_TYPE = "thematic";
const STANDARD_WEIGHT = 0.90;
const THEMATIC_WEIGHT = 0.10;
const PREFERRED_THEMATIC_ID = "west-east";

type BoardType = typeof STANDARD_BOARD_TYPE | typeof THEMATIC_BOARD_TYPE;

export class BoardSelector {
    private data: GameData;
    private input: SetupInput;
    private ownedExpansions: ExpansionId[];

    constructor(data: GameData, input: SetupInput, ownedExpansions: ExpansionId[]) {
        this.data = data;
        this.input = input;
        this.ownedExpansions = ownedExpansions;
    }

    selectBoard() {
        const boardConfig = this.getBoardConfigForPlayerCount();
        if (!boardConfig) {
            return null;
        }

        const boardType = this.selectBoardType();
        if (boardType === STANDARD_BOARD_TYPE) {
            return this.selectStandardBoard(boardConfig);
        }

        return this.selectThematicBoard(boardConfig);
    }

    private selectStandardBoard(boardConfig: BoardConfigSet): BoardResult | null {
        const pairs = this.filterStandardPairs(boardConfig.standardPairs);
        const boards = this.selectStandardBoards(pairs);
        const layout = this.selectStandardLayout(boardConfig.standardLayouts);
    
        if (!layout) {
          return null;
        }
    
        return {
          type: 'standard',
          boards: boards,
          layoutDescription: this.formatStandardLayoutDescription(boards, layout),
          difficulty: layout.difficulty,
        };

    }

    private getBoardConfigForPlayerCount(): BoardConfigSet | null {
      const configs = this.data.boardConfigs;
      const playerCount = this.input.playerCount;

      return configs[String(playerCount)] ?? null;
    }

    private selectBoardType(): BoardType {
      if (this.input.targetDifficulty < 3) return STANDARD_BOARD_TYPE;

      return pickRandom([STANDARD_BOARD_TYPE, THEMATIC_BOARD_TYPE], 1, [STANDARD_WEIGHT, THEMATIC_WEIGHT])[0] as BoardType;
    }

    private filterStandardPairs(pairs: StandardBoardPair[]): StandardBoardPair[] {
      return pairs.filter((pair) => hasRequiredExpansions(pair.expansionsRequired, this.ownedExpansions));
    }

    private selectStandardBoards(pairs: StandardBoardPair[]): BoardPair {
      let selectedPair = pickRandom(pairs);
      let boards = shuffle(selectedPair.boards);

      return [boards[0], boards[1]];
    }

    private formatStandardLayoutDescription(
      boards: BoardPair,
      layout: StandardLayout,
    ): string {
      const [firstBoard, secondBoard] = boards;
      const firstLabel = firstBoard;
      const secondLabel = secondBoard;

      if (layout.orientation === 'top-bottom') {
        return `${layout.description}. ${firstLabel} is top, ${secondLabel} is bottom.`;
      }

      return `${layout.description}. ${firstLabel} is left, ${secondLabel} is right.`;
    }

    private selectStandardLayout(layouts: StandardLayout[]): StandardLayout {
      const minDifficultyForRemainingSetup = 1;
      const validLayouts = layouts.filter((layout) => layout.difficulty - minDifficultyForRemainingSetup <= this.input.targetDifficulty);
      
      return pickRandom(validLayouts);
    }

    private selectThematicBoard(boardConfig: BoardConfigSet): BoardResult | null {
      const thematicOptions = this.filterthematicOptions(boardConfig.thematicSetups);
      const totalOptions = thematicOptions.length
      const preferredWeight = .50

      if (totalOptions === 0) return null;

      const optionWeights = thematicOptions.map((option) => option.id === PREFERRED_THEMATIC_ID ? Math.floor(totalOptions * preferredWeight) : 1)
      const selected = pickRandom(thematicOptions, 1, optionWeights)[0];

      return {
        type: 'thematic',
        boards: selected.boards,
        layoutDescription: selected.name,
        difficulty: selected.difficulty,
      };

    }

    private filterthematicOptions(options: ThematicSetup[]): ThematicSetup[] {
      return options.filter((option) => hasRequiredExpansions(option.expansionsRequired, this.ownedExpansions));
    }
}
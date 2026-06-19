import type { SetupResult } from '../types/game';
import { DifficultyBreakdownView } from './DifficultyBreakdown';
import { GenerateButton } from './GenerateButton';

interface SetupResultProps {
  result: SetupResult;
  onRegenerate: () => void;
}

export function SetupResultView({ result, onRegenerate }: SetupResultProps) {
  const { board, scenario, adversary, spirits, difficultyBreakdown } = result;

  return (
    <section className="results-panel card">
      <h2>Generated setup</h2>

      <div className="result-section">
        <h3>Boards</h3>
        <p>
          <strong>Type:</strong> {board.type === 'standard' ? 'Standard' : 'Thematic'}
        </p>
        <p>
          <strong>Boards:</strong> {board.boards.join(' & ')}
        </p>
        <p>
          <strong>Layout:</strong> {board.layoutDescription}
        </p>
      </div>

      <div className="result-section">
        <h3>Scenario</h3>
        <p>{scenario.name ?? 'No scenario'}</p>
      </div>

      <div className="result-section">
        <h3>Adversary</h3>
        <p>
          {adversary.name} — {adversary.level}
        </p>
      </div>

      <DifficultyBreakdownView
        breakdown={difficultyBreakdown}
        scenarioName={scenario.name}
        adversaryName={adversary.name}
        adversaryLevel={adversary.level}
      />

      <div className="result-section">
        <h3>Spirits</h3>
        <div className="spirits-grid">
          <div>
            <h4>Player 1</h4>
            <ul>
              {spirits.player1.map((spirit) => (
                <li key={spirit.id}>{spirit.name}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Player 2</h4>
            <ul>
              {spirits.player2.map((spirit) => (
                <li key={spirit.id}>{spirit.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <GenerateButton onClick={onRegenerate} label="Regenerate" />
    </section>
  );
}

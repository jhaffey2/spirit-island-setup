import type { DifficultyBreakdown } from '../types/game';

interface DifficultyBreakdownProps {
  breakdown: DifficultyBreakdown;
  scenarioName: string | null;
  adversaryName: string;
  adversaryLevel: string;
}

function formatDifficulty(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

export function DifficultyBreakdownView({
  breakdown,
  scenarioName,
  adversaryName,
  adversaryLevel,
}: DifficultyBreakdownProps) {
  return (
    <div className="difficulty-breakdown">
      <h3>Difficulty breakdown</h3>
      <ul>
        <li>
          <span>Board layout</span>
          <span>+{formatDifficulty(breakdown.board)}</span>
        </li>
        <li>
          <span>{scenarioName ?? 'No scenario'}</span>
          <span>+{formatDifficulty(breakdown.scenario)}</span>
        </li>
        <li>
          <span>
            {adversaryName} ({adversaryLevel})
          </span>
          <span>+{formatDifficulty(breakdown.adversary)}</span>
        </li>
        <li className="total">
          <span>Total</span>
          <span>
            {formatDifficulty(breakdown.total)} / {breakdown.target}
          </span>
        </li>
      </ul>
    </div>
  );
}

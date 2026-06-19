import { useMemo, useState } from 'react';
import { gameData } from '../data';
import { DifficultySlider } from '../components/DifficultySlider';
import { ExpansionPicker } from '../components/ExpansionPicker';
import { GenerateButton } from '../components/GenerateButton';
import { PlayerCountSelector } from '../components/PlayerCountSelector';
import { ScenarioOption } from '../components/ScenarioOption';
import { SetupResultView } from '../components/SetupResult';
import { computeMaxDifficulty } from '../lib/difficulty';
import { generateSetup } from '../lib/setupGenerator';
import type { ExpansionId, SetupOutput } from '../types/game';
import { isSetupError } from '../types/game';

export function SetupPage() {
  const [ownedExpansions, setOwnedExpansions] = useState<ExpansionId[]>(['base', 'branch-and-claw', 'jagged-earth']);
  const [playerCount, setPlayerCount] = useState(2);
  const maxDifficulty = useMemo(() => computeMaxDifficulty(gameData, playerCount), [playerCount]);
  const [targetDifficulty, setTargetDifficulty] = useState(5);
  const [output, setOutput] = useState<SetupOutput | null>(null);
  const [excludeScenarios, setExcludeScenarios] = useState(false);

  const effectiveTarget = Math.min(targetDifficulty, maxDifficulty);

  function handleGenerate() {
    const result = generateSetup(gameData, {
      playerCount,
      ownedExpansions: ['base', ...ownedExpansions.filter((e) => e !== 'base')],
      targetDifficulty: effectiveTarget,
      excludeScenarios: excludeScenarios,
    });
    setOutput(result);
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1>Spirit Island Setup</h1>
        <p>Generate a randomized game setup with designed variability.</p>
      </header>

      <section className="config-panel card">
        <ExpansionPicker
          ownedExpansions={ownedExpansions}
          onChange={(expansions) => setOwnedExpansions(['base', ...expansions.filter((e) => e !== 'base')])}
        />
        <PlayerCountSelector playerCount={playerCount} onChange={setPlayerCount} />
        <ScenarioOption isSelected={excludeScenarios} onChange={setExcludeScenarios} />
        <DifficultySlider
          value={effectiveTarget}
          min={1}
          max={maxDifficulty}
          onChange={setTargetDifficulty}
        />
        <GenerateButton onClick={handleGenerate} />
      </section>

      {output && isSetupError(output) && (
        <section className="error-panel card" role="alert">
          <p>{output.error}</p>
          <GenerateButton onClick={handleGenerate} label="Try again" />
        </section>
      )}

      {output && !isSetupError(output) && (
        <SetupResultView result={output} onRegenerate={handleGenerate} />
      )}
    </div>
  );
}

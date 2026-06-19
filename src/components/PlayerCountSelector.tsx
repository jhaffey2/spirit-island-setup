const PLAYER_OPTIONS = [2] as const;
const SUPPORTED_PLAYER_COUNT = 2;

interface PlayerCountSelectorProps {
  playerCount: number;
  onChange: (count: number) => void;
}

export function PlayerCountSelector({ playerCount, onChange }: PlayerCountSelectorProps) {
  return (
    <fieldset className="form-section">
      <legend>Players</legend>
      <div className="player-count-options">
        {PLAYER_OPTIONS.map((count) => {
          const supported = count === SUPPORTED_PLAYER_COUNT;
          return (
            <label
              key={count}
              className={`player-count-option${supported ? '' : ' disabled'}`}
            >
              <input
                type="radio"
                name="player-count"
                value={count}
                checked={playerCount === count}
                disabled={!supported}
                onChange={() => onChange(count)}
              />
              <span>{count}</span>
              {!supported && <span className="not-supported">Not supported</span>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

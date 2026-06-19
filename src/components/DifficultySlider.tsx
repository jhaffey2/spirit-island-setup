interface DifficultySliderProps {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

export function DifficultySlider({ value, min, max, onChange }: DifficultySliderProps) {
  return (
    <fieldset className="form-section">
      <legend>Target difficulty</legend>
      <div className="difficulty-control">
        <input
          type="range"
          min={min}
          max={max}
          step={1}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        <output className="difficulty-value">{value}</output>
      </div>
      <p className="helper-text">
        Total difficulty is the sum of board layout, scenario, and adversary level. Generated
        setups will not exceed this target.
      </p>
    </fieldset>
  );
}

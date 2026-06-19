interface ScenarioOptionProps {
  isSelected: boolean;
  onChange: (isSelected: boolean) => void;
}

export function ScenarioOption({ isSelected, onChange }: ScenarioOptionProps) {
  return (
    <fieldset className="form-section">
      <label className="checkbox-label disabled">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onChange(!isSelected)}
        />
        Exclude Scenarios
      </label>
    </fieldset>
  );
}

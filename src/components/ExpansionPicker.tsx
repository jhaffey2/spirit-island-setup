import type { ExpansionId } from '../types/game';
import { gameData } from '../data';

interface ExpansionPickerProps {
  ownedExpansions: ExpansionId[];
  onChange: (expansions: ExpansionId[]) => void;
}

export function ExpansionPicker({ ownedExpansions, onChange }: ExpansionPickerProps) {
  const optionalExpansions = gameData.expansions.filter((e) => !e.required);

  function toggleExpansion(id: ExpansionId) {
    if (ownedExpansions.includes(id)) {
      onChange(ownedExpansions.filter((expansion) => expansion !== id));
    } else {
      onChange([...ownedExpansions, id]);
    }
  }

  return (
    <fieldset className="form-section">
      <legend>Expansions</legend>
      <label className="checkbox-label disabled">
        <input type="checkbox" checked disabled />
        Base Game
      </label>
      {optionalExpansions.map((expansion) => (
        <label key={expansion.id} className="checkbox-label">
          <input
            type="checkbox"
            checked={ownedExpansions.includes(expansion.id)}
            onChange={() => toggleExpansion(expansion.id)}
          />
          {expansion.name}
        </label>
      ))}
    </fieldset>
  );
}

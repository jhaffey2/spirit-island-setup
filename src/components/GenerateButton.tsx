interface GenerateButtonProps {
  onClick: () => void;
  label?: string;
}

export function GenerateButton({ onClick, label = 'Generate Setup' }: GenerateButtonProps) {
  return (
    <button type="button" className="primary-button" onClick={onClick}>
      {label}
    </button>
  );
}

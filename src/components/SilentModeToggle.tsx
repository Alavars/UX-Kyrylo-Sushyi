import React, { useId } from 'react';

interface SilentModeToggleProps {
  checked: boolean;
  onChange: (nextValue: boolean) => void;
}

/**
 * Accessible switch for toggling silent notification mode without audio alerts.
 */
export const SilentModeToggle: React.FC<SilentModeToggleProps> = ({
  checked,
  onChange,
}) => {
  const labelId = useId();

  return (
    <div className="switch-row">
      <label id={labelId} className="switch-label" onClick={() => onChange(!checked)}>
        Tichý režim (bez zvukov)
      </label>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        className="switch-control"
        onClick={() => onChange(!checked)}
      >
        <span className="switch-thumb" />
      </button>
    </div>
  );
};

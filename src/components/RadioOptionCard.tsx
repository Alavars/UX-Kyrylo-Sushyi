import React from 'react';
import type { TimeSlotOption } from '../data/appointment';

interface RadioOptionCardProps {
  name: string;
  option: TimeSlotOption;
  selected: boolean;
  onSelect: (id: string) => void;
}

/**
 * Accessible radio card for selecting a rescheduled appointment slot.
 */
export const RadioOptionCard: React.FC<RadioOptionCardProps> = ({
  name,
  option,
  selected,
  onSelect,
}) => {
  return (
    <label className={`radio-card ${selected ? 'radio-card--selected' : ''}`}>
      <input
        type="radio"
        name={name}
        value={option.id}
        checked={selected}
        onChange={() => onSelect(option.id)}
        className="radio-card__input"
      />
      <span className="radio-card__indicator" aria-hidden="true">
        {selected && <span className="radio-card__dot" />}
      </span>
      <span className="radio-card__content">
        <span className="radio-card__title">{option.label}</span>
        {option.sublabel && (
          <span className="radio-card__subtitle">{option.sublabel}</span>
        )}
      </span>
    </label>
  );
};

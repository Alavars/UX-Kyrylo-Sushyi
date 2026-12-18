import React from 'react';
import { ArrowLeft } from 'lucide-react';
import type { TimeSlotOption } from '../data/appointment';
import { Button } from '../components/Button';
import { RadioOptionCard } from '../components/RadioOptionCard';

interface RescheduleScreenProps {
  title: string;
  subtitle: string;
  backLabel: string;
  radioGroupName: string;
  options: TimeSlotOption[];
  selectedSlotId: string;
  confirmLabel: string;
  secondaryLinkLabel?: string;
  onBack: () => void;
  onSelectSlot: (id: string) => void;
  onSecondaryLink?: () => void;
  onConfirm: () => void;
}

/**
 * Shared screen component for 05 - Rýchly výber termínu (PP02)
 * and 05b - Výber iného dňa (PP02).
 */
export const RescheduleScreen: React.FC<RescheduleScreenProps> = ({
  title,
  subtitle,
  backLabel,
  radioGroupName,
  options,
  selectedSlotId,
  confirmLabel,
  secondaryLinkLabel,
  onBack,
  onSelectSlot,
  onSecondaryLink,
  onConfirm,
}) => {
  return (
    <>
      <header className="screen-header" style={{ paddingTop: '12px' }}>
        <Button
          variant="back"
          iconStart={<ArrowLeft size={18} aria-hidden="true" />}
          onClick={onBack}
        >
          {backLabel}
        </Button>
        <h1 className="screen-title">{title}</h1>
      </header>

      <main id="main-content" className="screen-content">
        <p className="text-body">{subtitle}</p>

        <fieldset className="radio-list">
          <legend className="skip-link">{subtitle}</legend>
          {options.map((option) => (
            <RadioOptionCard
              key={option.id}
              name={radioGroupName}
              option={option}
              selected={selectedSlotId === option.id}
              onSelect={onSelectSlot}
            />
          ))}
        </fieldset>

        {secondaryLinkLabel && onSecondaryLink && (
          <Button variant="subtle" onClick={onSecondaryLink}>
            {secondaryLinkLabel}
          </Button>
        )}
      </main>

      <footer className="screen-actions">
        <Button variant="primary" onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </footer>
    </>
  );
};

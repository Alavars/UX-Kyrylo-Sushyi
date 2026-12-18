import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'subtle' | 'back';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  iconStart?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Accessible button component following the Figma Simple Design System variants.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', iconStart, children, className = '', type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={`btn btn--${variant} ${className}`.trim()}
        {...props}
      >
        {iconStart}
        <span>{children}</span>
      </button>
    );
  }
);

Button.displayName = 'Button';

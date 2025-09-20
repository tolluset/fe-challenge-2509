import type { ReactNode } from 'react';
import React from 'react';

interface FormFieldProps {
  children: ReactNode;
  className?: string;
}

export const FormField = ({
  children,
  className = 'form-group',
}: FormFieldProps) => {
  return <div className={className}>{children}</div>;
};

interface FormLabelProps {
  htmlFor: string;
  children: ReactNode;
}

export const FormLabel = ({ htmlFor, children }: FormLabelProps) => {
  return (
    <label htmlFor={htmlFor} className="form-label">
      {children}
    </label>
  );
};

interface FormInputProps {
  id: string;
  type?: 'text' | 'email' | 'url';
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
  errorId?: string;
}

export const FormInput = ({
  id,
  type = 'text',
  value,
  onChange,
  hasError = false,
  errorId,
}: FormInputProps) => {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-describedby={hasError && errorId ? errorId : undefined}
      aria-invalid={hasError}
      className={`form-input ${hasError ? 'error' : ''}`}
    />
  );
};

interface FormSelectProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
  errorId?: string;
  children: ReactNode;
}

export const FormSelect = ({
  id,
  value,
  onChange,
  hasError = false,
  errorId,
  children,
}: FormSelectProps) => {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-describedby={hasError && errorId ? errorId : undefined}
      aria-invalid={hasError}
      className={`form-select ${hasError ? 'error' : ''}`}
    >
      {children}
    </select>
  );
};

interface ErrorMessageProps {
  id: string;
  children: ReactNode;
}

export const ErrorMessage = ({ id, children }: ErrorMessageProps) => {
  return (
    <div id={id} role="alert" className="error-message">
      {children}
    </div>
  );
};

interface ButtonProps {
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
  ref?: React.RefObject<HTMLButtonElement>;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      type = 'button',
      onClick,
      disabled = false,
      className = 'secondary-button',
      children,
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={className}
      >
        {children}
      </button>
    );
  },
);

import React from 'react';

interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  children?: React.ReactNode;
}

export const Select: React.FC<SelectProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <select
      className={`w-full rounded border border-border bg-card
      text-textPrimary px-3 py-2 text-sm ${className}`}
      {...props}
    >
      {children}
    </select>
  );
};

export default Select;
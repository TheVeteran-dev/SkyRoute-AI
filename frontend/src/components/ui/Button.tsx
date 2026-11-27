// src/components/ui/Button.tsx
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline';
  children: React.ReactNode;
}

const baseClasses = "rounded px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2";

export const Button: React.FC<ButtonProps> = ({ variant = 'default', className = '', children, ...rest }) => {
  const variantClasses =
    variant === 'outline'
      ? "border border-border bg-card text-textPrimary hover:bg-card/80"
      : "bg-primary text-background hover:bg-primary/90";
  return (
    <button className={`${baseClasses} ${variantClasses} ${className}`} {...rest}>
      {children}
    </button>
  );
};

export default Button;

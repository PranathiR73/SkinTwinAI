import React from 'react';
import { cn } from '../../utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'sage';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  disabled,
  ...props
}) => {
  const variantStyles = {
    primary: 'bg-skin-700 hover:bg-skin-800 text-white shadow-sm hover:shadow active:scale-[0.98]',
    secondary: 'bg-skin-100 hover:bg-skin-200 text-skin-900',
    outline: 'border border-skin-300 hover:border-skin-400 bg-transparent text-skin-800 hover:bg-skin-50',
    ghost: 'hover:bg-skin-100/60 text-skin-700 hover:text-skin-900',
    danger: 'bg-rose-600 hover:bg-rose-700 text-white',
    sage: 'bg-sage-600 hover:bg-sage-700 text-white shadow-sm hover:shadow',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
    md: 'px-4 py-2 text-sm rounded-xl gap-2',
    lg: 'px-6 py-3 text-base rounded-xl gap-2.5 font-medium',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-skin-400/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none cursor-pointer',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
      ) : icon ? (
        <span className="shrink-0">{icon}</span>
      ) : null}
      {children}
    </button>
  );
};

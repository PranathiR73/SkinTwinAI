import React from 'react';
import { cn } from '../../utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hoverEffect = false,
  glass = true,
  ...props
}) => {
  return (
    <div
      className={cn(
        'rounded-2xl p-5 md:p-6 transition-all duration-200',
        glass ? 'glass-card' : 'bg-white border border-stone-200/80 shadow-soft',
        hoverEffect && 'hover:shadow-card hover:-translate-y-0.5 hover:border-skin-300',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'sage' | 'outline';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'default',
  ...props
}) => {
  const variantStyles = {
    default: 'bg-skin-100 text-skin-800 border-skin-200',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    warning: 'bg-amber-50 text-amber-800 border-amber-200',
    danger: 'bg-rose-50 text-rose-700 border-rose-200',
    sage: 'bg-sage-100 text-sage-800 border-sage-200',
    outline: 'bg-transparent text-stone-600 border-stone-300',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};

export interface AlertProps {
  type?: 'info' | 'warning' | 'error' | 'success';
  title?: string;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

export const Alert: React.FC<AlertProps> = ({
  type = 'info',
  title,
  children,
  className,
  icon,
}) => {
  const styles = {
    info: 'bg-skin-50 border-skin-200 text-skin-900',
    warning: 'bg-amber-50/80 border-amber-200 text-amber-900',
    error: 'bg-rose-50/80 border-rose-200 text-rose-900',
    success: 'bg-emerald-50/80 border-emerald-200 text-emerald-900',
  };

  return (
    <div className={cn('p-4 rounded-xl border flex items-start gap-3 text-sm leading-relaxed', styles[type], className)}>
      {icon && <div className="shrink-0 mt-0.5">{icon}</div>}
      <div className="flex-1">
        {title && <h5 className="font-semibold mb-1 text-inherit">{title}</h5>}
        <div className="text-inherit opacity-90">{children}</div>
      </div>
    </div>
  );
};

import React from 'react';
import { cn } from '../../utils/cn';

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

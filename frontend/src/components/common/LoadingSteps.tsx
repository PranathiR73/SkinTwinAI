import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

interface LoadingStepsProps {
  steps: string[];
  currentStepIndex: number;
  className?: string;
}

export const LoadingSteps: React.FC<LoadingStepsProps> = ({
  steps,
  currentStepIndex,
  className,
}) => {
  return (
    <div className={cn('space-y-3 py-4 max-w-md mx-auto', className)}>
      {steps.map((step, idx) => {
        const isDone = idx < currentStepIndex;
        const isCurrent = idx === currentStepIndex;
        const isPending = idx > currentStepIndex;

        return (
          <div
            key={step}
            className={cn(
              'flex items-center gap-3 px-4 py-2.5 rounded-xl border transition-all duration-300',
              isDone && 'bg-emerald-50/50 border-emerald-200 text-emerald-800',
              isCurrent && 'bg-skin-100/70 border-skin-300 text-skin-900 shadow-sm animate-pulse',
              isPending && 'bg-transparent border-stone-200/60 text-stone-400 opacity-60'
            )}
          >
            {isDone ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : isCurrent ? (
              <Loader2 className="w-4 h-4 text-skin-700 animate-spin shrink-0" />
            ) : (
              <div className="w-4 h-4 rounded-full border border-stone-300 shrink-0" />
            )}
            <span className="text-sm font-medium">{step}</span>
          </div>
        );
      })}
    </div>
  );
};

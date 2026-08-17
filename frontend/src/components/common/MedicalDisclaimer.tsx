import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { cn } from '../../utils/cn';

interface MedicalDisclaimerProps {
  className?: string;
  compact?: boolean;
}

export const MedicalDisclaimer: React.FC<MedicalDisclaimerProps> = ({
  className,
  compact = false,
}) => {
  if (compact) {
    return (
      <div className={cn('flex items-center gap-2 text-xs text-stone-500 py-1.5 px-3 rounded-lg bg-skin-50/80 border border-skin-200/60', className)}>
        <ShieldAlert className="w-3.5 h-3.5 text-skin-600 shrink-0" />
        <span>SkinTwin AI provides general non-diagnostic skincare observations only.</span>
      </div>
    );
  }

  return (
    <div className={cn('p-4 rounded-xl bg-skin-50/70 border border-skin-200/80 text-xs md:text-sm text-stone-600 flex items-start gap-3.5 shadow-sm', className)}>
      <div className="p-2 rounded-lg bg-skin-200/50 text-skin-800 shrink-0 mt-0.5">
        <ShieldAlert className="w-4 h-4" />
      </div>
      <div className="leading-relaxed">
        <strong className="font-semibold text-stone-900 block mb-0.5">Academic & Non-Diagnostic Notice:</strong>
        SkinTwin AI provides general skincare information and visible characteristics tracking based on available inputs. It is not a medical diagnosis system and does not replace professional medical advice, clinical diagnosis, or dermatological consultation.
      </div>
    </div>
  );
};

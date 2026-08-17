import React from 'react';
import { CheckCircle2, AlertCircle, Sparkles, ShieldCheck } from 'lucide-react';
import { ImageQualityResult } from '../../types';
import { Badge } from '../ui/Badge';
import { cn } from '../../utils/cn';

interface QualityCheckerDisplayProps {
  quality: ImageQualityResult;
  className?: string;
}

export const QualityCheckerDisplay: React.FC<QualityCheckerDisplayProps> = ({
  quality,
  className,
}) => {
  const checks = [
    { label: 'Resolution & Aspect Ratio', ok: quality.resolution_ok },
    { label: 'Lighting & Contrast Uniformity', ok: quality.lighting_ok },
    { label: 'Image Sharpness (No Blur)', ok: quality.blur_ok },
    { label: 'Facial / Skin Area Framing', ok: quality.face_visible },
  ];

  return (
    <div className={cn('p-5 rounded-2xl bg-white border border-skin-200 shadow-soft', className)}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-skin-100 flex items-center justify-center text-skin-800">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-semibold text-stone-900 text-sm">Image Quality Verification</h4>
            <span className="text-xs text-stone-500">Standardized Capture Check</span>
          </div>
        </div>

        <Badge variant={quality.can_analyze ? 'success' : 'warning'}>
          {quality.quality_score}% Quality Score
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
        {checks.map((c) => (
          <div
            key={c.label}
            className={cn(
              'p-2.5 rounded-xl border flex items-center gap-2.5 text-xs',
              c.ok
                ? 'bg-emerald-50/40 border-emerald-200/80 text-emerald-800'
                : 'bg-amber-50/40 border-amber-200/80 text-amber-800'
            )}
          >
            {c.ok ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            )}
            <span className="font-medium">{c.label}</span>
          </div>
        ))}
      </div>

      <p className="text-xs text-stone-600 leading-relaxed bg-skin-50 p-2.5 rounded-xl border border-skin-100">
        <strong>Status:</strong> {quality.feedback}
      </p>
    </div>
  );
};

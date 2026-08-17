import React, { useState } from 'react';
import { Sparkles, Calendar, ArrowLeftRight } from 'lucide-react';
import { apiClient } from '../../services/apiClient';

interface ComparisonSliderProps {
  beforeImage: string;
  beforeDate: string;
  afterImage: string;
  afterDate: string;
  beforeQuality?: number;
  afterQuality?: number;
}

export const ComparisonSlider: React.FC<ComparisonSliderProps> = ({
  beforeImage,
  beforeDate,
  afterImage,
  afterDate,
  beforeQuality = 84,
  afterQuality = 92,
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    setSliderPosition((x / rect.width) * 100);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    setSliderPosition((x / rect.width) * 100);
  };

  const beforeSrc = apiClient.getFullUrl(beforeImage);
  const afterSrc = apiClient.getFullUrl(afterImage);

  return (
    <div className="space-y-3">
      <div
        className="relative w-full aspect-square max-w-md mx-auto rounded-2xl overflow-hidden shadow-card border border-skin-200 cursor-ew-resize select-none"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* Baseline / Before Image (Underneath) */}
        <img
          src={beforeSrc}
          alt="Baseline Observation"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Current / After Image (Clipped Overlay) */}
        <div
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
        >
          <img
            src={afterSrc}
            alt="Current Observation"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Divider Line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-stone-700 shadow-lg flex items-center justify-center border border-skin-200">
            <ArrowLeftRight className="w-4 h-4" />
          </div>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 z-30 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur-sm text-white text-[11px] font-medium flex items-center gap-1.5">
          <Calendar className="w-3 h-3 text-skin-300" />
          <span>Baseline ({beforeDate})</span>
        </div>

        <div className="absolute top-3 right-3 z-30 px-2.5 py-1 rounded-lg bg-skin-900/80 backdrop-blur-sm text-white text-[11px] font-medium flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-skin-300" />
          <span>Current ({afterDate})</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-stone-500 max-w-md mx-auto px-1">
        <span>Drag slider left/right to compare visible characteristics</span>
        <span>Quality: {afterQuality}%</span>
      </div>
    </div>
  );
};

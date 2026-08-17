import React from 'react';
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, ResponsiveContainer, Tooltip
} from 'recharts';
import { VisibleCharacteristic } from '../../types';
import { Badge } from '../ui/Badge';

interface CharacteristicsRadarProps {
  characteristics: VisibleCharacteristic[];
  className?: string;
}

export const CharacteristicsRadar: React.FC<CharacteristicsRadarProps> = ({
  characteristics,
  className,
}) => {
  const chartData = characteristics.map((c) => {
    // Map grade to numeric value for radar
    const gradeVal = c.grade === 'prominent' ? 85 : c.grade === 'moderate' ? 55 : 25;
    return {
      name: c.name.charAt(0).toUpperCase() + c.name.slice(1),
      value: gradeVal,
      confidence: Math.round(c.confidence * 100),
      observation: c.observation,
    };
  });

  return (
    <div className={className}>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={chartData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
            <PolarGrid stroke="#EADCCE" />
            <PolarAngleAxis
              dataKey="name"
              tick={{ fill: '#6F503A', fontSize: 11, fontWeight: 600 }}
            />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} stroke="#EADCCE" />
            <Radar
              name="Visible Intensity"
              dataKey="value"
              stroke="#A98467"
              fill="#D6C0AB"
              fillOpacity={0.5}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-stone-900 text-white text-xs p-2.5 rounded-xl shadow-xl border border-stone-800">
                      <p className="font-semibold text-skin-200">{data.name}</p>
                      <p className="text-stone-300 capitalize">{data.observation}</p>
                      <p className="text-stone-400 mt-1">Confidence: {data.confidence}%</p>
                    </div>
                  );
                }
                return null;
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
        {characteristics.map((c) => (
          <div
            key={c.name}
            className="p-2.5 rounded-xl bg-skin-50/60 border border-skin-100 flex items-center justify-between"
          >
            <div>
              <span className="text-xs font-semibold text-stone-900 capitalize block">
                {c.name}
              </span>
              <span className="text-[11px] text-stone-500 capitalize">
                {c.observation}
              </span>
            </div>
            <div className="text-right">
              <Badge
                variant={
                  c.grade === 'prominent'
                    ? 'warning'
                    : c.grade === 'moderate'
                    ? 'default'
                    : 'success'
                }
              >
                {Math.round(c.confidence * 100)}% Conf
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

import React from 'react';

interface RadialGaugeProps {
  label: string;
  value: number;
  unit: string;
  max: number;
  thresholdWarn?: number;
  thresholdAlert?: number;
  subtext?: string;
  isInteger?: boolean;
}

export const RadialGauge: React.FC<RadialGaugeProps> = ({
  label,
  value,
  unit,
  max,
  thresholdWarn = 70,
  thresholdAlert = 85,
  subtext,
  isInteger = false,
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  // Determine state color
  let strokeColor = '#10B981'; // Neon Mint
  let bgColor = 'rgba(16, 185, 129, 0.1)';
  let glowColor = 'rgba(16, 185, 129, 0.3)';
  let textColor = '#34D399';

  if (value >= thresholdAlert) {
    strokeColor = '#EF4444'; // Alert Crimson
    bgColor = 'rgba(239, 68, 68, 0.12)';
    glowColor = 'rgba(239, 68, 68, 0.4)';
    textColor = '#f87171';
  } else if (value >= thresholdWarn) {
    strokeColor = '#F59E0B'; // Warning Amber
    bgColor = 'rgba(245, 158, 11, 0.12)';
    glowColor = 'rgba(245, 158, 11, 0.35)';
    textColor = '#fbbf24';
  }

  // SVG Gauge calculations (radius = 38, circumference = 2 * PI * 38 = ~238.76)
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  // Let's make an open arc (270 degrees = 0.75 of circumference)
  const arcLength = circumference * 0.75;
  const strokeDashoffset = arcLength - (percentage / 100) * arcLength;

  return (
    <div className="bg-[#0A231C]/90 border border-[#1D4A3C] rounded-xl p-3.5 flex flex-col items-center justify-between text-center relative overflow-hidden transition-colors">
      <div className="w-full flex items-center justify-between text-[11px] font-mono text-slate-300 mb-1">
        <span className="uppercase tracking-wider font-semibold text-slate-200">{label}</span>
        <span
          className="px-1.5 py-0.2 rounded text-[10px] font-bold"
          style={{ backgroundColor: bgColor, color: textColor }}
        >
          {percentage.toFixed(0)}%
        </span>
      </div>

      {/* SVG Arc Gauge */}
      <div className="relative w-24 h-24 my-1 flex items-center justify-center">
        <svg className="w-full h-full -rotate-[135deg]" viewBox="0 0 100 100">
          {/* Background Track Arc */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#13382D"
            strokeWidth="7"
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeLinecap="round"
          />

          {/* Active Progress Arc */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="7"
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
            style={{
              filter: `drop-shadow(0 0 6px ${glowColor})`,
            }}
          />
        </svg>

        {/* Center Value */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-base sm:text-lg font-bold font-mono tracking-tight transition-colors"
            style={{ color: textColor }}
          >
            {isInteger ? Math.round(value) : value.toFixed(1)}
            <span className="text-[10px] font-normal text-slate-300 ml-0.5">{unit}</span>
          </span>
        </div>
      </div>

      <div className="text-[10px] font-mono text-[#6ee7b7]/80 mt-1 flex items-center gap-1">
        <span>{subtext || `Limit: ${max}${unit}`}</span>
      </div>
    </div>
  );
};

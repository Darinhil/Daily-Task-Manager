import { useState } from 'react';
import { StatItem } from '../types/dashboard';

interface StatCardProps {
  stat: StatItem;
}

export function StatCard({ stat }: StatCardProps) {
  const [hovered, setHovered] = useState(false);

  const size = 48;
  const strokeWidth = 5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (stat.percent / 100) * circumference;

  return (
    <div
      className="relative flex flex-col sm:flex-row items-center text-center sm:text-left gap-2 sm:gap-3.5 py-1.5 px-1 sm:px-2 sm:-mx-2 rounded-2xl transition-colors duration-200 hover:bg-white/60"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          aria-hidden="true"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={stat.trackColor}
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={stat.color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <span
          className="absolute w-2 h-2 rounded-full"
          style={{ backgroundColor: stat.color }}
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-col min-w-0">
        <span className="text-[11px] sm:text-[12px] font-medium text-[#8B8F9E] leading-snug whitespace-nowrap">
          {stat.label}
        </span>
        <span className="text-[18px] sm:text-[22px] font-bold text-[#1D2338] leading-tight tabular-nums">
          {stat.value}
        </span>
      </div>

      {hovered && (
        <div
          role="tooltip"
          className="absolute left-0 -top-9 z-20 px-2.5 py-1 rounded-lg bg-[#1D2338] text-white text-[11px] font-medium whitespace-nowrap shadow-md pointer-events-none"
        >
          {stat.detail}
        </div>
      )}
    </div>
  );
}

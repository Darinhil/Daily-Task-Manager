import { useState } from 'react';
import { ArrowUpRight, Pencil } from 'lucide-react';
import { ActivityGraphData } from '../types/dashboard';

interface ActivityGraphCardProps {
  data: ActivityGraphData;
  onEdit: () => void;
}

export function ActivityGraphCard({ data, onEdit }: ActivityGraphCardProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const size = 114;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const total = data.categories.reduce((sum, c) => sum + c.percent, 0) || 100;
  let cumulative = 0;

  return (
    <section
      aria-label="Activity Graph"
      className="bg-white rounded-[26px] p-5 shadow-[0_22px_50px_-10px_rgba(29,35,56,0.14)] relative lg:w-[calc(100%+28px)] lg:-mr-[28px] lg:-mb-10 lg:z-20"
    >
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <h2 className="text-[15.5px] font-bold text-[#1D2338] tracking-[-0.01em]">
          Activity Graph
        </h2>
        <button
          type="button"
          onClick={onEdit}
          aria-label="Edit Activity Graph"
          className="w-7 h-7 -mr-1 rounded-lg inline-flex items-center justify-center text-[#787C8C] hover:text-[#1D2338] hover:bg-[#F5F6FA] transition-colors cursor-pointer"
        >
          <Pencil className="w-3.5 h-3.5" strokeWidth={2} />
        </button>
      </div>

      <div className="flex items-center justify-between gap-3">
        {/* Legend */}
        <ul className="flex flex-col gap-3 min-w-0 flex-1">
          {data.categories.map((cat) => (
            <li
              key={cat.id}
              onMouseEnter={() => setHoveredId(cat.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="flex items-start gap-2.5 cursor-default"
            >
              <span
                className="w-2.5 h-2.5 rounded-full mt-1 shrink-0"
                style={{ backgroundColor: cat.legendColor }}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-[12.5px] font-bold text-[#1D2338] leading-tight">
                  {cat.label}
                </p>
                <p className="text-[10.5px] font-medium text-[#8B8F9E] leading-snug mt-0.5 tabular-nums">
                  {cat.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Donut Chart + Floating Tooltip */}
        <div className="relative w-[124px] h-[132px] flex items-start justify-center shrink-0">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="-rotate-90"
            role="img"
            aria-label={`Activity Graph donut showing ${data.centerValue} total`}
          >
            {data.categories.map((cat) => {
              const fraction = cat.percent / total;
              const dash = fraction * circumference;
              const gap = circumference - dash;
              const offset = -cumulative * circumference;
              cumulative += fraction;
              const isHighlighted = hoveredId === cat.id;

              return (
                <circle
                  key={cat.id}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={cat.chartColor}
                  strokeWidth={isHighlighted ? strokeWidth + 3 : strokeWidth}
                  strokeDasharray={`${Math.max(0, dash - 2)} ${gap + 2}`}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  onMouseEnter={() => setHoveredId(cat.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="transition-all duration-200 cursor-pointer"
                />
              );
            })}
          </svg>

          {/* Center Value */}
          <div className="absolute top-0 left-0 right-0 h-[114px] flex items-center justify-center pointer-events-none">
            <span className="text-[16px] font-extrabold text-[#1D2338] tabular-nums">
              {hoveredId
                ? `${data.categories.find((c) => c.id === hoveredId)?.percent ?? ''}%`
                : data.centerValue}
            </span>
          </div>

          {/* Floating Tooltip Card near bottom */}
          <div className="absolute -bottom-1 -left-2 right-0 bg-white rounded-[14px] px-3 py-2 shadow-[0_12px_28px_rgba(29,35,56,0.14)] border border-[#F2ECE2] z-10">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-[#1D2338] tabular-nums whitespace-nowrap">
                {data.rateText}
              </span>
              <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#1D2338] whitespace-nowrap">
                <ArrowUpRight className="w-3 h-3 text-[#EF4444]" strokeWidth={2.5} />
                <span>{data.statusText}</span>
              </span>
            </div>
            <p className="text-[9.5px] font-medium text-[#8B8F9E] mt-0.5 whitespace-nowrap tabular-nums">
              {data.batchesText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

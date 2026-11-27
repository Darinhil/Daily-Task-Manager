import { useState } from 'react';
import { WorkActivityDay } from '../types/dashboard';

interface WorkActivityChartProps {
  data: WorkActivityDay[];
}

const Y_TICKS = [80, 60, 40, 20];

export function WorkActivityChart({ data }: WorkActivityChartProps) {
  const defaultFocus = data.find((d) => d.hours === 60)?.id ?? data[3]?.id ?? data[0]?.id;
  const [activeId, setActiveId] = useState<string>(defaultFocus);

  const maxHours = 80;

  return (
    <section
      aria-label="Work Activity"
      className="bg-white rounded-[24px] p-4 sm:p-5 shadow-[0_14px_34px_rgba(29,35,56,0.05)] flex flex-col justify-between gap-3 h-full"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[15px] font-bold text-[#1D2338] tracking-[-0.01em]">
          Work Activity
        </h2>
      </div>

      <div className="relative flex-1 min-h-[144px] flex items-end gap-2.5 pt-6">
        {/* Y-axis labels aligned to 80h=0%, 60h=25%, 40h=50%, 20h=75% from top */}
        <div
          className="relative w-7 h-[120px] text-[10.5px] font-medium text-[#9EA3B0] tabular-nums pr-1 select-none"
          aria-hidden="true"
        >
          {Y_TICKS.map((tick) => {
            const topPct = ((maxHours - tick) / maxHours) * 100;
            return (
              <span
                key={tick}
                className="absolute right-1 -translate-y-1/2 leading-none"
                style={{ top: `${topPct}%` }}
              >
                {tick}h
              </span>
            );
          })}
        </div>

        {/* Chart area with dotted gridlines & purple bars */}
        <div className="relative flex-1 h-[120px] flex items-end justify-between gap-2">
          {/* Dotted horizontal grid lines aligned to tick percentages */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            {Y_TICKS.map((tick) => {
              const topPct = ((maxHours - tick) / maxHours) * 100;
              return (
                <div
                  key={tick}
                  className="absolute left-0 right-0 border-t border-dashed border-[#E6E8F0]"
                  style={{ top: `${topPct}%` }}
                />
              );
            })}
          </div>

          {data.map((item) => {
            const heightPct = Math.max(12, Math.min(100, (item.hours / maxHours) * 100));
            const isActive = item.id === activeId;

            return (
              <div
                key={item.id}
                className="relative flex-1 h-full flex flex-col items-center justify-end group"
                onMouseEnter={() => setActiveId(item.id)}
              >
                {isActive && (
                  <div
                    role="status"
                    className="absolute left-1/2 -translate-x-1/2 bg-[#1D2338] text-white text-[10px] font-semibold px-2 py-0.5 rounded-md shadow-sm whitespace-nowrap tabular-nums z-20 pointer-events-none"
                    style={{ bottom: `calc(${heightPct}% + 6px)` }}
                  >
                    {item.hours}h
                  </div>
                )}

                <button
                  type="button"
                  aria-label={`${item.day}: ${item.hours} hours`}
                  onClick={() => setActiveId(item.id)}
                  className={`w-full max-w-[14px] rounded-t-md rounded-b-sm transition-all duration-200 cursor-pointer relative z-10 ${
                    isActive
                      ? 'bg-[#6957D8] shadow-[0_4px_12px_rgba(105,87,216,0.35)]'
                      : 'bg-[#8E7FE4]/70 hover:bg-[#6957D8]'
                  }`}
                  style={{ height: `${heightPct}%` }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

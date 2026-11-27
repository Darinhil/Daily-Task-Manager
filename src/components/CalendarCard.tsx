import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  buildMonthGrid,
  formatMonthYear,
  stepMonth,
} from '../utils/calendar';

interface CalendarCardProps {
  year: number;
  month: number;
  selectedDate: { year: number; month: number; day: number };
  onChangeMonth: (year: number, month: number) => void;
  onSelectDate: (year: number, month: number, day: number) => void;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function CalendarCard({
  year,
  month,
  selectedDate,
  onChangeMonth,
  onSelectDate,
}: CalendarCardProps) {
  const cells = buildMonthGrid(year, month);
  const title = formatMonthYear(year, month);

  const handlePrev = () => {
    const prev = stepMonth(year, month, -1);
    onChangeMonth(prev.year, prev.month);
  };

  const handleNext = () => {
    const next = stepMonth(year, month, 1);
    onChangeMonth(next.year, next.month);
  };

  return (
    <section
      aria-label="Calendar"
      className="bg-white rounded-[26px] p-4 sm:p-5 shadow-[0_14px_34px_rgba(29,35,56,0.05)]"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[14.5px] font-bold text-[#1D2338] tracking-[-0.01em]">
          {title}
        </h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous month"
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-[#6E7385] hover:text-[#1D2338] hover:bg-[#F5F6FA] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next month"
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-[#6E7385] hover:text-[#1D2338] hover:bg-[#F5F6FA] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center mb-1.5">
        {WEEKDAYS.map((day) => (
          <span
            key={day}
            className="text-[11px] font-semibold text-[#9EA3B0] py-1 select-none"
          >
            {day}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {cells.map((cell) => {
          const isSelected =
            selectedDate.year === cell.year &&
            selectedDate.month === cell.month &&
            selectedDate.day === cell.day;

          return (
            <button
              key={cell.key}
              type="button"
              onClick={() => {
                if (!cell.inCurrentMonth) {
                  onChangeMonth(cell.year, cell.month);
                }
                onSelectDate(cell.year, cell.month, cell.day);
              }}
              aria-label={`${formatMonthYear(cell.year, cell.month)} ${cell.day}`}
              aria-pressed={isSelected}
              className={`h-7 w-7 mx-auto rounded-[9px] text-[11.5px] font-semibold tabular-nums flex items-center justify-center transition-all duration-150 cursor-pointer ${
                isSelected
                  ? 'bg-[#4C6FFF] text-white shadow-[0_6px_14px_rgba(76,111,255,0.35)] scale-[1.04]'
                  : cell.inCurrentMonth
                  ? 'text-[#1D2338] hover:bg-[#EEF2FF]'
                  : 'text-[#C4C8D4] hover:bg-[#F5F6FA]'
              }`}
            >
              {cell.day}
            </button>
          );
        })}
      </div>
    </section>
  );
}

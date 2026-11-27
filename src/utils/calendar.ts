export interface CalendarDayCell {
  day: number;
  inCurrentMonth: boolean;
  year: number;
  month: number; // 0-indexed (0 = Jan, 6 = July)
  key: string;
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function formatMonthYear(year: number, month: number): string {
  const safeMonth = ((month % 12) + 12) % 12;
  return `${MONTH_NAMES[safeMonth]} ${year}`;
}

export function stepMonth(
  year: number,
  month: number,
  delta: -1 | 1
): { year: number; month: number } {
  const next = new Date(year, month + delta, 1);
  return {
    year: next.getFullYear(),
    month: next.getMonth(),
  };
}

/**
 * Generates a 35- or 42-cell calendar grid starting on Sunday (0)
 * so July 2022 (where July 1 is Friday) aligns realistically.
 */
export function buildMonthGrid(year: number, month: number): CalendarDayCell[] {
  const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0=Sun..6=Sat
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const totalCells = firstDayOfWeek + daysInMonth > 35 ? 42 : 35;
  const cells: CalendarDayCell[] = [];

  for (let i = 0; i < totalCells; i++) {
    if (i < firstDayOfWeek) {
      const day = daysInPrevMonth - firstDayOfWeek + i + 1;
      const prev = stepMonth(year, month, -1);
      cells.push({
        day,
        inCurrentMonth: false,
        year: prev.year,
        month: prev.month,
        key: `${prev.year}-${prev.month}-${day}`,
      });
    } else if (i < firstDayOfWeek + daysInMonth) {
      const day = i - firstDayOfWeek + 1;
      cells.push({
        day,
        inCurrentMonth: true,
        year,
        month,
        key: `${year}-${month}-${day}`,
      });
    } else {
      const day = i - (firstDayOfWeek + daysInMonth) + 1;
      const next = stepMonth(year, month, 1);
      cells.push({
        day,
        inCurrentMonth: false,
        year: next.year,
        month: next.month,
        key: `${next.year}-${next.month}-${day}`,
      });
    }
  }

  return cells;
}

export function validateContractInput(name: string, role: string): string | null {
  if (!name.trim()) {
    return 'Please enter a full name.';
  }
  if (!role.trim()) {
    return 'Please enter a role or title.';
  }
  return null;
}

export function validateInviteEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Please enter an email address.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return null;
}

export function normalizeDonutPercents(values: number[]): number[] {
  const total = values.reduce((acc, v) => acc + Math.max(0, v), 0);
  if (total <= 0) {
    return values.map(() => 0);
  }
  return values.map((v) => Math.round((Math.max(0, v) / total) * 100));
}

import { StatItem } from '../types/dashboard';
import { StatCard } from './StatCard';

interface StatisticsSectionProps {
  stats: StatItem[];
}

export function StatisticsSection({ stats }: StatisticsSectionProps) {
  return (
    <section
      aria-label="Key Statistics"
      className="grid grid-cols-3 gap-2 sm:gap-5 items-center py-1"
    >
      {stats.map((stat) => (
        <StatCard key={stat.id} stat={stat} />
      ))}
    </section>
  );
}

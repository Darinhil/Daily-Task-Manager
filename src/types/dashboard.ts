export type NavSection = 'dashboard' | 'analytics' | 'users' | 'theme' | 'settings';

export type AccessLevel = 'Limited access' | 'Full access' | 'View only';

export interface StatItem {
  id: string;
  label: string;
  value: string;
  percent: number;
  color: string;
  trackColor: string;
  detail: string;
}

export interface ContractItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  highlighted?: boolean;
}

export interface WorkActivityDay {
  id: string;
  day: string;
  hours: number;
}

export interface ProfileData {
  name: string;
  role: string;
  completion: number;
  avatar: string;
}

export interface PortfolioProjectData {
  category: string;
  title: string;
  tag: string;
  date: string;
  timeAgo: string;
}

export interface ActivityCategory {
  id: string;
  label: string;
  description: string;
  percent: number;
  legendColor: string;
  chartColor: string;
}

export interface ActivityGraphData {
  centerValue: string;
  rateText: string;
  statusText: string;
  batchesText: string;
  categories: ActivityCategory[];
}

export interface InviteMember {
  email: string;
  role: string;
}

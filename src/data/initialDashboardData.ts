import {
  ActivityGraphData,
  ContractItem,
  PortfolioProjectData,
  ProfileData,
  StatItem,
  WorkActivityDay,
} from '../types/dashboard';

export const AVATAR_ASSETS = {
  brooklyn: '/src/assets/images/avatar_brooklyn_1795765886960.jpg',
  leslie: '/src/assets/images/avatar_leslie_1795765887931.jpg',
  teamOne: '/src/assets/images/avatar_team_one_1795765887793.jpg',
  teamTwo: '/src/assets/images/avatar_team_two_1795765888700.jpg',
  teamThree: '/src/assets/images/avatar_team_three_1795765888569.jpg',
};

export const INITIAL_STATS: StatItem[] = [
  {
    id: 'time-went',
    label: 'Time Went',
    value: '10h',
    percent: 68,
    color: '#6957D8',
    trackColor: '#ECEAF8',
    detail: '10h logged of 15h weekly target',
  },
  {
    id: 'projects-pending',
    label: 'Projects Pending',
    value: '30+',
    percent: 58,
    color: '#70C94C',
    trackColor: '#E8F6E3',
    detail: '32 active items across 4 sprints',
  },
  {
    id: 'finished-tasks',
    label: 'Finished Tasks',
    value: '12',
    percent: 76,
    color: '#FF784E',
    trackColor: '#FFEAE3',
    detail: '12 completed today · 92% on time',
  },
];

export const DISCUSSION_AVATARS = [
  { name: 'Brooklyn Simmons', src: AVATAR_ASSETS.brooklyn },
  { name: 'Liam Chen', src: AVATAR_ASSETS.teamOne },
  { name: 'Maya Alvarez', src: AVATAR_ASSETS.teamTwo },
  { name: 'Oliver Grant', src: AVATAR_ASSETS.teamThree },
];

export const INITIAL_PORTFOLIO_PROJECT: PortfolioProjectData = {
  category: 'Design System',
  title: 'Portfolio App',
  tag: '#webappdesign',
  date: '08 Jan',
  timeAgo: '6h ago',
};

export const INITIAL_CONTRACTS: ContractItem[] = [
  {
    id: 'contract-leslie',
    name: 'Leslie Alexander',
    role: 'Product Designer',
    avatar: AVATAR_ASSETS.leslie,
    highlighted: false,
  },
  {
    id: 'contract-brooklyn',
    name: 'Brooklyn Simmons',
    role: 'Product Designer',
    avatar: AVATAR_ASSETS.brooklyn,
    highlighted: true,
  },
];

export const INITIAL_WORK_ACTIVITY: WorkActivityDay[] = [
  { id: 'mon', day: 'M', hours: 34 },
  { id: 'tue', day: 'T', hours: 50 },
  { id: 'wed', day: 'W', hours: 38 },
  { id: 'thu', day: 'T', hours: 60 },
  { id: 'fri', day: 'F', hours: 44 },
  { id: 'sat', day: 'S', hours: 28 },
];

export const INITIAL_PROFILE: ProfileData = {
  name: 'Brooklyn Simmons',
  role: 'Product Designer',
  completion: 75,
  avatar: AVATAR_ASSETS.brooklyn,
};

export const INITIAL_ACTIVITY_GRAPH: ActivityGraphData = {
  centerValue: '50M',
  rateText: '60/hour',
  statusText: 'Online',
  batchesText: '50 running batches',
  categories: [
    {
      id: 'designing',
      label: 'Designing',
      description: '50% of total time',
      percent: 50,
      legendColor: '#70C94C',
      chartColor: '#70C94C',
    },
    {
      id: 'research',
      label: 'Research',
      description: '30% of total design',
      percent: 30,
      legendColor: '#6957D8',
      chartColor: '#6957D8',
    },
    {
      id: 'analytics',
      label: 'Analytics',
      description: '20% of total revenue',
      percent: 20,
      legendColor: '#FFBD24',
      chartColor: '#FF6B42',
    },
  ],
};

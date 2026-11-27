import {
  BarChart2,
  LayoutGrid,
  Palette,
  Settings,
  Users,
} from 'lucide-react';
import { NavSection } from '../types/dashboard';
import { AVATAR_ASSETS } from '../data/initialDashboardData';
import { Avatar } from './Avatar';

interface SidebarProps {
  activeNav: NavSection;
  onSelectNav: (nav: NavSection) => void;
  warmTheme: boolean;
}

const NAV_ITEMS: { id: NavSection; label: string; icon: typeof LayoutGrid }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'users', label: 'Users and Profile', icon: Users },
  { id: 'theme', label: 'Toggle Theme Accent', icon: Palette },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ activeNav, onSelectNav, warmTheme }: SidebarProps) {
  return (
    <nav
      aria-label="Primary Sidebar Navigation"
      className="h-full bg-[#FFF2D8] rounded-[22px] px-3 py-3 lg:py-5 lg:px-2 flex flex-row lg:flex-col items-center justify-between lg:justify-start gap-4 lg:gap-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
    >
      {/* Top two small brand/profile avatars inside rounded vertical container */}
      <div className="bg-white/85 rounded-full p-1.5 flex flex-row lg:flex-col items-center gap-1.5 shadow-[0_4px_14px_rgba(29,35,56,0.05)] shrink-0">
        <Avatar
          src={AVATAR_ASSETS.teamTwo}
          name="Design Lead"
          sizeClass="w-8 h-8"
          className="ring-2 ring-white"
        />
        <Avatar
          src={AVATAR_ASSETS.brooklyn}
          name="Brooklyn Simmons"
          sizeClass="w-8 h-8"
          className="ring-2 ring-white"
        />
      </div>

      {/* 5 Navigation Icons */}
      <div className="flex flex-row lg:flex-col items-center gap-2 sm:gap-3 lg:gap-5 flex-1 justify-end lg:justify-start">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.id === 'theme' ? warmTheme && activeNav === 'theme' : activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              title={item.label}
              onClick={() => onSelectNav(item.id)}
              className={`w-10 h-10 rounded-[13px] flex items-center justify-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2338] cursor-pointer ${
                isActive
                  ? 'bg-[#FFBD24] text-[#1D2338] shadow-[0_6px_14px_rgba(255,189,36,0.35)] scale-[1.03]'
                  : 'text-[#4B5060] hover:bg-white/75 hover:text-[#1D2338]'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
            </button>
          );
        })}
      </div>
    </nav>
  );
}

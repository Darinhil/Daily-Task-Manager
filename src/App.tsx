import { useEffect, useRef, useState } from 'react';
import {
  AVATAR_ASSETS,
  INITIAL_ACTIVITY_GRAPH,
  INITIAL_CONTRACTS,
  INITIAL_PORTFOLIO_PROJECT,
  INITIAL_PROFILE,
  INITIAL_STATS,
  INITIAL_WORK_ACTIVITY,
} from './data/initialDashboardData';
import {
  AccessLevel,
  ActivityGraphData,
  ContractItem,
  InviteMember,
  NavSection,
  PortfolioProjectData,
  ProfileData,
} from './types/dashboard';
import { DashboardLayout } from './components/DashboardLayout';
import { Sidebar } from './components/Sidebar';
import { DashboardHeader } from './components/DashboardHeader';
import { StatisticsSection } from './components/StatisticsSection';
import { ProjectCardsSection } from './components/ProjectCard';
import { RecentContracts } from './components/RecentContracts';
import { WorkActivityChart } from './components/WorkActivityChart';
import { ProfileCard } from './components/ProfileCard';
import { CalendarCard } from './components/CalendarCard';
import { ActivityGraphCard } from './components/ActivityGraphCard';
import {
  AddContractModal,
  EditModal,
  EditTarget,
  InviteModal,
} from './components/Modals';

export default function App() {
  const [activeNav, setActiveNav] = useState<NavSection>('dashboard');
  const [warmTheme, setWarmTheme] = useState(false);

  const [dashboardTitle, setDashboardTitle] = useState('Daily Task Manager');
  const [accessLevel, setAccessLevel] = useState<AccessLevel>('Limited access');
  const [invites, setInvites] = useState<InviteMember[]>([]);

  const [portfolioProject, setPortfolioProject] = useState<PortfolioProjectData>(
    INITIAL_PORTFOLIO_PROJECT
  );
  const [contracts, setContracts] = useState<ContractItem[]>(INITIAL_CONTRACTS);
  const [profile, setProfile] = useState<ProfileData>(INITIAL_PROFILE);
  const [activityGraph, setActivityGraph] = useState<ActivityGraphData>(
    INITIAL_ACTIVITY_GRAPH
  );

  // Calendar defaults to July 2022 with date 12 highlighted
  const [calMonth, setCalMonth] = useState({ year: 2022, month: 6 });
  const [selectedDate, setSelectedDate] = useState({
    year: 2022,
    month: 6,
    day: 12,
  });

  // Modals
  const [inviteOpen, setInviteOpen] = useState(false);
  const [addContractOpen, setAddContractOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<EditTarget>(null);

  // Subtle status toast
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const notify = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleSelectNav = (nav: NavSection) => {
    setActiveNav(nav);
    if (nav === 'theme') {
      setWarmTheme((prev) => {
        const next = !prev;
        notify(next ? 'Warm sunset backdrop enabled' : 'Classic peach backdrop enabled');
        return next;
      });
    } else if (nav === 'settings') {
      setEditTarget({ kind: 'title', value: dashboardTitle });
    } else if (nav === 'users') {
      notify('Showing team contracts & profile');
    } else if (nav === 'analytics') {
      notify('Work Activity & Activity Graph in focus');
    }
  };

  const handleInviteSubmit = (email: string, role: AccessLevel) => {
    setInvites((prev) => [...prev, { email, role }]);
    notify(`Invited ${email} (${role})`);
  };

  const handleAddContract = (name: string, role: string) => {
    const avatars = [
      AVATAR_ASSETS.teamOne,
      AVATAR_ASSETS.teamTwo,
      AVATAR_ASSETS.teamThree,
      AVATAR_ASSETS.leslie,
    ];
    const nextAvatar = avatars[contracts.length % avatars.length];
    const newItem: ContractItem = {
      id: `contract-${Date.now()}`,
      name,
      role,
      avatar: nextAvatar,
      highlighted: false,
    };
    setContracts((prev) => [newItem, ...prev.slice(0, 2)]);
    notify(`Added ${name} to Recent Contracts`);
  };

  const mainContent = (
    <>
      <DashboardHeader
        title={dashboardTitle}
        accessLevel={accessLevel}
        invitedCount={invites.length}
        onChangeAccess={(level) => {
          setAccessLevel(level);
          notify(`Permissions set to ${level}`);
        }}
        onOpenEditTitle={() =>
          setEditTarget({ kind: 'title', value: dashboardTitle })
        }
        onOpenInvite={() => setInviteOpen(true)}
      />

      <StatisticsSection stats={INITIAL_STATS} />

      <ProjectCardsSection
        portfolioProject={portfolioProject}
        onEditPortfolio={() =>
          setEditTarget({ kind: 'portfolio', value: portfolioProject })
        }
        onNotify={notify}
      />

      <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.92fr] gap-4 items-stretch">
        <RecentContracts
          contracts={contracts}
          onOpenAdd={() => setAddContractOpen(true)}
          onMessage={(c) => notify(`Opening message thread with ${c.name}`)}
          onCall={(c) => notify(`Calling ${c.name}...`)}
        />
        <WorkActivityChart data={INITIAL_WORK_ACTIVITY} />
      </div>
    </>
  );

  const rightPanel = (
    <>
      <ProfileCard
        profile={profile}
        onEdit={() => setEditTarget({ kind: 'profile', value: profile })}
      />

      <CalendarCard
        year={calMonth.year}
        month={calMonth.month}
        selectedDate={selectedDate}
        onChangeMonth={(year, month) => setCalMonth({ year, month })}
        onSelectDate={(year, month, day) => setSelectedDate({ year, month, day })}
      />

      <ActivityGraphCard
        data={activityGraph}
        onEdit={() =>
          setEditTarget({ kind: 'activity', value: activityGraph })
        }
      />
    </>
  );

  return (
    <>
      <DashboardLayout
        warmTheme={warmTheme}
        sidebar={
          <Sidebar
            activeNav={activeNav}
            onSelectNav={handleSelectNav}
            warmTheme={warmTheme}
          />
        }
        mainContent={mainContent}
        rightPanel={rightPanel}
      />

      <InviteModal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        onInvite={handleInviteSubmit}
      />

      <AddContractModal
        open={addContractOpen}
        onClose={() => setAddContractOpen(false)}
        onAdd={handleAddContract}
      />

      <EditModal
        target={editTarget}
        onClose={() => setEditTarget(null)}
        onSaveTitle={(next) => {
          setDashboardTitle(next);
          notify('Dashboard title updated');
        }}
        onSavePortfolio={(next) => {
          setPortfolioProject(next);
          notify('Portfolio App updated');
        }}
        onSaveProfile={(next) => {
          setProfile(next);
          notify('Profile updated');
        }}
        onSaveActivity={(next) => {
          setActivityGraph(next);
          notify('Activity Graph updated');
        }}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#1D2338] text-white text-[12.5px] font-medium px-4 py-2 rounded-full shadow-[0_12px_30px_rgba(29,35,56,0.22)] pointer-events-none"
        >
          {toast}
        </div>
      )}
    </>
  );
}

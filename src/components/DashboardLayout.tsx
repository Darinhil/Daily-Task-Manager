import { ReactNode } from 'react';

interface DashboardLayoutProps {
  sidebar: ReactNode;
  mainContent: ReactNode;
  rightPanel: ReactNode;
  warmTheme: boolean;
}

export function DashboardLayout({
  sidebar,
  mainContent,
  rightPanel,
  warmTheme,
}: DashboardLayoutProps) {
  return (
    <div
      className={`min-h-screen w-full flex items-center justify-center p-3 sm:p-5 lg:py-8 lg:px-10 transition-colors duration-300 ${
        warmTheme ? 'dashboard-backdrop-warm' : 'dashboard-backdrop'
      }`}
    >
      <div className="relative w-full max-w-[1280px] bg-[#FFF7E9] rounded-[28px] lg:rounded-[36px] border-2 border-white/80 shadow-[0_24px_65px_-18px_rgba(92,55,44,0.16)] p-4 sm:p-5 lg:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-[8%_58%_34%] items-stretch">
          <aside className="mb-4 lg:mb-0 lg:pr-4 flex flex-col">
            {sidebar}
          </aside>

          <main className="min-w-0 lg:px-4 flex flex-col justify-between gap-5">
            {mainContent}
          </main>

          <section
            aria-label="Profile, Calendar and Activity Overview"
            className="min-w-0 mt-5 lg:mt-0 lg:pl-4 flex flex-col gap-4 relative"
          >
            {rightPanel}
          </section>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import {
  Calendar,
  Clock,
  FileCode2,
  MessageSquare,
  Pencil,
  Phone,
  ChevronsRight,
} from 'lucide-react';
import { PortfolioProjectData } from '../types/dashboard';
import { DISCUSSION_AVATARS } from '../data/initialDashboardData';
import { Avatar } from './Avatar';

interface ProjectCardsSectionProps {
  portfolioProject: PortfolioProjectData;
  onEditPortfolio: () => void;
  onNotify: (message: string) => void;
}

export function ProjectCardsSection({
  portfolioProject,
  onEditPortfolio,
  onNotify,
}: ProjectCardsSectionProps) {
  const [calling, setCalling] = useState(false);

  const handleCallToggle = () => {
    const nextState = !calling;
    setCalling(nextState);
    onNotify(
      nextState
        ? 'Connected to Team Discussion voice room'
        : 'Left Team Discussion voice room'
    );
  };

  return (
    <section
      aria-label="Active Projects"
      className="grid grid-cols-1 md:grid-cols-[1.15fr_0.92fr] gap-4 items-stretch"
    >
      {/* Card 1: Team Discussion */}
      <article className="bg-white rounded-[24px] p-5 shadow-[0_14px_34px_rgba(29,35,56,0.05)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(29,35,56,0.08)] transition-all duration-200 flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-[12px] font-medium text-[#8B8F9E]">
            Design System
          </span>
          <h2 className="text-[18px] font-bold text-[#1D2338] tracking-[-0.01em]">
            Team Discussion
          </h2>

          <div className="flex items-center gap-1.5 mt-2.5">
            {DISCUSSION_AVATARS.map((member) => (
              <Avatar
                key={member.name}
                src={member.src}
                name={member.name}
                sizeClass="w-8 h-8"
                className="ring-2 ring-white shadow-xs"
              />
            ))}
          </div>
        </div>

        {/* Rounded communication bar */}
        <button
          type="button"
          onClick={handleCallToggle}
          aria-pressed={calling}
          className={`w-full rounded-full p-1.5 pr-3.5 flex items-center justify-between transition-all duration-200 cursor-pointer ${
            calling
              ? 'bg-[#E8F6E3] ring-1 ring-[#70C94C]/50'
              : 'bg-[#F5F6FA] hover:bg-[#ECEFF6]'
          }`}
        >
          <span className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-[#70C94C] text-white flex items-center justify-center shadow-[0_4px_10px_rgba(112,201,76,0.35)] shrink-0">
              <Phone className="w-3.5 h-3.5" strokeWidth={2.3} />
            </span>
            <span className="text-[12.5px] font-semibold text-[#1D2338] whitespace-nowrap">
              {calling ? 'In call · Tap to end' : 'Swipe to call'}
            </span>
          </span>
          <ChevronsRight
            className={`w-4 h-4 transition-transform duration-200 ${
              calling ? 'text-[#70C94C] translate-x-0.5' : 'text-[#9EA3B0]'
            }`}
            strokeWidth={2}
          />
        </button>

        {/* Bottom metadata */}
        <div className="flex items-center justify-between gap-2 pt-0.5 text-[11.5px] font-medium text-[#8B8F9E]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <MessageSquare className="w-3.5 h-3.5 text-[#8B8F9E]" strokeWidth={2} />
            <span className="tabular-nums">10 comments</span>
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <FileCode2 className="w-3.5 h-3.5 text-[#8B8F9E]" strokeWidth={2} />
            <span className="tabular-nums">8 Files.fig</span>
          </span>
        </div>
      </article>

      {/* Card 2: Portfolio App */}
      <article className="bg-[#386E6B] text-white rounded-[24px] p-5 shadow-[0_14px_34px_rgba(56,110,107,0.22)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(56,110,107,0.28)] transition-all duration-200 flex flex-col justify-between gap-4 relative">
        <div>
          <div className="flex items-start justify-between gap-2">
            <span className="text-[12px] font-medium text-[#B8DAD7]">
              {portfolioProject.category}
            </span>
            <button
              type="button"
              onClick={onEditPortfolio}
              aria-label="Edit Portfolio App project"
              className="w-7 h-7 -mr-1 -mt-1 rounded-lg inline-flex items-center justify-center text-[#CBE6E4] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" strokeWidth={2} />
            </button>
          </div>

          <h2 className="text-[18px] font-bold text-white tracking-[-0.01em] mt-0.5">
            {portfolioProject.title}
          </h2>

          <div className="mt-3">
            <span className="inline-block bg-white/14 text-[#E6F4F3] text-[11.5px] font-medium px-3 py-1 rounded-full">
              {portfolioProject.tag}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3.5">
          <div className="flex items-center justify-between gap-2 text-[11.5px] font-medium text-[#CBE6E4]">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Calendar className="w-3.5 h-3.5" strokeWidth={2} />
              <span className="tabular-nums">{portfolioProject.date}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5" strokeWidth={2} />
              <span className="tabular-nums">{portfolioProject.timeAgo}</span>
            </span>
          </div>

          <div className="flex items-center -space-x-1.5">
            {DISCUSSION_AVATARS.map((member) => (
              <Avatar
                key={member.name}
                src={member.src}
                name={member.name}
                sizeClass="w-7 h-7"
                className="ring-2 ring-[#386E6B]"
              />
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Lock, Pencil, UserPlus } from 'lucide-react';
import { AccessLevel } from '../types/dashboard';

interface DashboardHeaderProps {
  title: string;
  accessLevel: AccessLevel;
  invitedCount: number;
  onChangeAccess: (level: AccessLevel) => void;
  onOpenEditTitle: () => void;
  onOpenInvite: () => void;
}

const ACCESS_OPTIONS: AccessLevel[] = ['Limited access', 'Full access', 'View only'];

export function DashboardHeader({
  title,
  accessLevel,
  invitedCount,
  onChangeAccess,
  onOpenEditTitle,
  onOpenInvite,
}: DashboardHeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <header className="flex flex-col gap-2.5 pt-1">
      <div className="flex items-center gap-3 flex-wrap">
        <h1 className="text-[24px] sm:text-[28px] lg:text-[30px] font-bold tracking-[-0.02em] text-[#1D2338] leading-tight">
          {title}
        </h1>
        <button
          type="button"
          onClick={onOpenEditTitle}
          aria-label="Edit dashboard title"
          className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-[#787C8C] hover:text-[#1D2338] hover:bg-white/75 transition-colors duration-200 cursor-pointer"
        >
          <Pencil className="w-4 h-4" strokeWidth={2} />
        </button>
      </div>

      <div className="flex items-center gap-4 flex-wrap">
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            aria-expanded={dropdownOpen}
            aria-haspopup="listbox"
            aria-label={`Access level: ${accessLevel}`}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#6C7080] hover:text-[#1D2338] py-1 px-1.5 -ml-1.5 rounded-lg hover:bg-white/60 transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            <Lock className="w-3.5 h-3.5 text-[#787C8C]" strokeWidth={2} />
            <span>{accessLevel}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#787C8C] transition-transform duration-200 ${
                dropdownOpen ? 'rotate-180' : ''
              }`}
              strokeWidth={2}
            />
          </button>

          {dropdownOpen && (
            <div
              role="listbox"
              aria-label="Access permissions"
              className="absolute left-0 top-full mt-1.5 w-44 bg-white rounded-xl shadow-[0_12px_32px_rgba(29,35,56,0.12)] border border-[#F1E8DA] py-1.5 z-30"
            >
              {ACCESS_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  role="option"
                  aria-selected={opt === accessLevel}
                  onClick={() => {
                    onChangeAccess(opt);
                    setDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 text-[13px] transition-colors cursor-pointer ${
                    opt === accessLevel
                      ? 'bg-[#FFF5DC] text-[#1D2338] font-semibold'
                      : 'text-[#5A5E6E] hover:bg-[#FFF9ED]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenInvite}
          className="inline-flex items-center gap-1.5 bg-[#FFBD24] hover:bg-[#F5B014] active:scale-[0.98] text-[#1D2338] text-[12.5px] font-semibold px-4 py-1.5 rounded-full shadow-[0_6px_16px_rgba(255,189,36,0.28)] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
        >
          <UserPlus className="w-3.5 h-3.5" strokeWidth={2.2} />
          <span>Invite{invitedCount > 0 ? ` (${invitedCount})` : ''}</span>
        </button>
      </div>
    </header>
  );
}

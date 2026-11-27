import { Pencil } from 'lucide-react';
import { ProfileData } from '../types/dashboard';
import { Avatar } from './Avatar';

interface ProfileCardProps {
  profile: ProfileData;
  onEdit: () => void;
}

export function ProfileCard({ profile, onEdit }: ProfileCardProps) {
  const size = 94;
  const strokeWidth = 4.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, profile.completion));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <article className="bg-white rounded-[26px] p-5 shadow-[0_14px_34px_rgba(29,35,56,0.05)] flex flex-col items-center text-center relative">
      <div className="w-full flex items-start justify-between gap-2">
        <div className="text-left">
          <h2 className="text-[13px] font-bold text-[#1D2338]">My Profile</h2>
          <p className="text-[11px] font-medium text-[#8B8F9E] mt-0.5 tabular-nums">
            {clamped}% Completed your profile
          </p>
        </div>

        <button
          type="button"
          onClick={onEdit}
          aria-label="Edit profile"
          className="w-7 h-7 -mr-1 -mt-1 rounded-lg inline-flex items-center justify-center text-[#787C8C] hover:text-[#1D2338] hover:bg-[#F5F6FA] transition-colors cursor-pointer"
        >
          <Pencil className="w-3.5 h-3.5" strokeWidth={2} />
        </button>
      </div>

      {/* Circular profile avatar with orange progress ring & small decorative dots */}
      <div className="relative w-[108px] h-[108px] flex items-center justify-center mt-3 mb-2">
        {/* Decorative colored dots around avatar */}
        <span
          aria-hidden="true"
          className="absolute top-1.5 left-2 w-2 h-2 rounded-full bg-[#FFBD24]"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-1.5 w-1.5 h-1.5 rounded-full bg-[#6957D8]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-1 w-1.5 h-1.5 rounded-full bg-[#70C94C]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2.5 w-2 h-2 rounded-full bg-[#FF784E]"
        />

        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          aria-hidden="true"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#FFE9DF"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#FF784E"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-500 ease-out"
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <Avatar
            src={profile.avatar}
            name={profile.name}
            sizeClass="w-[74px] h-[74px]"
            className="ring-2 ring-white"
          />
        </div>
      </div>

      <h3 className="text-[15.5px] font-bold text-[#1D2338] leading-snug">
        {profile.name}
      </h3>
      <p className="text-[12px] font-medium text-[#8B8F9E] mt-0.5">
        {profile.role}
      </p>
    </article>
  );
}

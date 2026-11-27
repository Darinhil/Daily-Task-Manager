import { useState } from 'react';

interface AvatarProps {
  src: string;
  name: string;
  sizeClass?: string;
  className?: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Avatar({
  src,
  name,
  sizeClass = 'w-9 h-9',
  className = '',
}: AvatarProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <span
        aria-label={name}
        className={`${sizeClass} inline-flex items-center justify-center rounded-full bg-[#FFE2C6] text-[#1D2338] text-xs font-semibold shrink-0 select-none ${className}`}
      >
        {getInitials(name)}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${sizeClass} rounded-full object-cover object-center shrink-0 bg-[#F9DCCB] ${className}`}
    />
  );
}

import { useState } from 'react';

interface StudentAvatarProps {
  name: string;
  photoUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}

const AVATAR_TONES = [
  'bg-slate-800 text-white dark:bg-slate-700',
  'bg-indigo-700 text-white dark:bg-indigo-600',
  'bg-slate-700 text-slate-50 dark:bg-slate-600',
  'bg-indigo-900 text-indigo-50 dark:bg-indigo-700',
  'bg-sky-900 text-sky-50 dark:bg-sky-700',
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getToneClass(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_TONES[Math.abs(hash) % AVATAR_TONES.length];
}

export function StudentAvatar({ name, photoUrl, size = 'md' }: StudentAvatarProps) {
  const [imageError, setImageError] = useState(false);

  const sizeClasses = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-9 w-9 text-xs',
    lg: 'h-16 w-16 text-lg',
  }[size];

  if (photoUrl && !imageError) {
    return (
      <img
        src={photoUrl}
        alt={`${name} profile`}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className={`${sizeClasses} shrink-0 rounded-lg object-cover border border-slate-200 dark:border-slate-700`}
      />
    );
  }

  return (
    <div
      aria-label={name}
      className={`${sizeClasses} ${getToneClass(
        name
      )} shrink-0 rounded-lg flex items-center justify-center font-display font-semibold tracking-tight select-none`}
    >
      {getInitials(name)}
    </div>
  );
}

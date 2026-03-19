import React from 'react';
import { getInitials } from '../../lib/utils';

interface AvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isElite?: boolean;
  isPioneer?: boolean;
}

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-lg',
  xl: 'w-20 h-20 text-2xl',
};

export function Avatar({ name, src, size = 'md', isElite, isPioneer }: AvatarProps) {
  const colors = [
    'from-brand-500 to-brand-700',
    'from-purple-500 to-purple-700',
    'from-emerald-500 to-emerald-700',
    'from-rose-500 to-rose-700',
    'from-amber-500 to-amber-700',
    'from-cyan-500 to-cyan-700',
  ];
  const colorIndex = name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % colors.length;

  return (
    <div className={`relative inline-flex items-center justify-center rounded-full bg-gradient-to-br ${colors[colorIndex]} font-semibold text-white ${sizeClasses[size]} ${isElite ? 'ring-2 ring-zfuel-400' : ''}`}>
      {src ? (
        <img src={src} alt={name} className="w-full h-full rounded-full object-cover" />
      ) : (
        <span>{getInitials(name)}</span>
      )}
      {isPioneer && (
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-500 rounded-full flex items-center justify-center text-[8px]">P</span>
      )}
      {isElite && (
        <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-zfuel-500 rounded-full flex items-center justify-center text-[10px] font-bold text-gray-900">E</span>
      )}
    </div>
  );
}

import React from 'react';
import { Lock, Globe, Users, HeartHandshake } from 'lucide-react';
import { PrivacyLevel } from '../types';

interface SectionCardProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  privacy?: PrivacyLevel;
  onPrivacyChange?: (level: PrivacyLevel) => void;
  className?: string;
  noPadding?: boolean;
}

export const SectionCard: React.FC<SectionCardProps> = ({ 
  title, icon, children, privacy, onPrivacyChange, className = "", noPadding = false
}) => {
  const getPrivacyIcon = () => {
    switch (privacy) {
      case 'private': return <Lock size={12} className="text-zinc-400" />;
      case 'close_friends': return <HeartHandshake size={12} className="text-pink-500" />;
      case 'friends': return <Users size={12} className="text-zinc-600" />;
      case 'public': return <Globe size={12} className="text-zinc-800" />;
    }
  };
  const getPrivacyLabel = () => {
    switch (privacy) {
      case 'private': return 'Only Me';
      case 'close_friends': return 'Close Friends';
      case 'friends': return 'Friends';
      case 'public': return 'Public';
    }
  };

  return (
    <div className={`bg-white rounded-xl border border-zinc-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] overflow-hidden ${className}`}>
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          {icon && <span className="text-zinc-400">{icon}</span>}
          <h2 className="text-sm font-semibold text-zinc-800 tracking-wide uppercase">{title}</h2>
        </div>
        {privacy && onPrivacyChange && (
          <div className="relative group">
            <button className="flex items-center gap-2 px-3 py-1 bg-zinc-50 border border-zinc-100 rounded-full text-xs font-medium text-zinc-600">
              {getPrivacyIcon()} <span>{getPrivacyLabel()}</span>
            </button>
            <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-lg shadow-xl border border-zinc-100 py-1 hidden group-hover:block z-10">
              {['private', 'close_friends', 'friends', 'public'].map(p => (
                <button key={p} onClick={() => onPrivacyChange(p as any)} className="w-full text-left px-4 py-2 text-xs hover:bg-zinc-50 capitalize">
                  {p.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className={noPadding ? '' : 'px-5 pb-5'}>{children}</div>
    </div>
  );
};

import React from 'react';
import { UserPlus, UserCheck, Sparkles } from 'lucide-react';
import { User } from '../types';

interface SuggestedUsersProps {
  users: User[];
  currentUser: User | null;
  onToggleFollow: (userId: string) => void;
  onOpenProfile: (username: string) => void;
}

export const SuggestedUsers: React.FC<SuggestedUsersProps> = ({
  users,
  currentUser,
  onToggleFollow,
  onOpenProfile,
}) => {
  const suggestions = users.filter(u => u.id !== currentUser?.id).slice(0, 5);

  return (
    <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-5 shadow-2xl space-y-4 hover:border-white/20 transition-all">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-xs text-white/40 uppercase tracking-widest flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Suggested For You
        </h3>
        <span className="text-xs font-bold text-blue-400 hover:text-blue-300 cursor-pointer transition-colors">See All</span>
      </div>

      {/* Suggested List */}
      <div className="space-y-3.5">
        {suggestions.map(user => (
          <div key={user.id} className="flex items-center justify-between gap-3">
            <button
              onClick={() => onOpenProfile(user.username)}
              className="flex items-center gap-2.5 text-left flex-1 min-w-0 group"
            >
              <img
                src={user.profilePic}
                alt={user.username}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-white/10 group-hover:ring-purple-500/50 transition-all"
              />
              <div className="truncate">
                <div className="font-bold text-xs text-white truncate group-hover:underline">
                  @{user.username}
                </div>
                <div className="text-[11px] text-white/40 truncate">
                  {user.fullName}
                </div>
              </div>
            </button>

            <button
              onClick={() => onToggleFollow(user.id)}
              className={`px-3.5 py-1 rounded-xl font-bold text-xs transition-all ${
                user.isFollowing
                  ? 'bg-white/10 text-white/60 hover:bg-white/20'
                  : 'bg-white text-black hover:bg-white/90 shadow-md hover:scale-105'
              }`}
            >
              {user.isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="pt-3 text-[10px] uppercase tracking-widest text-white/20 leading-relaxed border-t border-white/10">
        SocialGram Platform &bull; Django + Atmospheric UI
      </div>

    </div>
  );
};

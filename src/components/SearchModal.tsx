import React, { useState } from 'react';
import { Search, X, User as UserIcon, Grid } from 'lucide-react';
import { User, Post } from '../types';

interface SearchModalProps {
  users: User[];
  posts: Post[];
  onClose: () => void;
  onOpenProfile: (username: string) => void;
  onOpenPostDetail: (post: Post) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  users,
  posts,
  onClose,
  onOpenProfile,
  onOpenPostDetail,
}) => {
  const [query, setQuery] = useState('');

  const filteredUsers = query.trim()
    ? users.filter(u => u.username.toLowerCase().includes(query.toLowerCase()) || u.fullName.toLowerCase().includes(query.toLowerCase()))
    : [];

  const filteredPosts = query.trim()
    ? posts.filter(p => p.caption.toLowerCase().includes(query.toLowerCase()) || (p.location && p.location.toLowerCase().includes(query.toLowerCase())))
    : [];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-2xl flex items-start justify-center pt-20 p-4">
      <div className="bg-slate-950/90 border border-white/10 rounded-3xl w-full max-w-lg p-6 shadow-2xl space-y-4 backdrop-blur-2xl text-white">
        
        {/* Input */}
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-white/40" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search users, captions, or locations..."
            autoFocus
            className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white/5 border border-white/10 text-white text-sm font-medium placeholder-white/40 focus:outline-none focus:border-white/30"
          />
          <button onClick={onClose} className="absolute right-3.5 p-1 text-white/40 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto space-y-4 no-scrollbar">
          {query.trim() === '' ? (
            <div className="text-center py-10 text-white/30 text-xs font-semibold uppercase tracking-widest">
              Type to search people, tags, or locations...
            </div>
          ) : (
            <>
              {/* Users section */}
              {filteredUsers.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">Users</h4>
                  <div className="space-y-2">
                    {filteredUsers.map(u => (
                      <button
                        key={u.id}
                        onClick={() => { onClose(); onOpenProfile(u.username); }}
                        className="w-full flex items-center gap-3 p-2.5 rounded-2xl hover:bg-white/10 transition-colors text-left"
                      >
                        <img src={u.profilePic} className="w-10 h-10 rounded-full object-cover ring-1 ring-white/20" />
                        <div>
                          <div className="font-bold text-xs text-white">@{u.username}</div>
                          <div className="text-[11px] text-white/40">{u.fullName}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Posts section */}
              {filteredPosts.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">Posts</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {filteredPosts.map(p => (
                      <div
                        key={p.id}
                        onClick={() => { onClose(); onOpenPostDetail(p); }}
                        className="aspect-square rounded-2xl overflow-hidden cursor-pointer hover:scale-105 transition-transform border border-white/10"
                      >
                        <img src={p.imageUrl} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filteredUsers.length === 0 && filteredPosts.length === 0 && (
                <div className="text-center py-10 text-white/30 text-xs font-semibold uppercase tracking-widest">
                  No matching users or posts found for "{query}".
                </div>
              )}
            </>
          )}
        </div>

      </div>
    </div>
  );
};

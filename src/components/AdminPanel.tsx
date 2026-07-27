import React, { useState } from 'react';
import { ShieldCheck, Users, Image as ImageIcon, MessageSquare, Trash2, CheckCircle, X, AlertTriangle } from 'lucide-react';
import { User, Post } from '../types';

interface AdminPanelProps {
  users: User[];
  posts: Post[];
  onClose: () => void;
  onDeletePost: (postId: string) => void;
  onDeleteUser: (userId: string) => void;
  onToggleVerifyUser: (userId: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  users,
  posts,
  onClose,
  onDeletePost,
  onDeleteUser,
  onToggleVerifyUser,
}) => {
  const [tab, setTab] = useState<'users' | 'posts'>('users');

  const totalLikes = posts.reduce((sum, p) => sum + p.likesCount, 0);
  const totalComments = posts.reduce((sum, p) => sum + p.comments.length, 0);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-purple-500/30 rounded-3xl w-full max-w-4xl h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white flex items-center justify-between border-b border-purple-800">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-purple-400" />
            <div>
              <h2 className="font-bold text-lg">SocialGram Django Admin Dashboard</h2>
              <p className="text-xs text-purple-300">System metrics, user management & moderation controls</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* System Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-5 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
          <div className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3">
            <div className="p-2.5 bg-blue-100 dark:bg-blue-950 text-blue-600 rounded-xl">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-semibold uppercase">Users</div>
              <div className="text-lg font-bold text-slate-900 dark:text-slate-100">{users.length}</div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3">
            <div className="p-2.5 bg-purple-100 dark:bg-purple-950 text-purple-600 rounded-xl">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-semibold uppercase">Posts</div>
              <div className="text-lg font-bold text-slate-900 dark:text-slate-100">{posts.length}</div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3">
            <div className="p-2.5 bg-rose-100 dark:bg-rose-950 text-rose-600 rounded-xl">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-semibold uppercase">Comments</div>
              <div className="text-lg font-bold text-slate-900 dark:text-slate-100">{totalComments}</div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3">
            <div className="p-2.5 bg-amber-100 dark:bg-amber-950 text-amber-600 rounded-xl">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-semibold uppercase">Likes</div>
              <div className="text-lg font-bold text-slate-900 dark:text-slate-100">{totalLikes}</div>
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="px-6 pt-3 flex gap-4 border-b border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setTab('users')}
            className={`pb-2 text-xs sm:text-sm font-bold border-b-2 transition-all ${
              tab === 'users' ? 'border-purple-600 text-purple-600' : 'border-transparent text-slate-400'
            }`}
          >
            Manage Users ({users.length})
          </button>
          <button
            onClick={() => setTab('posts')}
            className={`pb-2 text-xs sm:text-sm font-bold border-b-2 transition-all ${
              tab === 'posts' ? 'border-purple-600 text-purple-600' : 'border-transparent text-slate-400'
            }`}
          >
            Manage Posts ({posts.length})
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'users' ? (
            <div className="space-y-3">
              {users.map(user => (
                <div key={user.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={user.profilePic} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                        @{user.username}
                        {user.isVerified && <span className="text-[10px] bg-blue-500 text-white px-1.5 rounded-full">Verified</span>}
                        {user.isStaff && <span className="text-[10px] bg-purple-600 text-white px-1.5 rounded-full">Admin</span>}
                      </div>
                      <div className="text-xs text-slate-400">{user.email} &bull; Joined {user.createdAt.slice(0,10)}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onToggleVerifyUser(user.id)}
                      className={`px-3 py-1 rounded-xl text-xs font-semibold ${
                        user.isVerified ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {user.isVerified ? 'Verified' : 'Verify Email'}
                    </button>
                    {!user.isStaff && (
                      <button
                        onClick={() => onDeleteUser(user.id)}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                        title="Delete User Account"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {posts.map(post => (
                <div key={post.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={post.imageUrl} className="w-14 h-14 rounded-xl object-cover" />
                    <div>
                      <div className="font-bold text-xs text-slate-900 dark:text-slate-100">@{post.author.username}</div>
                      <p className="text-xs text-slate-500 line-clamp-1">{post.caption}</p>
                      <div className="text-[10px] text-slate-400">{post.likesCount} likes &bull; {post.comments.length} comments</div>
                    </div>
                  </div>

                  <button
                    onClick={() => onDeletePost(post.id)}
                    className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

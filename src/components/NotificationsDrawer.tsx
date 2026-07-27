import React from 'react';
import { X, Heart, MessageCircle, UserPlus, CheckCheck, Bell } from 'lucide-react';
import { Notification } from '../types';

interface NotificationsDrawerProps {
  notifications: Notification[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onOpenProfile: (username: string) => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  notifications,
  onClose,
  onMarkAllRead,
  onOpenProfile,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex justify-end animate-fade-in">
      <div className="bg-slate-950/90 backdrop-blur-2xl border-l border-white/10 w-full max-w-sm h-full flex flex-col p-5 shadow-2xl text-white">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-rose-500" />
            <h3 className="font-bold text-base text-white">Notifications</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onMarkAllRead}
              className="text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
            >
              <CheckCheck className="w-3.5 h-3.5" /> Read All
            </button>
            <button onClick={onClose} className="p-1.5 rounded-full text-white/40 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto space-y-3 py-4 no-scrollbar">
          {notifications.map(n => (
            <div
              key={n.id}
              className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                n.isRead
                  ? 'bg-white/5 border-white/5 text-white/60'
                  : 'bg-white/10 border-white/20 text-white shadow-lg'
              }`}
            >
              <div className="flex items-center gap-3">
                <button onClick={() => { onClose(); onOpenProfile(n.sender.username); }}>
                  <img src={n.sender.profilePic} className="w-10 h-10 rounded-full object-cover ring-1 ring-white/20" />
                </button>
                <div className="text-xs">
                  <button
                    onClick={() => { onClose(); onOpenProfile(n.sender.username); }}
                    className="font-bold hover:underline mr-1 text-white"
                  >
                    @{n.sender.username}
                  </button>
                  <span className="text-white/80">
                    {n.type === 'like' && 'liked your post.'}
                    {n.type === 'comment' && `commented: "${n.commentText}"`}
                    {n.type === 'follow' && 'started following you.'}
                  </span>
                  <div className="text-[10px] uppercase tracking-widest text-white/30 mt-1">{n.createdAt}</div>
                </div>
              </div>

              {n.postImageUrl && (
                <img src={n.postImageUrl} className="w-10 h-10 rounded-xl object-cover ring-1 ring-white/10" />
              )}
            </div>
          ))}

          {notifications.length === 0 && (
            <div className="text-center py-20 text-white/30">
              <Bell className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p className="text-xs uppercase tracking-widest font-bold">No new notifications</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

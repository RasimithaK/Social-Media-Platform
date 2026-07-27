import React from 'react';
import { 
  Instagram, 
  Search, 
  PlusSquare, 
  Bell, 
  Moon, 
  Sun, 
  Code2, 
  ShieldCheck, 
  User as UserIcon,
  Home,
  LogOut,
  Bookmark
} from 'lucide-react';
import { User, Notification } from '../types';

interface HeaderProps {
  currentUser: User | null;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  onOpenCreatePost: () => void;
  onOpenNotifications: () => void;
  onOpenSearch: () => void;
  onOpenCodeViewer: () => void;
  onOpenAdmin: () => void;
  onOpenAuth: () => void;
  onOpenProfile: (username: string) => void;
  onGoHome: () => void;
  onLogout: () => void;
  notifications: Notification[];
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  theme,
  toggleTheme,
  onOpenCreatePost,
  onOpenNotifications,
  onOpenSearch,
  onOpenCodeViewer,
  onOpenAdmin,
  onOpenAuth,
  onOpenProfile,
  onGoHome,
  onLogout,
  notifications,
}) => {
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-black/40 border-b border-white/10 transition-colors duration-300 shadow-2xl">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button 
          onClick={onGoHome}
          className="flex items-center gap-2.5 text-left group focus:outline-none"
        >
          <div className="p-2 rounded-xl bg-gradient-to-tr from-yellow-400 via-pink-600 to-purple-600 text-white shadow-lg group-hover:scale-105 transition-transform">
            <Instagram className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-2xl tracking-tight bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">
              SocialGram
            </span>
            <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-white/10 text-white/70 border border-white/10">
              Django + Glass
            </span>
          </div>
        </button>

        {/* Search Bar Trigger */}
        <button 
          onClick={onOpenSearch}
          className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-white/60 text-xs sm:text-sm border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all w-52 lg:w-72 backdrop-blur-md"
        >
          <Search className="w-4 h-4 text-white/40" />
          <span className="truncate">Search trends, posts, or people...</span>
        </button>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          
          {/* Django Source Inspector */}
          <button
            onClick={onOpenCodeViewer}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10 shadow-sm transition-all"
            title="Inspect full Django Project Code"
          >
            <Code2 className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">Django Code</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-300" />}
          </button>

          {/* Admin Panel Link */}
          {currentUser?.isStaff && (
            <button
              onClick={onOpenAdmin}
              className="p-2 rounded-xl text-purple-400 hover:text-purple-300 hover:bg-purple-500/20 transition-colors"
              title="Django Admin Dashboard"
            >
              <ShieldCheck className="w-5 h-5" />
            </button>
          )}

          {currentUser ? (
            <>
              {/* Home */}
              <button
                onClick={onGoHome}
                className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                title="Home Feed"
              >
                <Home className="w-5 h-5" />
              </button>

              {/* Create Post */}
              <button
                onClick={onOpenCreatePost}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white text-black font-bold text-xs sm:text-sm hover:bg-white/90 shadow-lg transition-all hover:scale-105"
              >
                <PlusSquare className="w-4 h-4" />
                <span className="hidden sm:inline">New Post</span>
              </button>

              {/* Notifications */}
              <button
                onClick={onOpenNotifications}
                className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors relative"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border border-black animate-pulse"></span>
                )}
              </button>

              {/* User Avatar & Profile */}
              <button
                onClick={() => onOpenProfile(currentUser.username)}
                className="flex items-center gap-2 p-0.5 rounded-full hover:scale-105 transition-transform"
              >
                <div className="w-8 h-8 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600">
                  <img
                    src={currentUser.profilePic}
                    alt={currentUser.username}
                    className="w-full h-full rounded-full object-cover border border-black"
                  />
                </div>
              </button>

              {/* Logout */}
              <button
                onClick={onLogout}
                className="p-2 rounded-xl text-white/40 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-white text-black font-bold text-xs sm:text-sm shadow-md hover:bg-white/90 transition-all"
            >
              <UserIcon className="w-4 h-4" />
              <span>Log In</span>
            </button>
          )}

        </div>
      </div>
    </header>
  );
};

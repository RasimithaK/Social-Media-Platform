import React, { useState } from 'react';
import { X, Lock, Mail, User as UserIcon, CheckCircle2, Sparkles, KeyRound } from 'lucide-react';
import { User } from '../types';

interface AuthModalProps {
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
  allUsers: User[];
}

export const AuthModal: React.FC<AuthModalProps> = ({
  onClose,
  onLoginSuccess,
  allUsers,
}) => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot' | 'verify'>('login');
  
  // Login State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Register State
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regFullName, setRegFullName] = useState('');
  const [regPassword, setRegPassword] = useState('');

  // Verification State
  const [verifyToken, setVerifyToken] = useState('token-demo-8849');
  const [isVerified, setIsVerified] = useState(false);
  const [message, setMessage] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const found = allUsers.find(u => u.username === username || u.email === username);
    if (found) {
      onLoginSuccess(found);
      onClose();
    } else if (username) {
      // Create quick temporary user session
      const newUser: User = {
        id: `u_${Date.now()}`,
        username: username,
        fullName: username,
        email: `${username}@socialgram.com`,
        profilePic: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
        bio: 'New SocialGram Explorer ✨',
        followersCount: 0,
        followingCount: 0,
        createdAt: new Date().toISOString(),
      };
      onLoginSuccess(newUser);
      onClose();
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regUsername || !regEmail) return;
    const createdUser: User = {
      id: `u_${Date.now()}`,
      username: regUsername,
      fullName: regFullName || regUsername,
      email: regEmail,
      profilePic: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
      bio: 'Just joined SocialGram!',
      followersCount: 0,
      followingCount: 0,
      isVerified: false,
      createdAt: new Date().toISOString(),
    };
    setMessage(`Account created! A verification link was sent to ${regEmail}`);
    setMode('verify');
    setTimeout(() => {
      onLoginSuccess(createdUser);
    }, 1500);
  };

  const handleQuickLogin = (user: User) => {
    onLoginSuccess(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">
              {mode === 'login' && 'Log In to SocialGram'}
              {mode === 'register' && 'Create Account'}
              {mode === 'forgot' && 'Reset Password'}
              {mode === 'verify' && 'Email Verification'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Demo Login Preset Buttons */}
        {mode === 'login' && (
          <div className="bg-purple-50 dark:bg-purple-950/40 p-3 rounded-2xl border border-purple-200 dark:border-purple-800 text-xs">
            <div className="font-bold text-purple-800 dark:text-purple-300 mb-1.5">⚡ One-Click Demo Test Accounts:</div>
            <div className="flex flex-wrap gap-2">
              {allUsers.slice(0, 3).map(u => (
                <button
                  key={u.id}
                  onClick={() => handleQuickLogin(u)}
                  className="px-2.5 py-1 bg-white dark:bg-slate-800 rounded-lg font-semibold text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-purple-500"
                >
                  @{u.username}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Message Banner */}
        {message && (
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 rounded-xl text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> {message}
          </div>
        )}

        {/* LOGIN FORM */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Username or Email</label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="alex_designer"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm focus:outline-none"
              />
            </div>

            <button type="submit" className="w-full py-2.5 bg-purple-600 text-white font-semibold rounded-xl text-sm shadow-md">
              Log In
            </button>

            <div className="flex justify-between text-xs text-slate-500 pt-2">
              <button type="button" onClick={() => setMode('forgot')} className="hover:underline">Forgot Password?</button>
              <button type="button" onClick={() => setMode('register')} className="text-purple-600 font-bold hover:underline">Sign Up</button>
            </div>
          </form>
        )}

        {/* REGISTER FORM */}
        {mode === 'register' && (
          <form onSubmit={handleRegister} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Username</label>
              <input
                type="text"
                value={regUsername}
                onChange={e => setRegUsername(e.target.value)}
                placeholder="johndoe"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Email</label>
              <input
                type="email"
                value={regEmail}
                onChange={e => setRegEmail(e.target.value)}
                placeholder="john@example.com"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Full Name</label>
              <input
                type="text"
                value={regFullName}
                onChange={e => setRegFullName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm focus:outline-none"
              />
            </div>

            <button type="submit" className="w-full py-2.5 bg-purple-600 text-white font-semibold rounded-xl text-sm shadow-md">
              Create Account
            </button>

            <div className="text-center text-xs text-slate-500 pt-2">
              Already have an account? <button type="button" onClick={() => setMode('login')} className="text-purple-600 font-bold hover:underline">Log In</button>
            </div>
          </form>
        )}

        {/* FORGOT PASSWORD FORM */}
        {mode === 'forgot' && (
          <div className="space-y-3">
            <p className="text-xs text-slate-500">Enter your email address and we'll send you a password reset link.</p>
            <input
              type="email"
              placeholder="user@example.com"
              className="w-full px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm focus:outline-none"
            />
            <button
              onClick={() => { setMessage('Reset link sent to your email.'); setMode('login'); }}
              className="w-full py-2.5 bg-purple-600 text-white font-semibold rounded-xl text-sm shadow-md"
            >
              Send Reset Link
            </button>
            <button onClick={() => setMode('login')} className="w-full text-xs text-slate-400 hover:underline">
              Back to Login
            </button>
          </div>
        )}

        {/* VERIFICATION FORM */}
        {mode === 'verify' && (
          <div className="space-y-3 text-center py-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">Verification Token Sent!</h4>
            <p className="text-xs text-slate-500">Account verified automatically. Redirecting to feed...</p>
          </div>
        )}

      </div>
    </div>
  );
};

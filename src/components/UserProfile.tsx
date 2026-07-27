import React, { useState } from 'react';
import { 
  Grid, 
  Bookmark, 
  Heart, 
  Settings, 
  Link as LinkIcon, 
  UserCheck, 
  UserPlus, 
  X, 
  Camera, 
  Lock, 
  Users
} from 'lucide-react';
import { User, Post } from '../types';

interface UserProfileProps {
  profileUser: User;
  currentUser: User | null;
  posts: Post[];
  onToggleFollow: (userId: string) => void;
  onUpdateProfile: (updated: Partial<User>) => void;
  onOpenPostDetail: (post: Post) => void;
  allUsers: User[];
  onOpenProfile: (username: string) => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({
  profileUser,
  currentUser,
  posts,
  onToggleFollow,
  onUpdateProfile,
  onOpenPostDetail,
  allUsers,
  onOpenProfile,
}) => {
  const [activeTab, setActiveTab] = useState<'posts' | 'saved' | 'liked'>('posts');
  const [showEditModal, setShowEditModal] = useState(false);
  const [showFollowersModal, setShowFollowersModal] = useState(false);
  const [showFollowingModal, setShowFollowingModal] = useState(false);

  // Edit form state
  const [fullName, setFullName] = useState(profileUser.fullName);
  const [bio, setBio] = useState(profileUser.bio);
  const [website, setWebsite] = useState(profileUser.website || '');
  const [profilePic, setProfilePic] = useState(profileUser.profilePic);

  const isSelf = currentUser?.id === profileUser.id;

  const userPosts = posts.filter(p => p.author.id === profileUser.id);
  const savedPosts = posts.filter(p => p.isSaved && isSelf);
  const likedPosts = posts.filter(p => p.isLiked && isSelf);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ fullName, bio, website, profilePic });
    setShowEditModal(false);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfilePic(URL.createObjectURL(file));
    }
  };

  const displayedPosts = activeTab === 'posts' ? userPosts : activeTab === 'saved' ? savedPosts : likedPosts;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Profile Header Card */}
      <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 shadow-2xl hover:border-white/20 transition-all">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
          
          {/* Avatar Ring */}
          <div className="relative group">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full p-[3px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 shadow-2xl">
              <img
                src={profileUser.profilePic}
                alt={profileUser.username}
                className="w-full h-full rounded-full object-cover border-2 border-black"
              />
            </div>
          </div>

          {/* User Details */}
          <div className="flex-1 text-center sm:text-left space-y-4">
            
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                @{profileUser.username}
              </h2>

              {isSelf ? (
                <button
                  onClick={() => setShowEditModal(true)}
                  className="px-4 py-1.5 rounded-xl border border-white/20 font-bold text-xs text-white bg-white/5 hover:bg-white/10 transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <Settings className="w-3.5 h-3.5" /> Edit Profile
                </button>
              ) : (
                <button
                  onClick={() => onToggleFollow(profileUser.id)}
                  className={`px-5 py-1.5 rounded-xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5 ${
                    profileUser.isFollowing
                      ? 'bg-white/10 text-white/70 hover:bg-white/20'
                      : 'bg-white text-black hover:bg-white/90 hover:scale-105'
                  }`}
                >
                  {profileUser.isFollowing ? (
                    <>
                      <UserCheck className="w-3.5 h-3.5" /> Following
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-3.5 h-3.5" /> Follow
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Stats Row */}
            <div className="flex items-center justify-center sm:justify-start gap-6 text-sm">
              <div>
                <span className="font-bold text-white">{userPosts.length}</span>{' '}
                <span className="text-white/40 uppercase tracking-widest text-xs font-semibold">posts</span>
              </div>
              <button 
                onClick={() => setShowFollowersModal(true)}
                className="hover:underline text-left"
              >
                <span className="font-bold text-white">{profileUser.followersCount}</span>{' '}
                <span className="text-white/40 uppercase tracking-widest text-xs font-semibold">followers</span>
              </button>
              <button 
                onClick={() => setShowFollowingModal(true)}
                className="hover:underline text-left"
              >
                <span className="font-bold text-white">{profileUser.followingCount}</span>{' '}
                <span className="text-white/40 uppercase tracking-widest text-xs font-semibold">following</span>
              </button>
            </div>

            {/* Bio & Details */}
            <div className="space-y-1 text-sm">
              <h4 className="font-bold text-white">{profileUser.fullName}</h4>
              <p className="text-white/70 leading-relaxed max-w-lg">{profileUser.bio}</p>
              {profileUser.website && (
                <a
                  href={profileUser.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-blue-400 font-semibold hover:underline"
                >
                  <LinkIcon className="w-3.5 h-3.5" /> {profileUser.website}
                </a>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* Profile Tabs */}
      <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-2xl p-2 flex justify-center gap-2 shadow-2xl">
        <button
          onClick={() => setActiveTab('posts')}
          className={`flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
            activeTab === 'posts' 
              ? 'bg-white text-black shadow-lg' 
              : 'text-white/60 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Grid className="w-4 h-4" /> Posts ({userPosts.length})
        </button>

        {isSelf && (
          <>
            <button
              onClick={() => setActiveTab('saved')}
              className={`flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                activeTab === 'saved' 
                  ? 'bg-white text-black shadow-lg' 
                  : 'text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Bookmark className="w-4 h-4" /> Saved ({savedPosts.length})
            </button>

            <button
              onClick={() => setActiveTab('liked')}
              className={`flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                activeTab === 'liked' 
                  ? 'bg-white text-black shadow-lg' 
                  : 'text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Heart className="w-4 h-4" /> Liked ({likedPosts.length})
            </button>
          </>
        )}
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {displayedPosts.map(post => (
          <div
            key={post.id}
            onClick={() => onOpenPostDetail(post)}
            className="group relative aspect-square bg-slate-900 rounded-2xl overflow-hidden cursor-pointer shadow-xl border border-white/5"
          >
            <img
              src={post.imageUrl}
              alt={post.caption}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white font-bold text-sm">
              <span className="flex items-center gap-1">
                <Heart className="w-4 h-4 fill-white" /> {post.likesCount}
              </span>
              <span className="flex items-center gap-1">
                <Bookmark className="w-4 h-4 fill-white" /> {post.comments.length}
              </span>
            </div>
          </div>
        ))}
      </div>

      {displayedPosts.length === 0 && (
        <div className="text-center py-16 text-white/40 bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl">
          <Grid className="w-10 h-10 mx-auto mb-2 opacity-40" />
          <p className="font-medium text-sm">No posts to display in this collection.</p>
        </div>
      )}

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-2xl flex items-center justify-center p-4">
          <div className="bg-slate-950/90 border border-white/10 rounded-3xl w-full max-w-md p-6 shadow-2xl backdrop-blur-2xl text-white">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <h3 className="font-bold text-lg text-white">Edit Profile</h3>
              <button onClick={() => setShowEditModal(false)}>
                <X className="w-5 h-5 text-white/40 hover:text-white transition-colors" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4 mt-4">
              <div className="flex flex-col items-center gap-2">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-white/20 p-0.5 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600">
                  <img src={profilePic} className="w-full h-full object-cover rounded-full" />
                  <label className="absolute inset-0 bg-black/60 flex items-center justify-center cursor-pointer opacity-80 hover:opacity-100 transition-opacity">
                    <Camera className="w-5 h-5 text-white" />
                    <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
                  </label>
                </div>
                <span className="text-xs text-blue-400 font-bold">Change Profile Photo</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-white/30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Bio</label>
                <textarea
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  rows={3}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-white/30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Website Link</label>
                <input
                  type="url"
                  value={website}
                  onChange={e => setWebsite(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-white/30"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-white text-black font-bold rounded-xl text-sm shadow-xl hover:bg-white/90 transition-all"
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Followers / Following Modal */}
      {(showFollowersModal || showFollowingModal) && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-2xl flex items-center justify-center p-4">
          <div className="bg-slate-950/90 border border-white/10 rounded-3xl w-full max-w-sm p-5 shadow-2xl backdrop-blur-2xl text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-bold text-base text-white">
                {showFollowersModal ? 'Followers' : 'Following'}
              </h3>
              <button onClick={() => { setShowFollowersModal(false); setShowFollowingModal(false); }}>
                <X className="w-5 h-5 text-white/40 hover:text-white transition-colors" />
              </button>
            </div>

            <div className="divide-y divide-white/10 max-h-80 overflow-y-auto mt-2">
              {allUsers.filter(u => u.id !== profileUser.id).map(user => (
                <div key={user.id} className="py-3 flex items-center justify-between">
                  <div 
                    onClick={() => {
                      setShowFollowersModal(false);
                      setShowFollowingModal(false);
                      onOpenProfile(user.username);
                    }}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <img src={user.profilePic} className="w-9 h-9 rounded-full object-cover ring-1 ring-white/20" />
                    <div>
                      <div className="font-bold text-xs text-white group-hover:underline">@{user.username}</div>
                      <div className="text-[11px] text-white/40">{user.fullName}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

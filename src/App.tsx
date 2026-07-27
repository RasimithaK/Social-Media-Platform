import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Stories } from './components/Stories';
import { PostCard } from './components/PostCard';
import { CreatePostModal } from './components/CreatePostModal';
import { PostDetailModal } from './components/PostDetailModal';
import { UserProfile } from './components/UserProfile';
import { SuggestedUsers } from './components/SuggestedUsers';
import { NotificationsDrawer } from './components/NotificationsDrawer';
import { SearchModal } from './components/SearchModal';
import { AdminPanel } from './components/AdminPanel';
import { AuthModal } from './components/AuthModal';
import { DjangoCodeViewer } from './components/DjangoCodeViewer';
import { 
  INITIAL_USERS, 
  INITIAL_POSTS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_STORIES, 
  CURRENT_USER 
} from './mockData';
import { User, Post, Notification, Story } from './types';
import { Instagram, Compass, PlusSquare, Heart, ShieldCheck } from 'lucide-react';

export default function App() {
  // Theme State
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('socialgram-theme') as 'light' | 'dark') || 'light';
  });

  // Current User Session
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('socialgram-user');
    return saved ? JSON.parse(saved) : CURRENT_USER;
  });

  // Data Collections with Persistence
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('socialgram-users-data');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('socialgram-posts-data');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('socialgram-notifications-data');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [stories, setStories] = useState<Story[]>(INITIAL_STORIES);

  // View Navigation
  const [view, setView] = useState<'feed' | 'profile'>('feed');
  const [selectedUsername, setSelectedUsername] = useState<string>(CURRENT_USER.username);

  // Modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showNotificationsDrawer, setShowNotificationsDrawer] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showCodeViewer, setShowCodeViewer] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [selectedPostForDetail, setSelectedPostForDetail] = useState<Post | null>(null);

  // Save changes to LocalStorage
  useEffect(() => {
    localStorage.setItem('socialgram-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('socialgram-user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('socialgram-user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('socialgram-posts-data', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('socialgram-users-data', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('socialgram-notifications-data', JSON.stringify(notifications));
  }, [notifications]);

  // Handlers
  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleLikeToggle = (postId: string) => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }

    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const isLiked = !post.isLiked;
        const newLikesCount = isLiked ? post.likesCount + 1 : post.likesCount - 1;

        // Add Notification
        if (isLiked && post.author.id !== currentUser.id) {
          const newNotif: Notification = {
            id: `n_${Date.now()}`,
            sender: { username: currentUser.username, profilePic: currentUser.profilePic },
            type: 'like',
            postImageUrl: post.imageUrl,
            isRead: false,
            createdAt: 'Just now',
          };
          setNotifications(n => [newNotif, ...n]);
        }

        return { ...post, isLiked, likesCount: newLikesCount };
      }
      return post;
    }));
  };

  const handleSaveToggle = (postId: string) => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return { ...post, isSaved: !post.isSaved };
      }
      return post;
    }));
  };

  const handleAddComment = (postId: string, text: string) => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }

    const newComment = {
      id: `c_${Date.now()}`,
      postId,
      author: {
        username: currentUser.username,
        profilePic: currentUser.profilePic,
      },
      text,
      createdAt: 'Just now',
    };

    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        // Notification
        if (post.author.id !== currentUser.id) {
          const newNotif: Notification = {
            id: `n_${Date.now()}`,
            sender: { username: currentUser.username, profilePic: currentUser.profilePic },
            type: 'comment',
            postImageUrl: post.imageUrl,
            commentText: text,
            isRead: false,
            createdAt: 'Just now',
          };
          setNotifications(n => [newNotif, ...n]);
        }
        return {
          ...post,
          comments: [...post.comments, newComment],
          commentsCount: post.commentsCount + 1,
        };
      }
      return post;
    }));
  };

  const handleDeleteComment = (postId: string, commentId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: post.comments.filter(c => c.id !== commentId),
          commentsCount: Math.max(0, post.commentsCount - 1),
        };
      }
      return post;
    }));
  };

  const handleCreatePost = (imageUrl: string, caption: string, location: string) => {
    if (!currentUser) return;
    const newPost: Post = {
      id: `p_${Date.now()}`,
      author: currentUser,
      imageUrl,
      caption,
      location,
      likesCount: 0,
      commentsCount: 0,
      isLiked: false,
      isSaved: false,
      createdAt: new Date().toISOString(),
      comments: [],
    };
    setPosts(prev => [newPost, ...prev]);
  };

  const handleDeletePost = (postId: string) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
  };

  const handleEditCaption = (postId: string, newCaption: string) => {
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, caption: newCaption } : p));
  };

  const handleToggleFollow = (userId: string) => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }

    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const isFollowing = !u.isFollowing;
        const followersCount = isFollowing ? u.followersCount + 1 : Math.max(0, u.followersCount - 1);

        if (isFollowing) {
          const newNotif: Notification = {
            id: `n_${Date.now()}`,
            sender: { username: currentUser.username, profilePic: currentUser.profilePic },
            type: 'follow',
            isRead: false,
            createdAt: 'Just now',
          };
          setNotifications(n => [newNotif, ...n]);
        }

        return { ...u, isFollowing, followersCount };
      }
      return u;
    }));
  };

  const handleUpdateProfile = (updated: Partial<User>) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updated };
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.id === currentUser.id ? updatedUser : u));
  };

  const handleOpenProfile = (username: string) => {
    setSelectedUsername(username);
    setView('profile');
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    setPosts(prev => prev.filter(p => p.author.id !== userId));
  };

  const handleToggleVerifyUser = (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, isVerified: !u.isVerified } : u));
  };

  const activeProfileUser = users.find(u => u.username === selectedUsername) || currentUser || INITIAL_USERS[0];

  return (
    <div className={`min-h-screen transition-colors duration-500 font-sans ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-slate-950 text-white'}`}>
      
      {/* Background Atmosphere Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 blur-[130px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[55%] h-[55%] bg-purple-600/20 blur-[140px] rounded-full"></div>
        <div className="absolute top-[40%] left-[30%] w-[35%] h-[35%] bg-pink-600/15 blur-[120px] rounded-full"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Navigation Header */}
        <Header
          currentUser={currentUser}
          theme={theme}
          toggleTheme={toggleTheme}
          onOpenCreatePost={() => setShowCreateModal(true)}
          onOpenNotifications={() => setShowNotificationsDrawer(true)}
          onOpenSearch={() => setShowSearchModal(true)}
          onOpenCodeViewer={() => setShowCodeViewer(true)}
          onOpenAdmin={() => setShowAdminPanel(true)}
          onOpenAuth={() => setShowAuthModal(true)}
          onOpenProfile={handleOpenProfile}
          onGoHome={() => setView('feed')}
          onLogout={() => setCurrentUser(null)}
          notifications={notifications}
        />

        {/* Main Content Area */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
          
          {view === 'feed' ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Feed Column */}
              <div className="lg:col-span-2">
                
                {/* Stories Bar */}
                <Stories 
                  stories={stories} 
                  currentUser={currentUser} 
                  onOpenCreatePost={() => setShowCreateModal(true)} 
                />

                {/* Posts Feed */}
                <div className="space-y-6">
                  {posts.map(post => (
                    <PostCard
                      key={post.id}
                      post={post}
                      currentUser={currentUser}
                      onLikeToggle={handleLikeToggle}
                      onSaveToggle={handleSaveToggle}
                      onAddComment={handleAddComment}
                      onDeletePost={handleDeletePost}
                      onEditCaption={handleEditCaption}
                      onOpenProfile={handleOpenProfile}
                      onOpenPostDetail={post => setSelectedPostForDetail(post)}
                    />
                  ))}
                </div>

              </div>

              {/* Right Sidebar Column */}
              <div className="hidden lg:block space-y-6">
                
                {/* Current User Quick Tile */}
                {currentUser && (
                  <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-4 flex items-center justify-between shadow-2xl hover:border-white/20 transition-all">
                    <button 
                      onClick={() => handleOpenProfile(currentUser.username)}
                      className="flex items-center gap-3 text-left"
                    >
                      <div className="w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600">
                        <img
                          src={currentUser.profilePic}
                          alt={currentUser.username}
                          className="w-full h-full rounded-full object-cover border-2 border-black"
                        />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-white hover:underline flex items-center gap-1">
                          @{currentUser.username}
                        </div>
                        <div className="text-xs text-white/40">
                          {currentUser.fullName}
                        </div>
                      </div>
                    </button>
                    <button 
                      onClick={() => handleOpenProfile(currentUser.username)}
                      className="text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      View Profile
                    </button>
                  </div>
                )}

                {/* Suggested Users */}
                <SuggestedUsers
                  users={users}
                  currentUser={currentUser}
                  onToggleFollow={handleToggleFollow}
                  onOpenProfile={handleOpenProfile}
                />

              </div>

            </div>
          ) : (
            /* User Profile View */
            <UserProfile
              profileUser={activeProfileUser}
              currentUser={currentUser}
              posts={posts}
              onToggleFollow={handleToggleFollow}
              onUpdateProfile={handleUpdateProfile}
              onOpenPostDetail={post => setSelectedPostForDetail(post)}
              allUsers={users}
              onOpenProfile={handleOpenProfile}
            />
          )}

        </main>

        {/* MODALS */}
        {showCreateModal && currentUser && (
          <CreatePostModal
            currentUser={currentUser}
            onClose={() => setShowCreateModal(false)}
            onSubmit={handleCreatePost}
          />
        )}

        {showNotificationsDrawer && (
          <NotificationsDrawer
            notifications={notifications}
            onClose={() => setShowNotificationsDrawer(false)}
            onMarkAllRead={handleMarkAllNotificationsRead}
            onOpenProfile={handleOpenProfile}
          />
        )}

        {showSearchModal && (
          <SearchModal
            users={users}
            posts={posts}
            onClose={() => setShowSearchModal(false)}
            onOpenProfile={handleOpenProfile}
            onOpenPostDetail={post => setSelectedPostForDetail(post)}
          />
        )}

        {showCodeViewer && (
          <DjangoCodeViewer onClose={() => setShowCodeViewer(false)} />
        )}

        {showAdminPanel && (
          <AdminPanel
            users={users}
            posts={posts}
            onClose={() => setShowAdminPanel(false)}
            onDeletePost={handleDeletePost}
            onDeleteUser={handleDeleteUser}
            onToggleVerifyUser={handleToggleVerifyUser}
          />
        )}

        {showAuthModal && (
          <AuthModal
            onClose={() => setShowAuthModal(false)}
            onLoginSuccess={user => { setCurrentUser(user); }}
            allUsers={users}
          />
        )}

        {selectedPostForDetail && (
          <PostDetailModal
            post={selectedPostForDetail}
            currentUser={currentUser}
            onClose={() => setSelectedPostForDetail(null)}
            onLikeToggle={handleLikeToggle}
            onSaveToggle={handleSaveToggle}
            onAddComment={handleAddComment}
            onDeleteComment={handleDeleteComment}
            onOpenProfile={handleOpenProfile}
          />
        )}

      </div>
    </div>
  );
}

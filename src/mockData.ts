import { User, Post, Notification, Story } from './types';

export const CURRENT_USER: User = {
  id: 'u_current',
  username: 'alex_designer',
  fullName: 'Alex Morgan',
  email: 'alex@example.com',
  profilePic: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  bio: '✨ UI/UX Designer & Photographer | 📍 San Francisco | Creating visual experiences 🎨',
  website: 'https://alexdesign.io',
  followersCount: 1420,
  followingCount: 382,
  isVerified: true,
  isStaff: true,
  createdAt: '2025-01-15T08:00:00Z',
};

export const INITIAL_USERS: User[] = [
  CURRENT_USER,
  {
    id: 'u_1',
    username: 'sarah_tech',
    fullName: 'Sarah Chen',
    email: 'sarah@example.com',
    profilePic: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
    bio: 'Software Engineer @ Silicon Tech 💻 | Python & Django enthusiast | Coffee lover ☕',
    website: 'https://sarahcodes.dev',
    followersCount: 3200,
    followingCount: 410,
    isFollowing: true,
    isVerified: true,
    createdAt: '2025-02-01T10:00:00Z',
  },
  {
    id: 'u_2',
    username: 'david_travels',
    fullName: 'David Miller',
    email: 'david@example.com',
    profilePic: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    bio: 'Exploring the world one mountain at a time 🏔️ | 45 Countries & counting 🗺️',
    website: 'https://davidtravels.com',
    followersCount: 8900,
    followingCount: 230,
    isFollowing: false,
    isVerified: false,
    createdAt: '2025-02-10T12:00:00Z',
  },
  {
    id: 'u_3',
    username: 'elena_art',
    fullName: 'Elena Rostova',
    email: 'elena@example.com',
    profilePic: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80',
    bio: 'Digital Artist & 3D Sculptor 🎨✨ Glassmorphism & Cyberpunk aesthetics',
    website: 'https://elena-art.station',
    followersCount: 5400,
    followingCount: 680,
    isFollowing: true,
    isVerified: true,
    createdAt: '2025-03-01T09:30:00Z',
  },
  {
    id: 'u_4',
    username: 'mark_fitness',
    fullName: 'Mark Vance',
    email: 'mark@example.com',
    profilePic: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    bio: 'Fitness Coach & Nutritionist 🏋️‍♂️ | Daily Workout Tips & Mindset 💥',
    followersCount: 12500,
    followingCount: 150,
    isFollowing: false,
    isVerified: false,
    createdAt: '2025-03-12T14:15:00Z',
  }
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'p_1',
    author: INITIAL_USERS[3], // elena_art
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80',
    caption: 'Exploring modern Glassmorphism UI aesthetics with vibrant violet gradient highlights! ✨ What do you think of translucent card interfaces? #ui #design #glassmorphism #webdesign',
    location: 'Design Studio, Paris',
    likesCount: 342,
    commentsCount: 18,
    isLiked: true,
    isSaved: true,
    createdAt: '2026-07-27T03:30:00Z',
    comments: [
      {
        id: 'c_101',
        postId: 'p_1',
        author: { username: 'alex_designer', profilePic: CURRENT_USER.profilePic },
        text: 'The glass reflection and depth effect look stunning! 🚀',
        createdAt: '2026-07-27T04:00:00Z',
      },
      {
        id: 'c_102',
        postId: 'p_1',
        author: { username: 'sarah_tech', profilePic: INITIAL_USERS[1].profilePic },
        text: 'Built with Django templates + Bootstrap CSS backdrop blur? Incredible craftsmanship!',
        createdAt: '2026-07-27T04:15:00Z',
      }
    ]
  },
  {
    id: 'p_2',
    author: INITIAL_USERS[2], // david_travels
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1000&auto=format&fit=crop&q=80',
    caption: 'Sunset over Yosemite Valley 🌅 Nothing beats a quiet evening breathing fresh alpine air after a 12-mile hike. #yosemite #nature #travel #hiking',
    location: 'Yosemite National Park, CA',
    likesCount: 890,
    commentsCount: 24,
    isLiked: false,
    isSaved: false,
    createdAt: '2026-07-26T18:20:00Z',
    comments: [
      {
        id: 'c_201',
        postId: 'p_2',
        author: { username: 'mark_fitness', profilePic: INITIAL_USERS[4].profilePic },
        text: '12 miles is great cardio! Spectacular lighting in this photo.',
        createdAt: '2026-07-26T19:00:00Z',
      }
    ]
  },
  {
    id: 'p_3',
    author: INITIAL_USERS[1], // sarah_tech
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1000&auto=format&fit=crop&q=80',
    caption: 'Late night coding session developing a full-stack Python Django app with SQLite, custom models, and real-time feeds 🐍⚡ #code #django #python #fullstack',
    location: 'Silicon Valley, CA',
    likesCount: 512,
    commentsCount: 14,
    isLiked: true,
    isSaved: true,
    createdAt: '2026-07-25T22:10:00Z',
    comments: []
  },
  {
    id: 'p_4',
    author: CURRENT_USER,
    imageUrl: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?w=1000&auto=format&fit=crop&q=80',
    caption: 'Minimalist desk setup initialized! Clean workspace, warm coffee, and smooth animations ☕💻 #workspace #minimalism #design',
    location: 'San Francisco, CA',
    likesCount: 128,
    commentsCount: 6,
    isLiked: false,
    isSaved: false,
    createdAt: '2026-07-24T14:00:00Z',
    comments: []
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n_1',
    sender: { username: 'elena_art', profilePic: INITIAL_USERS[3].profilePic },
    type: 'like',
    postImageUrl: INITIAL_POSTS[3].imageUrl,
    isRead: false,
    createdAt: '2026-07-27T04:45:00Z',
  },
  {
    id: 'n_2',
    sender: { username: 'sarah_tech', profilePic: INITIAL_USERS[1].profilePic },
    type: 'comment',
    postImageUrl: INITIAL_POSTS[3].imageUrl,
    commentText: 'Love the warm wooden desk vibe!',
    isRead: false,
    createdAt: '2026-07-27T02:10:00Z',
  },
  {
    id: 'n_3',
    sender: { username: 'david_travels', profilePic: INITIAL_USERS[2].profilePic },
    type: 'follow',
    isRead: true,
    createdAt: '2026-07-26T12:00:00Z',
  }
];

export const INITIAL_STORIES: Story[] = [
  {
    id: 's_1',
    username: 'sarah_tech',
    userPic: INITIAL_USERS[1].profilePic,
    imageUrl: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&auto=format&fit=crop&q=80',
    hasUnseen: true,
  },
  {
    id: 's_2',
    username: 'elena_art',
    userPic: INITIAL_USERS[3].profilePic,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
    hasUnseen: true,
  },
  {
    id: 's_3',
    username: 'david_travels',
    userPic: INITIAL_USERS[2].profilePic,
    imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&auto=format&fit=crop&q=80',
    hasUnseen: false,
  },
  {
    id: 's_4',
    username: 'mark_fitness',
    userPic: INITIAL_USERS[4].profilePic,
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80',
    hasUnseen: true,
  }
];

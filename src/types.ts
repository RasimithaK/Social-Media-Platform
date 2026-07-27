export interface User {
  id: string;
  username: string;
  fullName: string;
  email: string;
  profilePic: string;
  bio: string;
  website?: string;
  followersCount: number;
  followingCount: number;
  isFollowing?: boolean;
  isVerified?: boolean;
  isStaff?: boolean;
  isPrivate?: boolean;
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: {
    username: string;
    profilePic: string;
  };
  text: string;
  createdAt: string;
  likesCount?: number;
  isLiked?: boolean;
}

export interface Post {
  id: string;
  author: User;
  imageUrl: string;
  caption: string;
  location?: string;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  isSaved: boolean;
  createdAt: string;
  comments: Comment[];
}

export interface Notification {
  id: string;
  sender: {
    username: string;
    profilePic: string;
  };
  type: 'like' | 'comment' | 'follow';
  postImageUrl?: string;
  commentText?: string;
  isRead: boolean;
  createdAt: string;
}

export interface Story {
  id: string;
  username: string;
  userPic: string;
  imageUrl: string;
  hasUnseen: boolean;
}

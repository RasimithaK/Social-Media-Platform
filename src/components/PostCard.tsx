import React, { useState } from 'react';
import { 
  Heart, 
  MessageCircle, 
  Send, 
  Bookmark, 
  MoreHorizontal, 
  MapPin, 
  Trash2, 
  Edit3, 
  Check, 
  Smile
} from 'lucide-react';
import { Post, User } from '../types';

interface PostCardProps {
  post: Post;
  currentUser: User | null;
  onLikeToggle: (postId: string) => void;
  onSaveToggle: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onDeletePost: (postId: string) => void;
  onEditCaption: (postId: string, newCaption: string) => void;
  onOpenProfile: (username: string) => void;
  onOpenPostDetail: (post: Post) => void;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  currentUser,
  onLikeToggle,
  onSaveToggle,
  onAddComment,
  onDeletePost,
  onEditCaption,
  onOpenProfile,
  onOpenPostDetail,
}) => {
  const [commentText, setCommentText] = useState('');
  const [showOptions, setShowOptions] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedCaption, setEditedCaption] = useState(post.caption);
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const [showShareNotification, setShowShareNotification] = useState(false);

  const isAuthor = currentUser?.id === post.author.id;

  const handleDoubleTap = () => {
    if (!post.isLiked) {
      onLikeToggle(post.id);
    }
    setShowHeartOverlay(true);
    setTimeout(() => setShowHeartOverlay(false), 800);
  };

  const handleSaveEdit = () => {
    onEditCaption(post.id, editedCaption);
    setIsEditing(false);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(post.id, commentText.trim());
    setCommentText('');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowShareNotification(true);
    setTimeout(() => setShowShareNotification(false), 2000);
  };

  return (
    <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl mb-8 overflow-hidden transition-all duration-300 hover:border-white/20">
      
      {/* Header */}
      <div className="px-5 py-3.5 flex items-center justify-between border-b border-white/10 bg-black/20">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onOpenProfile(post.author.username)}
            className="w-9 h-9 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 focus:outline-none hover:scale-105 transition-transform"
          >
            <img
              src={post.author.profilePic}
              alt={post.author.username}
              className="w-full h-full rounded-full object-cover border border-black"
            />
          </button>
          <div className="text-left">
            <button 
              onClick={() => onOpenProfile(post.author.username)}
              className="font-bold text-sm text-white hover:underline flex items-center gap-1.5"
            >
              @{post.author.username}
              {post.author.isVerified && (
                <span className="text-[10px] bg-blue-500 text-white rounded-full w-3.5 h-3.5 flex items-center justify-center font-bold">✓</span>
              )}
            </button>
            {post.location && (
              <span className="flex items-center gap-1 text-[11px] text-white/40">
                <MapPin className="w-3 h-3 text-white/30" />
                {post.location}
              </span>
            )}
          </div>
        </div>

        {/* Author Options Dropdown */}
        {isAuthor && (
          <div className="relative">
            <button
              onClick={() => setShowOptions(!showOptions)}
              className="p-1.5 text-white/40 hover:text-white rounded-full hover:bg-white/10 transition-colors"
            >
              <MoreHorizontal className="w-5 h-5" />
            </button>

            {showOptions && (
              <div className="absolute right-0 mt-1 w-36 bg-slate-900/90 backdrop-blur-2xl rounded-2xl shadow-2xl border border-white/10 py-1.5 z-20 animate-fade-in">
                <button
                  onClick={() => { setIsEditing(true); setShowOptions(false); }}
                  className="w-full px-3 py-1.5 text-xs font-medium text-white/80 hover:bg-white/10 flex items-center gap-2"
                >
                  <Edit3 className="w-3.5 h-3.5 text-blue-400" /> Edit Caption
                </button>
                <button
                  onClick={() => { onDeletePost(post.id); setShowOptions(false); }}
                  className="w-full px-3 py-1.5 text-xs font-medium text-rose-400 hover:bg-rose-500/20 flex items-center gap-2"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete Post
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Post Image Container */}
      <div 
        onDoubleClick={handleDoubleTap}
        className="relative aspect-square sm:aspect-[4/3] bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 overflow-hidden cursor-pointer select-none group"
      >
        <img
          src={post.imageUrl}
          alt={post.caption}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Animated Double-Tap Heart Overlay */}
        {showHeartOverlay && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none animate-ping">
            <Heart className="w-24 h-24 text-rose-500 fill-rose-500 drop-shadow-[0_0_25px_rgba(244,63,94,0.8)]" />
          </div>
        )}

        {/* Share Toast */}
        {showShareNotification && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/80 backdrop-blur-xl text-white text-xs font-medium rounded-full border border-white/10 shadow-2xl flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" /> Link copied to clipboard!
          </div>
        )}
      </div>

      {/* Action Controls Bar */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-5">
            
            {/* Like Button */}
            <button
              onClick={() => onLikeToggle(post.id)}
              className="group focus:outline-none hover:scale-110 transition-transform"
            >
              <Heart 
                className={`w-6 h-6 transition-colors ${
                  post.isLiked 
                    ? 'text-rose-500 fill-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.6)]' 
                    : 'text-white/80 hover:text-white'
                }`} 
              />
            </button>

            {/* Comment Button */}
            <button
              onClick={() => onOpenPostDetail(post)}
              className="text-white/80 hover:text-white hover:scale-110 transition-all"
            >
              <MessageCircle className="w-6 h-6" />
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="text-white/80 hover:text-white hover:scale-110 transition-all"
              title="Share post"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>

          {/* Save / Bookmark Button */}
          <button
            onClick={() => onSaveToggle(post.id)}
            className="text-white/80 hover:text-amber-400 hover:scale-110 transition-all"
          >
            <Bookmark 
              className={`w-6 h-6 ${
                post.isSaved 
                  ? 'text-amber-400 fill-amber-400' 
                  : 'text-white/80'
              }`} 
            />
          </button>
        </div>

        {/* Likes Counter */}
        <div className="font-bold text-sm text-white mb-2">
          {post.likesCount.toLocaleString()} likes
        </div>

        {/* Caption or Edit Caption Input */}
        {isEditing ? (
          <div className="flex gap-2 my-2">
            <input
              type="text"
              value={editedCaption}
              onChange={e => setEditedCaption(e.target.value)}
              className="flex-1 px-3 py-1.5 rounded-xl bg-white/10 text-white text-sm border border-white/20 focus:outline-none"
            />
            <button
              onClick={handleSaveEdit}
              className="px-4 py-1.5 bg-white text-black font-bold rounded-xl text-xs"
            >
              Save
            </button>
          </div>
        ) : (
          <p className="text-sm text-white/90 mb-2 leading-relaxed">
            <button 
              onClick={() => onOpenProfile(post.author.username)}
              className="font-bold mr-2 hover:underline text-white"
            >
              @{post.author.username}
            </button>
            {post.caption}
          </p>
        )}

        {/* Comments Preview Link */}
        {post.comments.length > 0 && (
          <button
            onClick={() => onOpenPostDetail(post)}
            className="text-xs text-white/40 hover:text-white/70 font-medium mb-2 block transition-colors"
          >
            View all {post.comments.length} comments
          </button>
        )}

        {/* Latest 2 Comments Preview */}
        <div className="space-y-1 mb-3">
          {post.comments.slice(0, 2).map(comment => (
            <div key={comment.id} className="text-xs text-white/80 flex items-center justify-between">
              <div>
                <span className="font-bold mr-1.5 text-white">@{comment.author.username}</span>
                <span className="text-white/70">{comment.text}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Timestamp Eyebrow */}
        <p className="text-[10px] uppercase tracking-widest text-white/30 mb-3">
          RECENTLY POSTED
        </p>

        {/* Post Add Comment Bar */}
        {currentUser && (
          <form onSubmit={handleCommentSubmit} className="flex items-center gap-2 pt-3 border-t border-white/10">
            <Smile className="w-5 h-5 text-white/40" />
            <input
              type="text"
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!commentText.trim()}
              className="text-xs font-bold text-blue-400 disabled:opacity-30 hover:text-blue-300 transition-colors"
            >
              Post
            </button>
          </form>
        )}

      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { X, Heart, Send, Bookmark, Smile, Trash2 } from 'lucide-react';
import { Post, User } from '../types';

interface PostDetailModalProps {
  post: Post;
  currentUser: User | null;
  onClose: () => void;
  onLikeToggle: (postId: string) => void;
  onSaveToggle: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onDeleteComment: (postId: string, commentId: string) => void;
  onOpenProfile: (username: string) => void;
}

export const PostDetailModal: React.FC<PostDetailModalProps> = ({
  post,
  currentUser,
  onClose,
  onLikeToggle,
  onSaveToggle,
  onAddComment,
  onDeleteComment,
  onOpenProfile,
}) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddComment(post.id, text.trim());
    setText('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 border border-white/20 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-3 right-3 z-20 p-2 bg-black/50 text-white rounded-full hover:bg-black/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Media Left Column */}
        <div className="md:w-3/5 bg-slate-950 flex items-center justify-center overflow-hidden min-h-[300px] md:min-h-[500px]">
          <img
            src={post.imageUrl}
            alt={post.caption}
            className="w-full h-full object-contain max-h-[80vh]"
          />
        </div>

        {/* Right Comments & Info Column */}
        <div className="md:w-2/5 flex flex-col justify-between bg-white/90 dark:bg-slate-900/90 p-4 sm:p-5">
          
          {/* Post Header */}
          <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
            <img
              src={post.author.profilePic}
              alt={post.author.username}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-500"
            />
            <div>
              <button
                onClick={() => { onClose(); onOpenProfile(post.author.username); }}
                className="font-bold text-sm text-slate-900 dark:text-slate-100 hover:underline"
              >
                @{post.author.username}
              </button>
              {post.location && (
                <span className="block text-xs text-slate-400">{post.location}</span>
              )}
            </div>
          </div>

          {/* Comments List */}
          <div className="flex-1 overflow-y-auto py-3 my-2 space-y-3 pr-1 max-h-[320px]">
            {/* Caption as first comment */}
            <div className="flex gap-2.5 text-xs text-slate-800 dark:text-slate-200 pb-2 border-b border-slate-100 dark:border-slate-800/40">
              <span className="font-bold">@{post.author.username}</span>
              <p className="flex-1">{post.caption}</p>
            </div>

            {/* List */}
            {post.comments.map(c => (
              <div key={c.id} className="flex items-start justify-between gap-2 text-xs text-slate-700 dark:text-slate-300">
                <div className="flex gap-2">
                  <span className="font-bold text-slate-900 dark:text-slate-100">@{c.author.username}</span>
                  <span>{c.text}</span>
                </div>
                {(currentUser?.username === c.author.username || currentUser?.id === post.author.id) && (
                  <button
                    onClick={() => onDeleteComment(post.id, c.id)}
                    className="text-slate-400 hover:text-rose-500"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Actions & Input */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex gap-3">
                <button onClick={() => onLikeToggle(post.id)}>
                  <Heart className={`w-6 h-6 ${post.isLiked ? 'text-rose-500 fill-rose-500' : 'text-slate-600 dark:text-slate-300'}`} />
                </button>
                <button onClick={() => onSaveToggle(post.id)}>
                  <Bookmark className={`w-6 h-6 ${post.isSaved ? 'text-amber-500 fill-amber-500' : 'text-slate-600 dark:text-slate-300'}`} />
                </button>
              </div>
              <span className="font-bold text-xs text-slate-700 dark:text-slate-300">{post.likesCount} likes</span>
            </div>

            {currentUser && (
              <form onSubmit={handleSubmit} className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={text}
                  onChange={e => setText(e.target.value)}
                  placeholder="Add a comment..."
                  className="flex-1 px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!text.trim()}
                  className="px-3 py-1.5 bg-purple-600 text-white font-semibold text-xs rounded-xl disabled:opacity-40"
                >
                  Post
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

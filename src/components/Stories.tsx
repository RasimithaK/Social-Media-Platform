import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Story, User } from '../types';

interface StoriesProps {
  stories: Story[];
  currentUser: User | null;
  onOpenCreatePost: () => void;
}

export const Stories: React.FC<StoriesProps> = ({ stories, currentUser, onOpenCreatePost }) => {
  const [activeStory, setActiveStory] = useState<Story | null>(null);

  return (
    <>
      <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-4 shadow-2xl mb-6 overflow-x-auto no-scrollbar hover:border-white/20 transition-all">
        <div className="flex items-center gap-5 min-w-max">
          
          {/* User Add Story */}
          {currentUser && (
            <div 
              onClick={onOpenCreatePost}
              className="flex flex-col items-center gap-1.5 cursor-pointer group"
            >
              <div className="relative w-16 h-16 rounded-full p-0.5 bg-white/10 group-hover:bg-white/20 transition-colors">
                <img
                  src={currentUser.profilePic}
                  alt={currentUser.username}
                  className="w-full h-full rounded-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute bottom-0 right-0 p-1 bg-white text-black rounded-full shadow-md group-hover:scale-110 transition-transform">
                  <Plus className="w-3 h-3 stroke-[3]" />
                </div>
              </div>
              <span className="text-[10px] text-white/60 font-semibold truncate max-w-[64px]">
                Your Story
              </span>
            </div>
          )}

          {/* Stories List */}
          {stories.map(story => (
            <div
              key={story.id}
              onClick={() => setActiveStory(story)}
              className="flex flex-col items-center gap-1.5 cursor-pointer group"
            >
              <div className={`w-16 h-16 rounded-full p-0.5 transition-transform group-hover:scale-105 ${
                story.hasUnseen 
                  ? 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 shadow-lg' 
                  : 'bg-white/20'
              }`}>
                <img
                  src={story.userPic}
                  alt={story.username}
                  className="w-full h-full rounded-full object-cover border-2 border-black"
                />
              </div>
              <span className="text-[10px] text-white/70 font-semibold truncate max-w-[68px]">
                {story.username}
              </span>
            </div>
          ))}

        </div>
      </div>

      {/* Story View Modal */}
      {activeStory && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <button 
            onClick={() => setActiveStory(null)}
            className="absolute top-4 right-4 p-2 bg-white/10 text-white rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="relative w-full max-w-sm aspect-[9/16] bg-slate-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between p-4">
            <div className="flex items-center gap-2.5 z-10 bg-gradient-to-b from-black/80 to-transparent p-2 -mx-4 -mt-4">
              <img src={activeStory.userPic} className="w-9 h-9 rounded-full object-cover ring-2 ring-purple-500" />
              <span className="text-white font-semibold text-sm">@{activeStory.username}</span>
            </div>
            
            <img src={activeStory.imageUrl} className="absolute inset-0 w-full h-full object-cover" />

            <div className="z-10 bg-gradient-to-t from-black/80 to-transparent p-2 -mx-4 -mb-4 text-center">
              <span className="text-xs text-slate-300 font-medium">Tap anywhere to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

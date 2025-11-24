import React from 'react';
import { Post } from '../types';
import { Clock, User } from 'lucide-react';

interface HeroProps {
  posts: Post[];
  onPostClick: (post: Post) => void;
}

const HeroStory: React.FC<{ post: Post; large?: boolean; onClick: (post: Post) => void }> = ({ post, large = false, onClick }) => {
  if (!post) return null;

  return (
    <div className={`relative group overflow-hidden rounded-xl shadow-lg cursor-pointer ${large ? 'h-96 lg:h-full' : 'h-64 lg:h-full'}`} onClick={() => onClick(post)}>
      {/* Background Image */}
      <img 
        src={post.feature_image} 
        alt={post.title} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 flex flex-col justify-end text-white">
        <div className="transform translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
          {post.primary_tag && (
            <span className="inline-block px-3 py-1 mb-3 text-xs font-bold tracking-wider uppercase bg-primary rounded-full">
              {post.primary_tag.name}
            </span>
          )}
          <h2 className={`${large ? 'text-3xl lg:text-4xl' : 'text-xl lg:text-2xl'} font-bold font-serif leading-tight mb-2 hover:text-primary transition-colors`}>
            {post.title}
          </h2>
          
          <div className="flex items-center text-sm text-gray-300 gap-4 mt-2">
            <div className="flex items-center gap-2">
              <User size={14} />
              <span>{post.author.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={14} />
              <span>{post.reading_time} min read</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Hero: React.FC<HeroProps> = ({ posts, onPostClick }) => {
  const mainPost = posts[0];
  const sidePosts = posts.slice(1, 3);

  return (
    <div className="h-auto lg:h-[600px] home-banner mx-auto mb-16 p-2 lg:p-4 grid gap-4 lg:grid-cols-5">
        {/* Main Hero Item - Spans 3 columns */}
        <div className="lg:col-span-3 h-full">
            <HeroStory post={mainPost} large onClick={onPostClick} />
        </div>
        
        {/* Side Items - Stacked in 2 columns */}
        <div className="lg:col-span-2 flex flex-col gap-4 h-full">
            {sidePosts.map(post => (
                <div key={post.id} className="flex-1">
                    <HeroStory post={post} onClick={onPostClick} />
                </div>
            ))}
        </div>
    </div>
  );
};
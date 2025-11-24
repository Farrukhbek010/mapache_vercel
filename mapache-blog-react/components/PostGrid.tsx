import React from 'react';
import { Post } from '../types';
import { Calendar, Tag } from 'lucide-react';

interface PostGridProps {
  posts: Post[];
  title?: string;
  onPostClick: (post: Post) => void;
}

const GridItem: React.FC<{ post: Post; titleClass?: string; onClick: (post: Post) => void }> = ({ post, titleClass = "text-xl", onClick }) => {
    return (
        <article 
          onClick={() => onClick(post)}
          className="flex flex-col h-full bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group cursor-pointer"
        >
            <div className="relative h-48 overflow-hidden">
                <img 
                    src={post.feature_image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {post.primary_tag && (
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-bold px-2 py-1 rounded shadow-sm flex items-center gap-1">
                        <Tag size={12} className="text-primary" />
                        {post.primary_tag.name}
                    </span>
                )}
            </div>
            
            <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center text-xs text-gray-500 mb-3 gap-2">
                    <Calendar size={14} />
                    <time dateTime={post.published_at}>
                        {new Date(post.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </time>
                </div>

                <h3 className={`${titleClass} font-serif font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors line-clamp-2`}>
                   {post.title}
                </h3>
                
                <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-1">
                    {post.excerpt}
                </p>

                <div className="flex items-center gap-2 mt-auto pt-4 border-t border-gray-50">
                    <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full border border-gray-200" />
                    <span className="text-sm font-medium text-gray-700">{post.author.name}</span>
                </div>
            </div>
        </article>
    );
};

export const PostGrid: React.FC<PostGridProps> = ({ posts, onPostClick }) => {
  return (
    <div className="container mx-auto mb-16 px-4">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold border-l-4 border-primary pl-4">Latest Stories</h2>
            <button className="text-primary hover:text-primary/80 text-sm font-semibold">View All &rarr;</button>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {posts.map(post => (
                <GridItem key={post.id} post={post} onClick={onPostClick} />
            ))}
        </div>
    </div>
  );
};
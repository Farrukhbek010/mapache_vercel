import React from 'react';
import { Post } from '../types';
import { ArrowRight } from 'lucide-react';

interface PostListProps {
  posts: Post[];
  onPostClick: (post: Post) => void;
}

const ListItem: React.FC<{ post: Post; onClick: (post: Post) => void }> = ({ post, onClick }) => (
    <article className="flex flex-col sm:flex-row gap-6 mb-8 pb-8 border-b border-gray-100 last:border-0 group">
        <div 
          onClick={() => onClick(post)}
          className="w-full sm:w-1/3 aspect-video sm:aspect-[4/3] rounded-lg overflow-hidden flex-shrink-0 cursor-pointer"
        >
            <img 
                src={post.feature_image} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
        </div>
        <div className="flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
                 {post.primary_tag && (
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">{post.primary_tag.name}</span>
                 )}
                 <span className="text-gray-300 text-xs">•</span>
                 <span className="text-xs text-gray-500">{new Date(post.published_at).toLocaleDateString()}</span>
            </div>
            <h3 
              onClick={() => onClick(post)}
              className="text-xl md:text-2xl font-serif font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors cursor-pointer"
            >
                {post.title}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                {post.excerpt}
            </p>
            <div className="flex items-center justify-between mt-auto">
                 <div className="flex items-center gap-2">
                    <img src={post.author.avatar} alt={post.author.name} className="w-6 h-6 rounded-full" />
                    <span className="text-xs font-medium text-gray-600">{post.author.name}</span>
                 </div>
                 <button 
                   onClick={() => onClick(post)}
                   className="flex items-center text-sm font-semibold text-gray-900 hover:text-primary transition-colors gap-1 group/link"
                 >
                    Read more <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                 </button>
            </div>
        </div>
    </article>
);

export const PostList: React.FC<PostListProps> = ({ posts, onPostClick }) => {
  return (
    <div className="flex-1">
        <h2 className="text-xl font-bold border-l-4 border-primary pl-4 mb-8">Recent Articles</h2>
        <div className="flex flex-col">
            {posts.map(post => (
                <ListItem key={post.id} post={post} onClick={onPostClick} />
            ))}
        </div>
        
        {/* Pagination Mock */}
        <div className="flex justify-center gap-2 mt-8">
            <button className="px-4 py-2 border border-gray-200 rounded-md text-gray-500 hover:bg-gray-50 disabled:opacity-50" disabled>Previous</button>
            <button className="px-4 py-2 bg-primary text-white rounded-md shadow-md">1</button>
            <button className="px-4 py-2 border border-gray-200 rounded-md text-gray-700 hover:bg-gray-50">2</button>
            <button className="px-4 py-2 border border-gray-200 rounded-md text-gray-700 hover:bg-gray-50">3</button>
            <span className="px-4 py-2 text-gray-400">...</span>
            <button className="px-4 py-2 border border-gray-200 rounded-md text-gray-700 hover:bg-gray-50">Next</button>
        </div>
    </div>
  );
};
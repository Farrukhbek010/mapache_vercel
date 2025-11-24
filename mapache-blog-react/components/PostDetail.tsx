import React from 'react';
import { Post } from '../types';
import { ArrowLeft, Clock, Calendar, Tag, User } from 'lucide-react';

interface PostDetailProps {
  post: Post;
  onBack: () => void;
}

export const PostDetail: React.FC<PostDetailProps> = ({ post, onBack }) => {
  return (
    <article className="bg-white min-h-screen animate-fadeIn">
      {/* Hero Header */}
      <div className="relative h-[50vh] min-h-[400px]">
        <img 
          src={post.feature_image} 
          alt={post.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
          <div className="container mx-auto px-4 h-full flex flex-col justify-end pb-12">
            <button 
              onClick={onBack}
              className="absolute top-8 left-4 lg:left-8 flex items-center gap-2 text-white/90 hover:text-white bg-black/20 hover:bg-black/40 px-4 py-2 rounded-full backdrop-blur-sm transition-all"
            >
              <ArrowLeft size={18} />
              <span className="font-medium">Back to Home</span>
            </button>

            <div className="max-w-4xl animate-slideUp">
              {post.primary_tag && (
                <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wider uppercase bg-primary text-white rounded-full">
                  {post.primary_tag.name}
                </span>
              )}
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 text-gray-200">
                <div className="flex items-center gap-2">
                  <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full border-2 border-white/20" />
                  <span className="font-medium text-white">{post.author.name}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar size={16} />
                  <span>{new Date(post.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock size={16} />
                  <span>{post.reading_time} min read</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 lg:col-start-3">
             <div 
                className="prose prose-lg md:prose-xl max-w-none prose-headings:font-serif prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-xl"
                dangerouslySetInnerHTML={{ __html: post.content }}
             />
             
             {/* Tags Footer */}
             <div className="mt-12 pt-8 border-t border-gray-100">
               <div className="flex items-center gap-2 text-gray-600 mb-4">
                 <Tag size={18} />
                 <span className="font-bold text-sm uppercase tracking-wide">Filed Under:</span>
               </div>
               <div className="flex flex-wrap gap-2">
                 {post.tags.map(tag => (
                   <span key={tag.slug} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 cursor-pointer">
                     #{tag.name}
                   </span>
                 ))}
               </div>
             </div>
          </div>
        </div>
      </div>
    </article>
  );
};
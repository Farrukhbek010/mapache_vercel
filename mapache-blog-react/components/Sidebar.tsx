import React from 'react';
import { Post } from '../types';
import { AIWidget } from './AIWidget';
import { Mail, Github, Twitter, Facebook } from 'lucide-react';

interface SidebarProps {
  recentPosts: Post[];
  allPosts: Post[]; // For the AI context
}

export const Sidebar: React.FC<SidebarProps> = ({ recentPosts, allPosts }) => {
  return (
    <aside className="w-full lg:w-1/3 lg:pl-12 flex flex-col gap-8">
        
        {/* Gemini AI Widget */}
        <AIWidget posts={allPosts} />

        {/* About Widget */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-serif font-bold mb-4 text-gray-800">About Mapache</h3>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                We are a digital magazine focusing on modern technology, lifestyle, and creative design. Join our community of thinkers and makers.
            </p>
            <div className="flex gap-4">
                <a href="#" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors"><Twitter size={18} /></a>
                <a href="#" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors"><Facebook size={18} /></a>
                <a href="#" className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors"><Github size={18} /></a>
            </div>
        </div>

        {/* Newsletter */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg text-white">
            <div className="flex items-center gap-3 mb-4">
                <Mail className="text-accent" />
                <h3 className="text-xl font-serif font-bold">Newsletter</h3>
            </div>
            <p className="text-gray-400 text-sm mb-4">Get the latest stories delivered directly to your inbox. No spam, we promise.</p>
            <form className="flex flex-col gap-2">
                <input 
                    type="email" 
                    placeholder="Your email address" 
                    className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-accent"
                />
                <button className="w-full py-2 bg-accent text-gray-900 font-bold rounded hover:bg-accent/90 transition-colors">
                    Subscribe
                </button>
            </form>
        </div>

        {/* Tags / Categories Cloud */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <h3 className="text-xl font-serif font-bold mb-4 text-gray-800">Trending Topics</h3>
             <div className="flex flex-wrap gap-2">
                 {['Technology', 'Design', 'Travel', 'Culture', 'Health', 'Photography'].map(tag => (
                     <a key={tag} href={`#${tag.toLowerCase()}`} className="px-3 py-1 bg-gray-50 border border-gray-200 text-xs font-semibold text-gray-600 rounded-full hover:bg-primary hover:text-white hover:border-primary transition-all">
                         {tag}
                     </a>
                 ))}
             </div>
        </div>
    </aside>
  );
};

import React, { useState, useEffect } from 'react';
import { getPosts } from './services/mockData';
import { Hero } from './components/Hero';
import { PostGrid } from './components/PostGrid';
import { PostList } from './components/PostList';
import { Sidebar } from './components/Sidebar';
import { PostDetail } from './components/PostDetail';
import { WritePostModal } from './components/WritePostModal';
import { Post } from './types';
import { Search, Menu, Bell, PenSquare } from 'lucide-react';

const Header = ({ onWriteClick, onHomeClick }: { onWriteClick: () => void, onHomeClick: () => void }) => (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-4">
                <button className="lg:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-md">
                    <Menu size={24} />
                </button>
                <button onClick={onHomeClick} className="text-2xl font-serif font-black tracking-tighter text-gray-900">
                    MAPACHE<span className="text-primary">.</span>
                </button>
            </div>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-600">
                <button onClick={onHomeClick} className="text-gray-900 hover:text-primary transition-colors">Home</button>
                <a href="#" className="hover:text-primary transition-colors">Technology</a>
                <a href="#" className="hover:text-primary transition-colors">Lifestyle</a>
                <a href="#" className="hover:text-primary transition-colors">Travel</a>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
                <button 
                    onClick={onWriteClick}
                    className="flex items-center gap-2 px-3 py-1.5 mr-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors text-sm font-semibold"
                >
                    <PenSquare size={16} />
                    <span className="hidden sm:inline">Write</span>
                </button>

                <button className="p-2 text-gray-500 hover:bg-gray-100 hover:text-primary rounded-full transition-colors">
                    <Search size={20} />
                </button>
                <button className="p-2 text-gray-500 hover:bg-gray-100 hover:text-primary rounded-full transition-colors relative">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>
                <a href="#" className="hidden sm:block ml-2 px-4 py-2 bg-gray-900 text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-gray-800 transition-colors">
                    Subscribe
                </a>
            </div>
        </div>
    </header>
);

const Footer = () => (
    <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
                <a href="#" className="text-2xl font-serif font-black text-white mb-4 block">
                    MAPACHE.
                </a>
                <p className="max-w-md text-sm leading-relaxed mb-6">
                    A modern publication for the digital age. We explore the intersection of technology, design, and human culture with a focus on depth and quality.
                </p>
                <div className="text-xs">
                    &copy; {new Date().getFullYear()} Mapache Blog. All rights reserved.
                </div>
            </div>
            <div>
                <h4 className="text-white font-bold mb-4">Discover</h4>
                <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-white transition-colors">Latest Posts</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Featured Stories</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Authors</a></li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-bold mb-4">Company</h4>
                <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                </ul>
            </div>
        </div>
    </footer>
);

export default function App() {
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [currentView, setCurrentView] = useState<'home' | 'post'>('home');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);

  // Load posts on mount
  useEffect(() => {
    setAllPosts(getPosts());
  }, []);

  const handlePostClick = (post: Post) => {
    setSelectedPost(post);
    setCurrentView('post');
    window.scrollTo(0, 0);
  };

  const handleHomeClick = () => {
    setCurrentView('home');
    setSelectedPost(null);
    window.scrollTo(0, 0);
  };

  const handlePostCreated = (newPosts: Post[]) => {
    setAllPosts(newPosts);
    // Optionally stay on home or navigate to the new post
  };

  // Slicing logic for homepage layout
  const heroPosts = allPosts.slice(0, 3);
  const gridPosts = allPosts.slice(3, 11);
  const listPosts = allPosts.slice(11, 16);

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-gray-800">
      <Header 
        onWriteClick={() => setIsWriteModalOpen(true)} 
        onHomeClick={handleHomeClick}
      />
      
      <main className="flex-grow">
          {currentView === 'home' ? (
            <>
              {/* Top Section - Hero */}
              <div className="container mx-auto mt-8 px-4 animate-fadeIn">
                <Hero posts={heroPosts} onPostClick={handlePostClick} />
              </div>

              {/* Middle Section - Grid */}
              <PostGrid posts={gridPosts} onPostClick={handlePostClick} />

              {/* Bottom Section - List & Sidebar */}
              <div className="container mx-auto my-10 px-4">
                  <div className="flex flex-col lg:flex-row gap-12">
                      {/* Left Column: Post List */}
                      <PostList posts={listPosts} onPostClick={handlePostClick} />
                      
                      {/* Right Column: Sidebar */}
                      <Sidebar recentPosts={allPosts.slice(0,5)} allPosts={allPosts} />
                  </div>
              </div>
            </>
          ) : (
            selectedPost && <PostDetail post={selectedPost} onBack={handleHomeClick} />
          )}
      </main>

      <Footer />

      {/* Write Post Modal */}
      {isWriteModalOpen && (
        <WritePostModal 
            onClose={() => setIsWriteModalOpen(false)} 
            onPostCreated={handlePostCreated}
        />
      )}
    </div>
  );
}
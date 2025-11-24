import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bot, Loader2 } from 'lucide-react';
import { askBlogAssistant } from '../services/geminiService';
import { Post } from '../types';

interface AIWidgetProps {
  posts: Post[];
}

export const AIWidget: React.FC<AIWidgetProps> = ({ posts }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const responseRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResponse(null);
    
    const answer = await askBlogAssistant(query, posts);
    
    setResponse(answer);
    setLoading(false);
  };

  useEffect(() => {
    if (response && responseRef.current) {
      responseRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [response]);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-indigo-100 overflow-hidden mb-8">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white">
          <Sparkles size={20} className="text-yellow-300" />
          <h3 className="font-bold font-sans text-lg">AI Assistant</h3>
        </div>
        <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-white/80 hover:text-white text-xs bg-white/10 px-2 py-1 rounded"
        >
            {isOpen ? 'Hide' : 'Show'}
        </button>
      </div>

      {isOpen && (
      <div className="p-5">
        <p className="text-sm text-gray-600 mb-4 leading-relaxed">
          Ask me about the latest trends, summarize articles, or get reading recommendations!
        </p>

        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., Show me travel posts..."
            className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
          />
          <button 
            type="submit" 
            disabled={loading || !query.trim()}
            className="absolute right-2 top-2 p-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          </button>
        </form>

        {response && (
            <div ref={responseRef} className="mt-4 p-4 bg-indigo-50/50 rounded-lg border border-indigo-100 animate-fadeIn">
                <div className="flex gap-2 items-start mb-2">
                    <Bot size={18} className="text-indigo-600 mt-0.5" />
                    <span className="font-semibold text-xs text-indigo-900 uppercase tracking-wider">Mapache Bot</span>
                </div>
                <div className="text-sm text-gray-700 prose prose-sm max-w-none">
                   {response}
                </div>
            </div>
        )}
      </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { BLOG_POSTS } from '../constants';
import { GeneratedImage } from './GeneratedImage';
import { ArrowRight, BookOpen } from 'lucide-react';
import { BlogPostModal } from './BlogPostModal';
import { BlogPost } from '../types';

export const BlogSection: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-24 bg-maitri-50">
      <BlogPostModal post={selectedPost} onClose={() => setSelectedPost(null)} />

      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
           <div className="max-w-2xl">
             <span className="text-accent-600 font-bold tracking-wider text-xs uppercase bg-accent-50 px-3 py-1 rounded-full">Knowledge Hub</span>
             <h2 className="text-3xl md:text-5xl font-bold text-maitri-900 mt-4 mb-4">Care & Wellness</h2>
             <p className="text-gray-600 text-lg">Expert advice on elderly care, home maintenance, and family well-being, curated specially for Indian households.</p>
           </div>
           <button className="hidden md:flex items-center gap-2 text-maitri-600 font-bold hover:text-maitri-900 transition-colors border-b-2 border-transparent hover:border-maitri-900 pb-1">
             View All Articles <ArrowRight className="w-4 h-4" />
           </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {BLOG_POSTS.map((post) => (
             <article 
                key={post.id} 
                onClick={() => setSelectedPost(post)}
                className="group bg-white rounded-[1.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col h-full cursor-pointer"
             >
               <div className="h-64 overflow-hidden relative">
                 <GeneratedImage 
                   prompt={post.imagePrompt}
                   alt={post.title}
                   aspectRatio="video"
                   className="group-hover:scale-105 transition-transform duration-700 h-full w-full object-cover"
                 />
                 <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-maitri-800 shadow-sm">
                    {post.category}
                 </div>
               </div>
               
               <div className="p-8 flex-1 flex flex-col">
                 <div className="flex items-center gap-2 text-xs text-gray-400 mb-3 uppercase tracking-wider font-semibold">
                    <BookOpen className="w-3 h-3" />
                    5 min read
                 </div>
                 <h3 className="text-xl font-bold text-maitri-900 mb-4 leading-tight group-hover:text-accent-600 transition-colors">
                   {post.title}
                 </h3>
                 <div className="mt-auto">
                   <span className="inline-flex items-center text-sm font-bold text-maitri-500 group-hover:text-maitri-800 transition-colors">
                     Read Article <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                   </span>
                 </div>
               </div>
             </article>
           ))}
        </div>
        
        <div className="md:hidden mt-8 text-center">
             <button className="inline-flex items-center gap-2 text-maitri-600 font-bold">
               View All Articles <ArrowRight className="w-4 h-4" />
             </button>
        </div>
      </div>
    </section>
  );
};
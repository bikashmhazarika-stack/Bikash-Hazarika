import React, { useEffect } from 'react';
import { X, Calendar, User, Share2, BookOpen } from 'lucide-react';
import { GeneratedImage } from './GeneratedImage';
import { BlogPost } from '../types';

interface BlogPostModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export const BlogPostModal: React.FC<BlogPostModalProps> = ({ post, onClose }) => {
  useEffect(() => {
    if (post) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [post]);

  if (!post) return null;

  // Mock content generator based on category
  const getContent = (category: string) => {
    if (category.includes('Elder')) {
      return (
        <>
          <p className="mb-4">As the monsoon season approaches in Assam, the humidity and moisture can pose significant health risks for our elderly loved ones. Slip hazards increase, and the dampness can aggravate arthritis and respiratory conditions.</p>
          <h4 className="text-xl font-bold text-maitri-900 mb-2">1. Moisture Control</h4>
          <p className="mb-4">Ensure that the living areas are well-ventilated. Use dehumidifiers if possible, or keep windows open during sunny intervals to let fresh air circulate. Damp walls can breed mold, which is dangerous for seniors with asthma.</p>
          <h4 className="text-xl font-bold text-maitri-900 mb-2">2. Anti-Slip Measures</h4>
          <p className="mb-4">Install anti-slip mats in bathrooms and entryways. The combination of rain and tiled floors is a major cause of falls. Ensure footwear has good grip.</p>
          <p>At MAITRI, our caregivers are trained to identify these hazards proactively, ensuring your parents remain safe and comfortable regardless of the weather outside.</p>
        </>
      );
    }
    if (category.includes('Hygiene')) {
      return (
        <>
          <p className="mb-4">Festivals bring joy, guests, and unfortunately, a lot of dust and clutter. A post-festival deep clean is not just about aesthetics; it's about resetting the hygiene standards of your home.</p>
          <h4 className="text-xl font-bold text-maitri-900 mb-2">Hidden Dust Traps</h4>
          <p className="mb-4">Upholstery, curtains, and carpets often trap allergens during heavy footfall. Vacuuming isn't enough; steam cleaning is often required to kill bacteria.</p>
          <p>Our professional deep cleaning service covers every nook and cranny, from ceiling fans to the grime behind the kitchen chimney, restoring your home's sparkle.</p>
        </>
      );
    }
    return (
      <>
        <p className="mb-4">Dignity in labor is a core value at MAITRI. Today we share the story of Sunita, who joined us three years ago. Starting as a part-time helper, she upskilled herself through our training programs to become a certified Patient Care Assistant.</p>
        <p className="mb-4">"Before MAITRI, I struggled with uncertain wages. Now, I have a fixed salary, health insurance, and most importantly, respect," says Sunita.</p>
        <p>Her story is one of thousands. When you book a MAITRI professional, you aren't just getting a service; you are supporting a movement of empowerment.</p>
      </>
    );
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-maitri-900/70 backdrop-blur-md transition-opacity" onClick={onClose} />
      
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden animate-fade-in-up flex flex-col">
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full bg-white/80 backdrop-blur text-gray-800 hover:bg-white z-20 shadow-sm transition-colors">
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image */}
        <div className="h-64 sm:h-80 w-full relative flex-shrink-0">
          <GeneratedImage prompt={post.imagePrompt} alt={post.title} aspectRatio="video" className="h-full w-full object-cover" />
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute bottom-6 left-6 bg-accent-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
            {post.category}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 bg-white">
          <div className="flex items-center gap-4 text-xs text-gray-400 mb-6 border-b border-gray-100 pb-4">
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Oct 12, 2024</span>
            <span className="flex items-center gap-1"><User className="w-3 h-3" /> Dr. Aditi Rao</span>
            <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> 5 min read</span>
          </div>

          <h2 className="text-3xl font-bold text-maitri-900 mb-6 leading-tight">{post.title}</h2>
          
          <div className="prose prose-lg text-gray-600 leading-relaxed">
            {getContent(post.category)}
          </div>

          {/* Footer Action */}
          <div className="mt-10 pt-6 border-t border-gray-100 flex justify-between items-center">
             <button className="flex items-center gap-2 text-maitri-600 font-semibold hover:text-maitri-800">
               <Share2 className="w-4 h-4" /> Share Article
             </button>
             <button onClick={onClose} className="text-gray-500 hover:text-gray-800 font-medium">
               Close
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};
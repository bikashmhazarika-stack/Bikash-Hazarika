import React, { useState, useEffect, useRef } from 'react';
import { generateMaitriImage } from '../services/geminiService';
import { Loader2, Image as ImageIcon, Sparkles } from 'lucide-react';

interface GeneratedImageProps {
  prompt: string;
  alt: string;
  className?: string;
  aspectRatio?: 'video' | 'square' | 'portrait';
}

export const GeneratedImage: React.FC<GeneratedImageProps> = ({ 
  prompt, 
  alt, 
  className = "", 
  aspectRatio = 'video' 
}) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: '200px' });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let isMounted = true;
    const fetchImage = async () => {
      if (!process.env.API_KEY) {
        if (isMounted) setError(true);
        return;
      }

      setLoading(true);
      try {
        const result = await generateMaitriImage(prompt);
        if (isMounted) {
          if (result) {
            setImageUrl(result);
            setError(false);
          } else {
            setError(true);
          }
        }
      } catch (err) {
        if (isMounted) setError(true);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchImage();

    return () => {
      isMounted = false;
    };
  }, [isVisible, prompt]);

  const ratioClass = {
    'video': 'aspect-video',
    'square': 'aspect-square',
    'portrait': 'aspect-[3/4]'
  }[aspectRatio];

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-maitri-100 rounded-xl ${ratioClass} ${className}`}>
      {/* Loading State */}
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-maitri-600 bg-maitri-50 animate-pulse z-10">
          <Loader2 className="w-8 h-8 animate-spin mb-2" />
          <span className="text-xs font-bold uppercase tracking-wider text-maitri-400">Creating Visual...</span>
        </div>
      )}

      {/* Fallback State (Designed) */}
      {(error || (!imageUrl && !loading)) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-maitri-50 via-white to-maitri-100 p-6 text-center z-0">
          {/* Abstract Pattern Background */}
          <div className="absolute inset-0 opacity-10">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                      <pattern id="pattern_check" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                          <circle cx="2" cy="2" r="1" className="text-maitri-900 fill-current" />
                      </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#pattern_check)" />
              </svg>
          </div>
          
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-maitri-100 border-2 border-white shadow-sm flex items-center justify-center mb-3">
               <Sparkles className="w-6 h-6 text-maitri-400" />
            </div>
            <p className="text-sm font-semibold text-maitri-800 line-clamp-2 px-4 capitalize">
               {alt}
            </p>
          </div>
        </div>
      )}

      {/* Success State */}
      {imageUrl && !loading && (
        <img 
          src={imageUrl} 
          alt={alt} 
          className="w-full h-full object-cover transition-opacity duration-700 opacity-0 animate-fade-in relative z-20"
          onLoad={(e) => (e.currentTarget.style.opacity = '1')}
        />
      )}
      
      {/* Gloss Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none z-30" />
    </div>
  );
};

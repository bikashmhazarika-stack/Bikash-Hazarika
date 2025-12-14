import React from 'react';
import { TESTIMONIALS } from '../constants';
import { GeneratedImage } from './GeneratedImage';
import { Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-maitri-900">Stories of Trust</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-maitri-50 p-8 rounded-3xl relative">
              <Quote className="absolute top-8 right-8 text-maitri-200 w-10 h-10" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md">
                   <GeneratedImage 
                      prompt={`Headshot of ${t.imagePrompt}`}
                      alt={t.name}
                      aspectRatio="square"
                   />
                </div>
                <div>
                  <h4 className="font-bold text-maitri-900">{t.name}</h4>
                  <p className="text-xs text-maitri-500 uppercase tracking-wide">{t.location}</p>
                </div>
              </div>
              
              <p className="text-gray-700 italic leading-relaxed">"{t.text}"</p>
              
              <div className="flex gap-1 mt-4">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} className="w-4 h-4 text-accent-500 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

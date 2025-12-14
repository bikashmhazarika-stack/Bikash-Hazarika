import React from 'react';
import { FEATURES } from '../constants';
import { GeneratedImage } from './GeneratedImage';
import * as Icons from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  return (
    <section className="py-24 bg-maitri-50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="flex-1 order-2 lg:order-1">
            <span className="text-accent-600 font-semibold tracking-wider text-sm uppercase">Why Choose MAITRI</span>
            <h2 className="text-3xl md:text-4xl font-bold text-maitri-900 mt-2 mb-8">The MAITRI Promise of Trust</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {FEATURES.map((feature) => {
                const Icon = (Icons as any)[feature.iconName] || Icons.CheckCircle;
                return (
                  <div key={feature.id} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-maitri-200 flex items-center justify-center text-maitri-700">
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-maitri-900 mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex-1 w-full order-1 lg:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-accent-500 rounded-3xl transform rotate-3 translate-x-4 translate-y-4 opacity-20"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                 <GeneratedImage 
                   prompt="Group of Indian service professionals (men and women) sitting in a classroom training session, holding certificates and smiling. A trainer is pointing at a whiteboard. Professional, educational, proud atmosphere."
                   alt="Training Session"
                   aspectRatio="square"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-maitri-900/80 via-transparent to-transparent flex flex-col justify-end p-8">
                   <p className="text-white font-bold text-2xl">"Skilling India, One Home at a Time"</p>
                   <p className="text-white/80 text-sm mt-2">MAITRI Skill Development Center</p>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

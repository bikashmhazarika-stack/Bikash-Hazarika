import React from 'react';
import { MapPin, Search, ArrowRight } from 'lucide-react';
import { GeneratedImage } from './GeneratedImage';
import { LOCATIONS } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-maitri-50">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-maitri-100 text-maitri-700 text-sm font-semibold mb-6 animate-fade-in-up">
              <span className="w-2 h-2 rounded-full bg-maitri-500 animate-pulse"></span>
              Now serving across Assam
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-maitri-900 leading-tight mb-6 font-sans">
              Your Trusted Specialist in <span className="text-maitri-500">Home & Care</span> Services
            </h1>
            
            <p className="text-lg text-maitri-700 mb-8 max-w-2xl mx-auto lg:mx-0 font-body">
              Elder care, child care, home services, and skilled professionals — verified, trained, and trusted. Experience care with dignity.
            </p>

            {/* Search / Location Box */}
            <div className="bg-white p-4 rounded-2xl shadow-xl shadow-maitri-100/50 max-w-xl mx-auto lg:mx-0 flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-maitri-400 w-5 h-5" />
                <select className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-maitri-300 text-gray-700 appearance-none cursor-pointer outline-none">
                  {LOCATIONS.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
              <button className="bg-maitri-500 hover:bg-maitri-600 text-white px-8 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 group">
                Book a Service
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-sm text-maitri-600 font-medium">
              <span>Looking for work?</span>
              <a href="#careers" className="text-accent-600 hover:text-accent-500 underline decoration-2 underline-offset-4">Become a MAITRI Professional</a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none">
            <div className="relative">
              {/* Abstract shapes behind */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-maitri-500/10 rounded-full blur-3xl"></div>
              
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <GeneratedImage 
                  prompt="Group of diverse Indian MAITRI professionals (women and men) standing together confidently in a modern Indian home. They are wearing sage green and teal aprons. Represents elder care, cleaning, plumbing. Smiling, warm, trustworthy natural light."
                  alt="MAITRI Professionals"
                  aspectRatio="square"
                />
                
                {/* Floating Badge */}
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg flex items-center gap-3 animate-bounce-slow">
                  <div className="bg-green-100 p-2 rounded-full text-green-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Professionals</p>
                    <p className="font-bold text-gray-900">100% Verified</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

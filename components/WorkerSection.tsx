import React, { useState } from 'react';
import { GeneratedImage } from './GeneratedImage';
import { Check, ArrowRight } from 'lucide-react';
import { JobApplicationModal } from './JobApplicationModal';

export const WorkerSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const benefits = [
    "Fair & guaranteed monthly wages",
    "Health insurance & social security",
    "Flexible working hours",
    "Free skill upgradation training",
    "Safe & respectful work environment"
  ];

  return (
    <section id="careers" className="py-24 bg-maitri-900 text-white relative overflow-hidden">
      <JobApplicationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-maitri-800 opacity-20 -skew-x-12 transform translate-x-32"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-500 opacity-10 blur-[100px] rounded-full"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="flex-1 w-full max-w-lg lg:max-w-none relative group">
             {/* Decorative Border Frame */}
             <div className="absolute -inset-4 border-2 border-white/10 rounded-[2rem] transform -rotate-2 group-hover:rotate-0 transition-transform duration-500"></div>
             
             <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <GeneratedImage 
                  prompt="Portrait of a confident Indian woman in her 30s wearing a sage green MAITRI housekeeping uniform, arms folded, smiling warmly against a plain studio background. Dignified, empowered, professional."
                  alt="Maitri Professional"
                  aspectRatio="portrait"
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-8">
                   <p className="text-white font-bold text-xl">Sunita Devi</p>
                   <p className="text-maitri-200 text-sm">Senior Care Partner • 3 Years with Maitri</p>
                </div>
             </div>
          </div>

          <div className="flex-1">
            <div className="inline-block bg-accent-600/20 text-accent-400 border border-accent-600/30 text-xs font-bold px-4 py-1.5 rounded-full mb-6 tracking-wide">WORK WITH US</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Respect. Growth. <br /><span className="text-maitri-300">Dignity.</span></h2>
            <p className="text-maitri-100 text-lg mb-8 leading-relaxed max-w-xl">
              Join India's fastest-growing community of home service professionals. At MAITRI, you are not just a worker; you are a partner in our success story.
            </p>

            <ul className="space-y-5 mb-10">
              {benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-4 group">
                  <div className="bg-maitri-700 rounded-full p-1 mt-0.5 group-hover:bg-accent-500 transition-colors">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="font-medium text-maitri-50 text-lg">{benefit}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-white text-maitri-900 hover:bg-maitri-50 px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:-translate-y-1 shadow-[0_10px_20px_rgba(0,0,0,0.2)] flex items-center gap-2"
            >
              Join as a Professional
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="mt-4 text-sm text-maitri-400">Join 5,000+ professionals across Assam</p>
          </div>

        </div>
      </div>
    </section>
  );
};
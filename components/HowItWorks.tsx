import React from 'react';
import { Calendar, Users, ShieldCheck, HeartHandshake, CheckCircle } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: "Book",
      description: "Select your service and preferred time.",
      icon: Calendar,
    },
    {
      id: 2,
      title: "The Match",
      description: "We assign a verified Sahayak (Partner) near you.",
      icon: Users,
    },
    {
      id: 3,
      title: "Verification",
      description: "Receive the Sahayak's details and security code before arrival.",
      icon: ShieldCheck,
    },
    {
      id: 4,
      title: "Relax",
      description: "Service delivered with Maitri's quality guarantee.",
      icon: HeartHandshake,
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-accent-600 font-bold tracking-wider text-xs uppercase bg-accent-50 px-3 py-1 rounded-full">Process</span>
          <h2 className="text-3xl md:text-5xl font-bold text-maitri-900 mt-4">Simple, Safe, and Secure Booking</h2>
        </div>

        {/* Process Flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 relative">
          {/* Connector Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-0.5 border-t-2 border-dashed border-maitri-200 -z-10"></div>
          
          {steps.map((step) => (
            <div key={step.id} className="bg-white p-6 rounded-2xl border border-maitri-100 shadow-sm hover:shadow-lg transition-all duration-300 text-center group z-10 h-full flex flex-col items-center">
              <div className="w-24 h-24 mx-auto bg-maitri-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-maitri-500 transition-colors duration-300 border-4 border-white shadow-sm relative">
                 <step.icon className="w-10 h-10 text-maitri-600 group-hover:text-white transition-colors duration-300" />
                 <div className="absolute top-0 right-0 w-6 h-6 bg-accent-500 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-white">
                    {step.id}
                 </div>
              </div>
              <h3 className="text-xl font-bold text-maitri-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Trust Badge Banner */}
        <div className="bg-maitri-900 rounded-3xl p-8 md:px-12 md:py-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 shadow-2xl">
          {/* Background Decor */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500 opacity-10 blur-3xl rounded-full transform translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-maitri-500 opacity-20 blur-3xl rounded-full transform -translate-x-1/3 translate-y-1/3"></div>
          
          <div className="relative z-10 flex-shrink-0">
            <div className="p-4 bg-white/10 rounded-full backdrop-blur-sm border border-white/10">
              <CheckCircle className="w-10 h-10 text-accent-500" />
            </div>
          </div>
          
          <div className="relative z-10 text-center md:text-left max-w-2xl">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight">
              All our Sahayaks undergo Police Verification and ASDM-certified training.
            </h3>
            <p className="text-maitri-200 text-sm md:text-base">
              Your safety, dignity, and satisfaction are our non-negotiable priorities.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
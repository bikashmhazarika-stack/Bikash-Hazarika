import React, { useState } from 'react';
import { SERVICES, LOCATIONS } from '../constants';
import { GeneratedImage } from './GeneratedImage';
import * as Icons from 'lucide-react';
import { MapPin, Star, Filter, ArrowRight } from 'lucide-react';
import { BookingModal } from './BookingModal';

export const ServicesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>(LOCATIONS[0]);
  const [bookingService, setBookingService] = useState<{title: string, price: string} | null>(null);

  const categories = ['All', ...new Set(SERVICES.map(s => s.category))];

  const filteredServices = SERVICES.filter(service => {
    const categoryMatch = activeCategory === 'All' || service.category === activeCategory;
    return categoryMatch;
  });

  const handleBookClick = (title: string, price: string) => {
    setBookingService({ title, price });
  };

  return (
    <section id="services" className="py-24 bg-maitri-50">
      <BookingModal 
        isOpen={!!bookingService}
        onClose={() => setBookingService(null)}
        serviceTitle={bookingService?.title || null}
        price={bookingService?.price || null}
      />

      <div className="container mx-auto px-6">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-accent-600 font-bold tracking-wider text-xs uppercase bg-accent-50 px-3 py-1 rounded-full">Our Expertise</span>
            <h2 className="text-3xl md:text-4xl font-bold text-maitri-900 mt-4">Professional Home Services</h2>
            <p className="text-gray-600 mt-2 text-lg">Verified experts for your every need. Choose from our range of specialized services.</p>
          </div>

          {/* Location Filter */}
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm">
            <MapPin className="w-5 h-5 text-maitri-500" />
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Serving In</span>
              <select 
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="bg-transparent border-none p-0 text-sm font-bold text-maitri-900 focus:ring-0 cursor-pointer outline-none min-w-[120px]"
              >
                {LOCATIONS.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto pb-4 mb-8 gap-2 hide-scrollbar">
           {categories.map(cat => (
             <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat 
                  ? 'bg-maitri-600 text-white shadow-md transform scale-105' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-maitri-300 hover:text-maitri-600 hover:shadow-sm'
                }`}
             >
                {cat}
             </button>
           ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredServices.map((service) => {
            const Icon = (Icons as any)[service.iconName] || Icons.HelpCircle;
            
            return (
              <div key={service.id} className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden">
                {/* Image Area */}
                <div className="h-48 overflow-hidden relative bg-maitri-100">
                  <GeneratedImage 
                    prompt={service.imagePrompt}
                    alt={service.title}
                    aspectRatio="video"
                    className="group-hover:scale-105 transition-transform duration-700 h-full w-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-2 py-1 rounded-md text-[10px] font-bold text-gray-600 uppercase tracking-wide shadow-sm">
                     {service.category}
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm text-maitri-600 z-10">
                     <Icon className="w-4 h-4" />
                  </div>
                </div>
                
                {/* Content Area */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-bold text-gray-800">{service.rating}</span>
                    <span className="text-xs text-gray-400">({service.reviewCount} reviews)</span>
                  </div>

                  <h3 className="text-lg font-bold text-maitri-900 mb-2 leading-tight">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{service.description}</p>
                  
                  <div className="mt-auto pt-4 border-t border-dashed border-gray-200">
                    <div className="flex items-end justify-between mb-4">
                      <div>
                        <p className="text-[10px] text-gray-400 font-semibold uppercase">Starting from</p>
                        <p className="text-maitri-700 font-bold text-lg">{service.price}</p>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => handleBookClick(service.title, service.price)}
                      className="w-full bg-maitri-600 hover:bg-maitri-700 text-white py-3 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-95"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Empty State */}
        {filteredServices.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <Filter className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-700">No services found</h3>
            <p className="text-gray-500">Try changing the category filter.</p>
          </div>
        )}

      </div>
    </section>
  );
};

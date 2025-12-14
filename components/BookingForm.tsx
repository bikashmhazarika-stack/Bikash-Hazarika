import React, { useState } from 'react';
import { User, Phone, Calendar, Briefcase, MapPin, CheckCircle } from 'lucide-react';
import { SERVICES, LOCATIONS } from '../constants';

interface BookingFormProps {
  className?: string;
  defaultService?: string;
  onSuccess?: () => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({ className = '', defaultService = '', onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceType: defaultService,
    date: '',
    location: LOCATIONS[0]
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API submission
    setTimeout(() => {
        setIsSubmitted(true);
        if (onSuccess) onSuccess();
    }, 1000);
  };

  if (isSubmitted) {
    return (
        <div className={`flex flex-col items-center text-center p-8 bg-white rounded-2xl border border-maitri-100 ${className}`}>
             <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce-slow">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-maitri-900 mb-2">Request Received!</h3>
            <p className="text-gray-600 mb-6">
              Namaste {formData.name}, we have received your booking request for <span className="font-bold text-maitri-700">{formData.serviceType}</span> on {formData.date}. Our team will contact you shortly.
            </p>
            <button 
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData(prev => ({ ...prev, name: '', phone: '', date: '' }));
                }}
                className="text-maitri-600 font-bold hover:text-maitri-800 underline decoration-2 underline-offset-4"
            >
                Book Another Service
            </button>
        </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`bg-white rounded-2xl ${className}`}>
        <div className="space-y-5">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Full Name</label>
                <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      required
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maitri-500 focus:border-transparent outline-none transition-all"
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Phone Number</label>
                <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      pattern="[0-9]{10}"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maitri-500 focus:border-transparent outline-none transition-all"
                    />
                </div>
            </div>

             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Service Type</label>
                <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select 
                      required
                      value={formData.serviceType}
                      onChange={(e) => setFormData({...formData, serviceType: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maitri-500 focus:border-transparent outline-none appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Select Service</option>
                      {SERVICES.map(service => (
                        <option key={service.id} value={service.title}>{service.title}</option>
                      ))}
                    </select>
                </div>
            </div>

             <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <select 
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maitri-500 focus:border-transparent outline-none appearance-none cursor-pointer"
                      >
                        {LOCATIONS.map(loc => (
                          <option key={loc} value={loc}>{loc}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Preferred Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input 
                        required
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maitri-500 focus:border-transparent outline-none"
                      />
                    </div>
                  </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-maitri-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-maitri-800 transition-transform active:scale-[0.98] shadow-lg shadow-maitri-900/20 mt-4"
            >
              Confirm Booking
            </button>
        </div>
    </form>
  );
};
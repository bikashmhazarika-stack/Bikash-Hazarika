import React, { useState, useEffect } from 'react';
import { X, Calendar, MapPin, User, Phone, CheckCircle } from 'lucide-react';
import { LOCATIONS } from '../constants';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceTitle: string | null;
  price: string | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, serviceTitle, price }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: LOCATIONS[0],
    date: '',
  });

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        location: LOCATIONS[0],
        date: '',
      });
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-maitri-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="p-12 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce-slow">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-maitri-900 mb-2">Booking Requested!</h3>
            <p className="text-gray-600 mb-8">
              Thank you for choosing MAITRI. Our support team will call you at <span className="font-bold text-maitri-700">{formData.phone}</span> within 30 minutes to confirm your slot for <span className="font-bold text-maitri-700">{serviceTitle}</span>.
            </p>
            <button 
              onClick={onClose}
              className="bg-maitri-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-maitri-600 transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="flex flex-col h-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-maitri-50 p-6 border-b border-maitri-100">
              <span className="text-xs font-bold text-maitri-500 uppercase tracking-wider">Book Service</span>
              <h3 className="text-2xl font-bold text-maitri-900 mt-1">{serviceTitle}</h3>
              <p className="text-sm text-gray-500 mt-1">Starting from <span className="font-bold text-maitri-700">{price}</span></p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              
              <div className="space-y-4">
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
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full bg-maitri-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-maitri-800 transition-transform active:scale-[0.98] shadow-lg shadow-maitri-900/20"
                >
                  Request Booking
                </button>
                <p className="text-center text-xs text-gray-400 mt-3">
                  No payment required now. Pay after service completion.
                </p>
              </div>

            </form>
          </div>
        )}
      </div>
    </div>
  );
};

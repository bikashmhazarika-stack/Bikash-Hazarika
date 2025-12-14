import React, { useState, useEffect } from 'react';
import { X, Briefcase, User, Phone, MapPin, Clock, CheckCircle } from 'lucide-react';
import { LOCATIONS } from '../constants';

interface JobApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const JobApplicationModal: React.FC<JobApplicationModalProps> = ({ isOpen, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: LOCATIONS[0],
    experience: '',
    specialization: 'Elder Care'
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setIsSubmitted(true), 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-maitri-900/60 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 z-10">
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="p-12 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-maitri-900 mb-2">Application Received!</h3>
            <p className="text-gray-600 mb-8">
              Namaste {formData.name}, thank you for your interest in joining the MAITRI family. Our recruitment team will contact you at {formData.phone} within 48 hours for an interview.
            </p>
            <button onClick={onClose} className="bg-maitri-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-maitri-800">Close</button>
          </div>
        ) : (
          <div className="flex flex-col h-full max-h-[90vh] overflow-y-auto">
            <div className="bg-maitri-900 p-6 text-white">
              <span className="text-xs font-bold text-maitri-300 uppercase tracking-wider">Join Us</span>
              <h3 className="text-2xl font-bold mt-1">Partner Application</h3>
              <p className="text-maitri-200 text-sm mt-1">Start your journey of dignity and growth.</p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input required type="text" placeholder="Enter your full name" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maitri-500 outline-none" 
                    value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input required type="tel" placeholder="10-digit mobile number" pattern="[0-9]{10}" className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maitri-500 outline-none"
                    value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <select className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maitri-500 outline-none appearance-none"
                      value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})}>
                      {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <select className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maitri-500 outline-none appearance-none"
                      value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})}>
                      <option value="">Select...</option>
                      <option value="fresher">Fresher</option>
                      <option value="1-3">1-3 Years</option>
                      <option value="3-5">3-5 Years</option>
                      <option value="5+">5+ Years</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Area of Specialization</label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <select className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-maitri-500 outline-none appearance-none"
                    value={formData.specialization} onChange={e => setFormData({...formData, specialization: e.target.value})}>
                    <option value="Elder Care">Elder Care</option>
                    <option value="Child Care">Child Care</option>
                    <option value="Housekeeping">Housekeeping</option>
                    <option value="Patient Care">Patient Care</option>
                    <option value="Cooking">Cooking</option>
                    <option value="Technician">Technician (AC/Electrician)</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="w-full bg-accent-600 hover:bg-accent-700 text-white font-bold py-4 rounded-xl mt-4 shadow-lg transition-transform active:scale-[0.98]">
                Submit Application
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
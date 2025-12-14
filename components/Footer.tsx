import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-maitri-900 text-maitri-100 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-maitri-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">M</div>
              <span className="text-2xl font-bold text-white">MAITRI Care</span>
            </div>
            <p className="text-maitri-300 text-sm leading-relaxed mb-6">
              Reimagining home services in India with dignity, trust, and professional excellence. We care for your home like our own.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-maitri-300">
              <li><a href="#" className="hover:text-white">Elderly Care</a></li>
              <li><a href="#" className="hover:text-white">Child Care</a></li>
              <li><a href="#" className="hover:text-white">Housekeeping</a></li>
              <li><a href="#" className="hover:text-white">Cook & Kitchen</a></li>
              <li><a href="#" className="hover:text-white">Patient Care</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-maitri-300">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Careers (Join Us)</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <p className="text-maitri-300 text-sm mb-2">Email: support@maitricare.in</p>
            <p className="text-maitri-300 text-sm mb-4">Phone: +91 98765 43210</p>
            <p className="text-maitri-300 text-sm">
              Headquarters:<br />
              GS Road, Christian Basti,<br />
              Guwahati, Assam - 781005
            </p>
          </div>

        </div>

        <div className="border-t border-maitri-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-maitri-400">© 2024 MAITRI Care Services Pvt Ltd. All rights reserved.</p>
          <p className="text-xs text-maitri-400 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-current" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
};

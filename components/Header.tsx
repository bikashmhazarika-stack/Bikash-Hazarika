import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}

const NavLink: React.FC<NavLinkProps> = ({ href, children, onClick }) => (
  <a 
    href={href} 
    className="text-sm font-medium text-maitri-800 hover:text-maitri-500 transition-colors"
    onClick={onClick}
  >
    {children}
  </a>
);

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-maitri-500 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-maitri-600 transition-colors">M</div>
          <span className={`text-2xl font-bold tracking-tight ${isScrolled ? 'text-maitri-900' : 'text-maitri-900'}`}>
            MAITRI <span className="text-maitri-500">Care</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink href="#services" onClick={closeMenu}>Services</NavLink>
          <NavLink href="#how-it-works" onClick={closeMenu}>How it Works</NavLink>
          <NavLink href="#careers" onClick={closeMenu}>Careers</NavLink>
          <NavLink href="#blog" onClick={closeMenu}>Blog</NavLink>
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a href="https://wa.me/910000000000" className="flex items-center gap-2 text-maitri-600 font-semibold text-sm hover:text-maitri-800">
            <Phone className="w-4 h-4" />
            Support
          </a>
          <button className="bg-maitri-900 hover:bg-maitri-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors">
            Login / Sign Up
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-maitri-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden border-t border-gray-100">
           <NavLink href="#services" onClick={closeMenu}>Services</NavLink>
           <NavLink href="#how-it-works" onClick={closeMenu}>How it Works</NavLink>
           <NavLink href="#careers" onClick={closeMenu}>Careers</NavLink>
           <NavLink href="#blog" onClick={closeMenu}>Blog</NavLink>
           <hr />
           <button className="bg-maitri-500 text-white w-full py-3 rounded-xl font-bold">Book Now</button>
        </div>
      )}
    </header>
  );
};
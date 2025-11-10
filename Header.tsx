
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { NAV_LINKS, CONTACT_INFO } from '../constants';
import { Menu, X, Globe, DollarSign } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isOpen ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#/" className="text-2xl font-bold text-primary">
            apcdeliverycompany
          </a>

          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;
              return (
              <a
                key={link.name}
                href={`#${link.path === '/' ? '' : link.path}`}
                className={
                  `transition-colors hover:text-primary ${isActive ? 'text-primary font-semibold' : 'text-dark'}`
                }
              >
                {link.name}
              </a>
            )})}
          </nav>
          
          <div className="hidden lg:flex items-center space-x-4">
             <div className="flex items-center space-x-2 border-r pr-4">
                <Globe size={20} className="text-gray-600" />
                <span className="text-sm">EN</span>
            </div>
             <div className="flex items-center space-x-2 border-r pr-4">
                <DollarSign size={20} className="text-gray-600" />
                <span className="text-sm">USD</span>
            </div>
            <a
              href="#/get-a-quote"
              className="bg-primary text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition-all font-semibold"
            >
              Get a Quote
            </a>
          </div>

          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-dark">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white shadow-lg absolute top-20 left-0 w-full">
          <nav className="flex flex-col items-center space-y-4 p-6">
            {NAV_LINKS.map((link) => {
               const isActive = location.pathname === link.path;
               return (
                <a
                  key={link.name}
                  href={`#${link.path === '/' ? '' : link.path}`}
                  onClick={() => setIsOpen(false)}
                  className={
                    `text-lg transition-colors hover:text-primary ${isActive ? 'text-primary font-semibold' : 'text-dark'}`
                  }
                >
                  {link.name}
                </a>
            )})}
            <a
              href="#/get-a-quote"
              onClick={() => setIsOpen(false)}
              className="w-full text-center bg-primary text-white px-6 py-3 rounded-full hover:bg-opacity-90 transition-all font-semibold mt-4"
            >
              Get a Quote
            </a>
            <div className="flex justify-center space-x-6 pt-4">
                <div className="flex items-center space-x-2">
                    <Globe size={20} className="text-gray-600" />
                    <span className="text-sm">EN</span>
                </div>
                 <div className="flex items-center space-x-2">
                    <DollarSign size={20} className="text-gray-600" />
                    <span className="text-sm">USD</span>
                </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

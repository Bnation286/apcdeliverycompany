
import React from 'react';
import { CONTACT_INFO, NAV_LINKS } from '../constants';
import { Facebook, Twitter, Linkedin, Instagram, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">apcdeliverycompany</h3>
            <p className="text-sm">
              Providing fast, reliable, and secure delivery services worldwide. Your trusted logistics partner for all your shipping needs.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="hover:text-primary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.slice(0, 4).map((link) => (
                <li key={link.name}>
                  <a href={`#${link.path === '/' ? '' : link.path}`} className="hover:text-primary transition-colors text-sm">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 mt-1 text-primary flex-shrink-0" />
                <span>{CONTACT_INFO.location}</span>
              </li>
              <li className="flex items-start">
                <Phone size={18} className="mr-3 mt-1 text-primary flex-shrink-0" />
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-primary">{CONTACT_INFO.phone}</a>
              </li>
              <li className="flex items-start">
                <Mail size={18} className="mr-3 mt-1 text-primary flex-shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary break-all">{CONTACT_INFO.email}</a>
              </li>
            </ul>
          </div>
          
          {/* Placeholder for a newsletter or other widget */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-4">Newsletter</h4>
            <p className="text-sm mb-4">Subscribe to our newsletter to get the latest updates.</p>
            <form onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Your Email" className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-primary text-sm" />
                <button type="submit" className="w-full mt-2 bg-primary text-white py-2 rounded hover:bg-opacity-90 font-semibold transition-all">Subscribe</button>
            </form>
          </div>

        </div>
      </div>
      <div className="bg-black py-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} apcdeliverycompany. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
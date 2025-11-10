
import React from 'react';
import { CONTACT_INFO } from '../constants';
import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';

const ContactInfoCard: React.FC<{ icon: React.ElementType; title: string; children: React.ReactNode }> = ({ icon: Icon, title, children }) => (
    <div className="flex">
        <div className="flex-shrink-0 mr-4">
            <div className="bg-primary/10 text-primary rounded-full p-4">
                <Icon size={24} />
            </div>
        </div>
        <div>
            <h4 className="text-xl font-bold text-dark">{title}</h4>
            <div className="text-gray-600">{children}</div>
        </div>
    </div>
);

const Contact: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-gray-800 text-white text-center" style={{ backgroundImage: "url('https://picsum.photos/1920/400?grayscale&random=8')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-bold">Contact Us</h1>
          <p className="mt-4 text-xl">We're here to help. Reach out to us anytime.</p>
        </div>
      </section>

      {/* Contact Form and Info Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
                <h2 className="text-3xl font-bold text-dark">Get in Touch</h2>
                <p className="text-gray-600">Have a question or need a quote? Fill out the form or use our contact details below. Our team is ready to assist you.</p>
                <ContactInfoCard icon={MapPin} title="Our Location">
                    {CONTACT_INFO.location}
                </ContactInfoCard>
                <ContactInfoCard icon={Mail} title="Email Us">
                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-primary hover:underline break-all">{CONTACT_INFO.email}</a>
                </ContactInfoCard>
                <ContactInfoCard icon={Phone} title="Call Us">
                    <a href={`tel:${CONTACT_INFO.phone}`} className="text-primary hover:underline">{CONTACT_INFO.phone}</a>
                </ContactInfoCard>
                 <ContactInfoCard icon={MessageSquare} title="WhatsApp">
                    <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Chat with us on WhatsApp</a>
                </ContactInfoCard>
            </div>
            
            {/* Contact Form */}
            <div>
              <div className="bg-secondary p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-dark mb-6">Send Us a Message</h3>
                <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                    <input type="text" id="name" name="name" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input type="email" id="email" name="email" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                    <textarea id="message" name="message" rows={4} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"></textarea>
                  </div>
                  <div>
                    <button type="submit" className="w-full bg-primary text-white py-3 px-4 rounded-md hover:bg-opacity-90 font-semibold transition-all">Send Message</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full h-96 bg-gray-300">
        <div className="w-full h-full flex items-center justify-center text-gray-500">
            {/* Google Map Embedded iframe would go here */}
            <p>Google Map Placeholder (London)</p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
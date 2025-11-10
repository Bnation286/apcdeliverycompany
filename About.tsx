
import React from 'react';
import { Award, Globe, Users } from 'lucide-react';

const StatCard: React.FC<{ icon: React.ElementType; value: string; label: string }> = ({ icon: Icon, value, label }) => (
    <div className="bg-primary/10 p-6 rounded-lg text-center">
        <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
        <p className="text-3xl font-bold text-dark">{value}</p>
        <p className="text-gray-600">{label}</p>
    </div>
);

const About: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-gray-800 text-white text-center" style={{ backgroundImage: "url('https://picsum.photos/1920/400?grayscale&random=4')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-bold">About Us</h1>
          <p className="mt-4 text-xl">Your Trusted Partner in Global Logistics</p>
        </div>
      </section>

      {/* Company Info Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-dark mb-4">Our Mission & Vision</h2>
            <p className="text-gray-600 mb-4">
              At apcdeliverycompany, our mission is to provide seamless, reliable, and affordable logistics solutions that connect businesses and people across the globe. We strive to be a leader in the industry by leveraging technology, innovation, and a customer-centric approach.
            </p>
            <p className="text-gray-600">
              Our vision is to build a future of logistics that is faster, smarter, and more sustainable. We are committed to excellence in every aspect of our operations, from timely deliveries to exceptional customer service, ensuring your packages are always in safe hands.
            </p>
          </div>
          <div>
            <img src="https://picsum.photos/600/400?random=5" alt="Our Team" className="rounded-lg shadow-xl w-full" />
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <StatCard icon={Users} value="5,000+" label="Happy Clients" />
                  <StatCard icon={Globe} value="120+" label="Countries Covered" />
                  <StatCard icon={Award} value="15+" label="Years of Experience" />
              </div>
          </div>
      </section>
    </div>
  );
};

export default About;

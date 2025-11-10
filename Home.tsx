
import React from 'react';
import TrackingForm from '../components/TrackingForm';
import { SERVICES, WHY_CHOOSE_US_POINTS, type Service } from '../constants';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
    <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 text-center">
        <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
            <service.icon className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-xl font-bold mb-2">{service.title}</h3>
        <p className="text-gray-600 mb-4">{service.description}</p>
        <a href="#/services" className="font-semibold text-primary hover:underline">Read More</a>
    </div>
);


const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center text-white"
        style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2&random=1')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            apcdeliverycompany: Fast & Reliable Delivery Services
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            Your one-stop solution for domestic and international shipping. We deliver with care and precision.
          </p>
          <TrackingForm />
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">What We Do</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">We offer a full range of logistics services to meet your needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
                <ServiceCard key={index} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img src="https://picsum.photos/600/500?random=2" alt="Warehouse" className="rounded-lg shadow-xl w-full" />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">Why Choose Us</h2>
              <p className="text-gray-600 mb-8">
                We pride ourselves on providing the best transport and shipping services available all over the world. Our skilled personnel, utilising the latest communications, tracking and processing software, combined with decades of experience!
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {WHY_CHOOSE_US_POINTS.map((point, index) => (
                  <div key={index} className="flex items-center">
                    <point.icon className="w-6 h-6 text-primary mr-3 flex-shrink-0" />
                    <span className="font-semibold">{point.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="relative py-20 text-white"
        style={{ backgroundImage: "url('https://picsum.photos/1920/800?grayscale&blur=2&random=3')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Looking for the Best Logistics Company?</h2>
          <p className="text-lg mb-8 max-w-3xl mx-auto">We are here to help you with our professional and efficient services. Contact us today for a free quote.</p>
          <a
            href="#/get-a-quote"
            className="bg-primary text-white px-8 py-4 rounded-full hover:bg-opacity-90 transition-all font-semibold text-lg"
          >
            Get a Quote
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;

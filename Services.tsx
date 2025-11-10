
import React from 'react';
import { SERVICES, type Service } from '../constants';
import { Truck, Package, Globe } from 'lucide-react';

const allServices: Service[] = [
    ...SERVICES,
    {
        icon: Truck,
        title: "Next-Day Delivery",
        description: "Guaranteed next-day delivery for your time-sensitive domestic shipments. We ensure your package arrives on time, every time."
    },
    {
        icon: Globe,
        title: "International Shipping",
        description: "Comprehensive international shipping solutions with customs clearance support. We make global shipping simple and hassle-free."
    },
    {
        icon: Package,
        title: "E-commerce Solutions",
        description: "Tailored logistics for online businesses, including warehousing, fulfillment, and last-mile delivery to keep your customers happy."
    }
];


const ServiceDetailCard: React.FC<{ service: Service }> = ({ service }) => (
    <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col">
        <div className="flex items-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full mr-4">
                <service.icon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-dark">{service.title}</h3>
        </div>
        <p className="text-gray-600 flex-grow">{service.description}</p>
        <a href="#/get-a-quote" className="mt-6 self-start bg-primary text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition-all font-semibold">
          Get Quote
        </a>
    </div>
);


const Services: React.FC = () => {
  return (
    <div className="pt-20 bg-secondary">
       {/* Hero Section */}
      <section className="relative py-32 bg-gray-800 text-white text-center" style={{ backgroundImage: "url('https://picsum.photos/1920/400?grayscale&random=6')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-bold">Our Services</h1>
          <p className="mt-4 text-xl">Comprehensive Solutions for Every Shipping Need</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {allServices.map((service, index) => (
                    <ServiceDetailCard key={index} service={service} />
                ))}
            </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

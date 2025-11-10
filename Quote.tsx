
import React from 'react';
import { ClipboardList, CalendarDays } from 'lucide-react';

const Quote: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-gray-800 text-white text-center" style={{ backgroundImage: "url('https://picsum.photos/1920/400?grayscale&random=9')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-bold">Get a Quote & Schedule Pickup</h1>
          <p className="mt-4 text-xl">Complete the form below to get a price estimate and book your collection.</p>
        </div>
      </section>

      {/* Booking and Scheduling Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Jotform Embed Placeholder */}
          <div className="mb-16">
            <div className="flex items-center justify-center mb-6">
                <ClipboardList className="w-10 h-10 text-primary mr-4" />
                <h2 className="text-3xl font-bold text-dark text-center">Step 1: Provide Shipment Details</h2>
            </div>
            <p className="text-center text-gray-600 max-w-3xl mx-auto mb-8">
              Fill out the form below with your sender/recipient details, parcel information, and the service type you require. This will help us generate an accurate quote for you.
            </p>
            <div className="w-full h-96 bg-white border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
              <p className="text-gray-500 text-lg font-semibold">Jotform Booking Form Embedded Here</p>
            </div>
          </div>

          {/* Calendly Embed Placeholder */}
          <div>
             <div className="flex items-center justify-center mb-6">
                <CalendarDays className="w-10 h-10 text-primary mr-4" />
                <h2 className="text-3xl font-bold text-dark text-center">Step 2: Schedule Your Pickup</h2>
            </div>
             <p className="text-center text-gray-600 max-w-3xl mx-auto mb-8">
              After submitting your details, use the scheduler below to select a convenient date and time for us to collect your parcel.
            </p>
            <div className="w-full h-96 bg-white border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
              <p className="text-gray-500 text-lg font-semibold">Calendly Scheduler Embedded Here</p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Quote;

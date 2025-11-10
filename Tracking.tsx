import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import TrackingForm from '../components/TrackingForm';
import { type Shipment } from '../types';
import TrackingTimeline from '../components/TrackingTimeline';


const Tracking: React.FC = () => {
    const [searchParams] = useSearchParams();
    const trackingId = searchParams.get('id');
    const [shipment, setShipment] = useState<Shipment | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (trackingId) {
            try {
                const storedShipments = localStorage.getItem('shipments');
                const shipments: Shipment[] = storedShipments ? JSON.parse(storedShipments) : [];
                const foundShipment = shipments.find(s => s.id.toLowerCase() === trackingId.toLowerCase());

                if (foundShipment) {
                    setShipment(foundShipment);
                    setError(null);
                } else {
                    setShipment(null);
                    setError(`No shipment found for Tracking ID: ${trackingId}`);
                }
            } catch (e) {
                setError("Could not retrieve shipment data. Please try again later.");
                console.error("Error parsing shipments from localStorage", e);
            }
        } else {
            setShipment(null);
            setError(null);
        }
    }, [trackingId]);

  return (
    <div className="pt-20">
       {/* Hero Section */}
      <section className="relative py-32 bg-gray-800 text-white text-center" style={{ backgroundImage: "url('https://picsum.photos/1920/400?grayscale&random=7')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-bold">Track Your Parcel</h1>
          <p className="mt-4 text-xl">Enter your tracking ID to see the latest status of your shipment.</p>
        </div>
      </section>

      {/* Tracking Form Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <h2 className="text-3xl font-bold text-dark text-center mb-4">Real-Time Shipment Tracking</h2>
          <p className="text-gray-600 text-center max-w-2xl mb-8">
            Please enter your tracking number below to get instant updates on your shipment's location and status. If you have any issues, please do not hesitate to contact our support team.
          </p>
          <TrackingForm className="mt-8" />
          
           {/* Tracking results */}
           {trackingId && (
             <div className="w-full max-w-4xl mt-12 p-8 border rounded-lg bg-gray-50">
                <h3 className="text-2xl font-bold mb-4">Tracking Results for <span className="text-primary">{trackingId}</span></h3>
                {error && <p className="text-red-600">{error}</p>}
                {shipment && <TrackingTimeline history={shipment.history} />}
                {!shipment && !error && <p>Loading tracking details...</p>}
             </div>
           )}
        </div>
      </section>
    </div>
  );
};

export default Tracking;

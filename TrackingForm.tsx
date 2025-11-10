
import React, { useState } from 'react';
import { Search } from 'lucide-react';

interface TrackingFormProps {
  className?: string;
}

const TrackingForm: React.FC<TrackingFormProps> = ({ className }) => {
  const [trackingId, setTrackingId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingId.trim()) {
      window.location.hash = `/tracking?id=${trackingId.trim()}`;
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`w-full max-w-2xl ${className}`}>
      <div className="flex flex-col sm:flex-row items-center bg-white rounded-lg p-2 shadow-lg">
        <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="Enter Your Tracking ID"
              className="w-full h-14 pl-12 pr-4 text-dark placeholder-gray-500 bg-transparent border-0 focus:outline-none focus:ring-0"
            />
        </div>
        <button
          type="submit"
          className="w-full sm:w-auto bg-primary text-white font-semibold px-8 py-4 sm:py-3 rounded-md hover:bg-opacity-90 transition-all mt-2 sm:mt-0 flex-shrink-0"
        >
          Track
        </button>
      </div>
    </form>
  );
};

export default TrackingForm;

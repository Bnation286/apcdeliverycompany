import React from 'react';
import { type TrackingUpdate } from '../types';
import { Package, CheckCircle, Clock } from 'lucide-react';

interface TrackingTimelineProps {
  history: TrackingUpdate[];
}

const TrackingTimeline: React.FC<TrackingTimelineProps> = ({ history }) => (
    <div className="mt-8 flow-root">
        <ul className="-mb-8">
            {history
                .slice()
                .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                .map((update, eventIdx) => (
                <li key={`${update.timestamp}-${eventIdx}`}>
                    <div className="relative pb-8">
                        {eventIdx !== history.length - 1 ? (
                            <span className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />
                        ) : null}
                        <div className="relative flex items-start space-x-4">
                            <div>
                                <span className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center ring-8 ring-white">
                                    {eventIdx === 0 && (update.status === "Delivered") ? 
                                    <CheckCircle className="h-6 w-6 text-green-500" aria-hidden="true" /> :
                                    <Package className="h-6 w-6 text-primary" aria-hidden="true" />
                                    }
                                </span>
                            </div>
                            <div className="min-w-0 flex-1 pt-1.5">
                                <p className="font-semibold text-dark">{update.status}</p>
                                <p className="text-sm text-gray-600">{update.location}</p>
                                <div className="mt-1 flex items-center text-xs text-gray-500">
                                    <Clock size={14} className="mr-1.5"/>
                                    {new Date(update.timestamp).toLocaleString()}
                                </div>
                            </div>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    </div>
);

export default TrackingTimeline;
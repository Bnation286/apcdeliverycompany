
export interface TrackingUpdate {
  timestamp: string;
  status: string;
  location: string;
}

export interface Shipment {
  id: string;
  history: TrackingUpdate[];
  recipientName?: string;
  origin?: string;
  destination?: string;
}

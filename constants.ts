
import { Ship, Plane, Anchor, CheckCircle, Smartphone, ShieldCheck, type LucideIcon } from 'lucide-react';

export const CONTACT_INFO = {
  name: "apcdeliverycompany",
  location: "London, UK",
  phone: "+55 15 98177-7852",
  whatsapp: "5515981777852",
  email: "apcdeliverycompany169@gmail.com",
};

export const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Tracking", path: "/tracking" },
  { name: "Contact Us", path: "/contact" },
];

export const SERVICES = [
  {
    icon: Plane,
    title: "Air Freight",
    description: "Reliable and timely air freight services for your urgent shipping needs worldwide.",
  },
  {
    icon: Anchor,
    title: "Ocean Freight",
    description: "Cost-effective ocean freight solutions for large shipments and international trade.",
  },
  {
    icon: Ship,
    title: "Road Freight",
    description: "Flexible and efficient road freight services for domestic and cross-border deliveries.",
  },
];

export const WHY_CHOOSE_US_POINTS = [
    { icon: CheckCircle, text: "Real-time Tracking" },
    { icon: Smartphone, text: "24/7 Support" },
    { icon: ShieldCheck, text: "Secure & Safe Delivery" },
    { icon: CheckCircle, text: "On-Time Delivery" },
    { icon: Smartphone, text: "Transparent Pricing" },
    { icon: ShieldCheck, text: "Warehouse Storage" },
];

export interface Service {
    icon: LucideIcon;
    title: string;
    description: string;
}

export const TRACKING_STATUSES = [
  'Pending',
  'In Transit',
  'Customs Clearance',
  'Out for Delivery',
  'Delivered',
  'Delayed',
  'Exception',
  'Returned to Sender',
];
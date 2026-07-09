import { FiCompass, FiFileText, FiHome, FiKey, FiShield, FiTrendingUp } from 'react-icons/fi';

export const services = [
  {
    id: 1,
    title: 'Property Sales',
    description:
      'Browse verified luxury homes, duplexes, and estates across Port Harcourt and Lagos with full documentation support.',
    icon: FiHome,
    features: ['Verified listings', 'Title document review', 'Negotiation support', 'Closing assistance'],
  },
  {
    id: 2,
    title: 'Property Acquisition Advisory',
    description:
      'Expert guidance for investors and homeowners seeking the right property based on budget, location, and goals.',
    icon: FiCompass,
    features: ['Market analysis', 'Site visits', 'Investment advisory', 'Due diligence'],
  },
  {
    id: 3,
    title: 'Documentation & Verification',
    description:
      'We verify property documents and ensure transparency before any transaction proceeds.',
    icon: FiFileText,
    features: ['Title verification', 'Survey review', 'Legal coordination', 'Transaction records'],
  },
  {
    id: 4,
    title: 'Investment Properties',
    description:
      'Curated investment opportunities in high-growth areas with strong rental and appreciation potential.',
    icon: FiTrendingUp,
    features: ['ROI analysis', 'Rental yield estimates', 'Portfolio planning', 'Off-plan options'],
  },
  {
    id: 5,
    title: 'Property Management',
    description:
      'End-to-end management for landlords including tenant sourcing, rent collection, and maintenance.',
    icon: FiKey,
    features: ['Tenant screening', 'Rent collection', 'Maintenance', 'Periodic reporting'],
  },
  {
    id: 6,
    title: 'Secure Transactions',
    description:
      'Professional handling of inspections, offers, and payments with clear communication at every step.',
    icon: FiShield,
    features: ['Escrow coordination', 'Inspection scheduling', 'Offer management', 'Post-sale support'],
  },
];

import { MembershipPlan } from './types';

export const GYM_INFO = {
  name: "The Calcutta Fitness Studio Howrah",
  tagline: "Best Gym in Howrah",
  location: "P. O. & P. S, bsite Share Save Panchsheel Apartments, Grand Trunk Rd South, Shibpur, Howrah, West Bengal 711102",
  openingHours: "6 AM to 10 PM",
  phone: "+91 98765 43210", // Placeholder
  whatsapp: "+91 98765 43210", // Placeholder
  email: "info@calcuttafitness.com",
};

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'basic',
    name: 'Basic Plan',
    price: '₹1500/mo',
    features: ['Gym Access', 'Standard Equipment', 'Locker Room']
  },
  {
    id: 'standard',
    name: 'Standard Plan',
    price: '₹2500/mo',
    features: ['Gym Access', 'Personal Trainer (2 sessions/mo)', 'Diet Guidance', 'Locker Room']
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    price: '₹4000/mo',
    features: ['Full Gym Access', 'Dedicated Personal Trainer', 'Customized Diet Plan', 'Premium Locker Room', 'Spa Access']
  }
];

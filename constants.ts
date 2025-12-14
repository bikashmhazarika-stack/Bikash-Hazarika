import { ServiceItem, Feature, Testimonial, BlogPost } from './types';

export const LOCATIONS = ["Guwahati", "Jorhat", "Tezpur", "Dibrugarh", "Silchar", "Nagaon", "Tinsukia"];

export const SERVICES: ServiceItem[] = [
  {
    id: 'elder-care',
    title: 'Elder Care',
    category: 'Care Support',
    price: '₹800 / shift',
    rating: 4.9,
    reviewCount: 128,
    description: 'Compassionate companionship and assistance for your loved ones.',
    iconName: 'HeartHandshake',
    imagePrompt: 'MAITRI caregiver in sage green apron gently assisting an elderly Indian lady walking in a sunlit living room with plants. Care, respect, kindness.'
  },
  {
    id: 'child-care',
    title: 'Child Care',
    category: 'Care Support',
    price: '₹600 / shift',
    rating: 4.8,
    reviewCount: 95,
    description: 'Trusted nannies and babysitters for your peace of mind.',
    iconName: 'Baby',
    imagePrompt: 'MAITRI nanny sitting on a rug playing with blocks with a happy Indian toddler. Safe, happy, clean home environment.'
  },
  {
    id: 'housekeeping',
    title: 'Deep Cleaning',
    category: 'Cleaning',
    price: '₹1,499 / unit',
    rating: 4.7,
    reviewCount: 340,
    description: 'Deep cleaning and sanitization by trained professionals.',
    iconName: 'Sparkles',
    imagePrompt: 'MAITRI housekeeping professional in uniform wiping a glass table in a modern Indian apartment. Clean, bright, efficient.'
  },
  {
    id: 'patient-care',
    title: 'Patient Care',
    category: 'Care Support',
    price: '₹1,200 / shift',
    rating: 4.9,
    reviewCount: 64,
    description: 'Specialized bed care and nursing support at home.',
    iconName: 'Stethoscope',
    imagePrompt: 'MAITRI nurse or patient care assistant checking blood pressure of a senior Indian man on a bed. Medical, professional, sterile but warm.'
  },
  {
    id: 'cook',
    title: 'Cook & Kitchen',
    category: 'Household',
    price: '₹4,500 / month',
    rating: 4.6,
    reviewCount: 210,
    description: 'Hygienic home-style cooking tailored to your taste.',
    iconName: 'ChefHat',
    imagePrompt: 'Indian female cook in an apron chopping fresh vegetables in a clean, modular Indian kitchen. Fresh ingredients, hygiene.'
  },
  {
    id: 'ac-repair',
    title: 'AC Repair',
    category: 'Maintenance',
    price: '₹599 / service',
    rating: 4.8,
    reviewCount: 450,
    description: 'Expert servicing, repair, and installation for all brands.',
    iconName: 'Fan',
    imagePrompt: 'Male MAITRI technician on a stepladder cleaning an indoor split AC unit in a living room. Tools, professional, technical.'
  },
  {
    id: 'plumbing',
    title: 'Plumbing',
    category: 'Maintenance',
    price: '₹299 / visit',
    rating: 4.5,
    reviewCount: 180,
    description: 'Quick fixes for leaks, fittings, and installations.',
    iconName: 'Wrench',
    imagePrompt: 'Indian plumber in uniform fixing a sink pipe under a kitchen counter. Focused, tools visible, realistic.'
  },
  {
    id: 'electrical',
    title: 'Electrical',
    category: 'Maintenance',
    price: '₹299 / visit',
    rating: 4.7,
    reviewCount: 225,
    description: 'Safe and certified electricians for home repairs.',
    iconName: 'Zap',
    imagePrompt: 'Electrician in uniform testing a switchboard with a tester in an Indian home. Safety gear, concentrated expression.'
  }
];

export const FEATURES: Feature[] = [
  {
    id: 'verified',
    title: 'Verified Professionals',
    description: 'Background checks and police verification for every partner.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'trained',
    title: 'Skilled & Trained',
    description: 'Rigorous skill-based training and soft-skills certification.',
    iconName: 'Award'
  },
  {
    id: 'transparent',
    title: 'Transparent Pricing',
    description: 'Upfront quotes. No hidden charges or surprise fees.',
    iconName: 'IndianRupee'
  },
  {
    id: 'support',
    title: 'Dedicated Support',
    description: 'We are just a WhatsApp message or call away.',
    iconName: 'Phone'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Anjali Das',
    location: 'Guwahati, Assam',
    text: 'Finding reliable help for my parents was a nightmare until I found MAITRI. The caregiver is so polite and professional.',
    imagePrompt: 'Happy middle-aged Indian woman sitting on a sofa in a modern living room, smiling at camera. Relaxed, content.'
  },
  {
    id: 't2',
    name: 'Rahul Sharma',
    location: 'Dispur',
    text: 'The AC service was prompt and the technician was very respectful of my home. Highly recommended!',
    imagePrompt: 'Young Indian man standing in a clean apartment, giving a thumbs up, blurred background. Casual, satisfied.'
  },
  {
    id: 't3',
    name: 'Priya Gogoi',
    location: 'Jorhat',
    text: 'I love the transparency. I know exactly who is coming and how much I am paying. Great initiative.',
    imagePrompt: 'Indian woman holding a smartphone, looking at it with a smile, standing near a window. Technology, ease of use.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    category: 'Elder Wellness',
    title: '5 Tips for Monsoon Care for Seniors',
    imagePrompt: 'Two elderly Indian men drinking tea on a balcony while it rains outside. Cozy, peaceful.'
  },
  {
    id: 'b2',
    category: 'Home Hygiene',
    title: 'Deep Cleaning: Why it matters post-festival',
    imagePrompt: 'A sparkling clean Indian living room with flowers in a vase. Bright, fresh.'
  },
  {
    id: 'b3',
    category: 'Worker Stories',
    title: 'Meet Sunita: From struggle to dignity',
    imagePrompt: 'Portrait of a confident Indian woman in a MAITRI uniform, smiling against a warm blurred background. Pride, strength.'
  }
];

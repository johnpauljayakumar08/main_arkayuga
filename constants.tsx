
import React from 'react';
import { 
  Calendar, 
  GraduationCap, 
  Users, 
  Car, 
  BarChart3,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import { BusinessDivision, NavigationLink } from './types';

export const COLORS = {
  primary: '#5d1b22', // Deep Maroon
  secondary: '#9b7855', // Muted Gold
};

export const NAV_LINKS: NavigationLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Divisions', href: '#divisions' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const BASE_URL = 'https://arkayuga-ventures.preview.emergentagent.com/';

export const BUSINESS_DIVISIONS: BusinessDivision[] = [
  {
    id: 'events',
    title: 'Arkayuga Events',
    description: 'Transforming visions into unforgettable experiences. We handle corporate launches, luxury weddings, and grand summits with surgical precision.',
    icon: <Calendar className="w-8 h-8" />,
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
    link: BASE_URL,
    tags: ['Planning', 'Logistics', 'Creative']
  },
  {
    id: 'edutech',
    title: 'Arkayuga EduTech',
    description: 'Bridging the gap between traditional learning and modern technology. Empowering the next generation through digital innovation and interactive platforms.',
    icon: <GraduationCap className="w-8 h-8" />,
    imageUrl: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800',
    link: BASE_URL,
    tags: ['E-Learning', 'Training', 'Certification']
  },
  {
    id: 'hr',
    title: 'Arkayuga HR Consultancy',
    description: 'Connecting top-tier talent with world-class organizations. Our human capital strategies drive growth and build sustainable leadership pipelines.',
    icon: <Users className="w-8 h-8" />,
    imageUrl: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=800',
    link: BASE_URL,
    tags: ['Recruitment', 'Strategy', 'Payroll']
  },
  {
    id: 'automotive',
    title: 'Arkayuga Automotive',
    description: 'Pushing the boundaries of mobility. From premium fleet management to cutting-edge automotive retail solutions.',
    icon: <Car className="w-8 h-8" />,
    imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
    link: BASE_URL,
    tags: ['Retail', 'Service', 'Fleet']
  },
  {
    id: 'marketing',
    title: 'Arkayuga Digital Marketing',
    description: 'Amplifying your brand voice in the digital noise. Data-driven campaigns that convert attention into measurable business outcomes.',
    icon: <BarChart3 className="w-8 h-8" />,
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    link: BASE_URL,
    tags: ['SEO', 'Content', 'Analytics']
  },
];

export const CONTACT_INFO = [
  { icon: <Mail className="w-5 h-5" />, text: 'connect@arkayuga.com' },
  { icon: <Phone className="w-5 h-5" />, text: '+1 (555) ARK-AYUGA' },
  { icon: <MapPin className="w-5 h-5" />, text: 'Corporate HQ, Business District, Floor 24' },
];

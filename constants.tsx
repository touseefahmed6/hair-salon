
import React from 'react';
import { Service, Stylist, Review } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    name: 'Precision Haircut',
    price: '$85+',
    duration: '60 min',
    description: 'Expert consultation followed by a tailored cut that enhances your natural features and hair texture.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: 'Balayage Artistry',
    price: '$210+',
    duration: '180 min',
    description: 'Hand-painted highlights for a sun-kissed, natural look with seamless transitions and dimension.',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: 'Silk Press & Treatment',
    price: '$120+',
    duration: '90 min',
    description: 'A deep conditioning treatment followed by a thermal straightening process for incredible shine.',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Scalp Revitalization',
    price: '$65+',
    duration: '45 min',
    description: 'Detoxifying treatment and massage to promote hair health and relaxation.',
    image: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&q=80&w=800'
  }
];

export const STYLISTS: Stylist[] = [
  {
    id: '1',
    name: 'Elena Vance',
    role: 'Creative Director',
    bio: 'With 15 years in luxury hair design, Elena specializes in architectural cuts and editorial styling.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600',
    specialties: ['Editorial Styling', 'Precision Cutting']
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    role: 'Master Colorist',
    bio: 'Marcus is renowned for his innovative color techniques and restorative treatments.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
    specialties: ['Vivid Color', 'Balayage']
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Sarah Jenkins',
    rating: 5,
    text: "The best salon experience I've had. Elena really understood my vision.",
    date: '2 days ago'
  },
  {
    id: '2',
    author: 'David Wu',
    rating: 5,
    text: "Top-tier service and incredible atmosphere. The scalp treatment is a must.",
    date: '1 week ago'
  }
];

export const NAV_LINKS = [
  { name: 'Services', href: '#services' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Our Team', href: '#team' },
  { name: 'AI Consultant', href: '#ai' }
];

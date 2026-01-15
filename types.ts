
export interface Service {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
  image: string;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  specialties: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export enum ModalType {
  BOOKING = 'BOOKING',
  AI_CONSULTANT = 'AI_CONSULTANT',
  NONE = 'NONE'
}

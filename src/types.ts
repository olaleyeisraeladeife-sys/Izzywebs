export type ProjectCategory = 'all' | 'web' | 'mobile' | 'saas' | 'design_system';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  client: string;
  year: string;
  metrics: ProjectMetric[];
  liveUrl?: string;
  githubUrl?: string;
  problem: string;
  solution: string;
  features: string[];
  colorPalette: string[];
  featured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  price: string;
  priceNum: number;
  description: string;
  includes: string[];
  iconName: string;
  popular?: boolean;
}

export interface TimeSlot {
  time: string; // e.g. "09:00 AM"
  available: boolean;
}

export interface DayAvailability {
  dateStr: string; // YYYY-MM-DD
  slots: TimeSlot[];
}

export type BookingStatus = 'confirmed' | 'pending' | 'completed' | 'cancelled';

export interface Booking {
  id: string;
  referenceCode: string;
  serviceId: string;
  serviceTitle: string;
  servicePrice: string;
  serviceDuration: string;
  clientName: string;
  clientEmail: string;
  companyName?: string;
  budgetRange: string;
  timeline: string;
  projectDetails: string;
  meetingPlatform: 'google_meet' | 'zoom' | 'phone';
  dateStr: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "10:00 AM"
  status: BookingStatus;
  createdAt: string;
  estimatorDetails?: {
    projectType: string;
    screens: number;
    features: string[];
    speed: string;
    estimatedCost: string;
    estimatedTimeline: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  text: string;
  rating: number;
  projectTag: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'booking' | 'process' | 'pricing';
}

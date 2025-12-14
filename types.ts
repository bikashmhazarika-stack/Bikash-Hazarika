export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: string;
  price: string;
  rating: number;
  reviewCount: number;
  iconName: string; // Lucide icon name mapping
  imagePrompt: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  imagePrompt: string;
}

export interface BlogPost {
  id: string;
  category: string;
  title: string;
  imagePrompt: string;
}
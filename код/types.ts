export interface DosagePrice {
  id: string;
  dosage: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  subName?: string;
  category: 'weight-loss' | 'anti-aging' | 'energy' | 'all';
  description: string;
  detailedDescription?: string;
  benefits: string[];
  tag: string;
  dosages: DosagePrice[];
  isPopular?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  targetGoal: string;
  rating: number;
  text: string;
  date: string;
}


export interface MenuItem {
  id: string;
  name: string;
  description: string;
  fullDescription: string;
  price: number;
  discountPrice?: number;
  rating: number;
  reviewCount: number;
  category: string;
  image: string;
  ingredients: string[];
}

export interface Review {
  id: string;
  user: string;
  comment: string;
  rating: number;
  date: string;
}

export type ViewState = 'HOME' | 'MENU' | 'DETAILS';

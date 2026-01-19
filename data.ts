
import { MenuItem, Review } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'momo-01',
    name: 'Steamed Chicken Momo',
    description: 'Juicy chicken dumplings served with spicy tomato achar.',
    fullDescription: 'Hand-crafted dumplings filled with minced chicken, ginger, garlic, and Nepali spices. Served with our signature tangy sesame-tomato dipping sauce. A staple of Nepali cuisine made with love in our kitchen.',
    price: 180,
    rating: 4.6,
    reviewCount: 128,
    category: 'Nepali',
    image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&q=80&w=800',
    ingredients: ['Minced Chicken', 'Wheat Flour', 'Ginger-Garlic Paste', 'Onion', 'Szechuan Pepper', 'Tomato Achar']
  },
  {
    id: 'pizza-01',
    name: 'Special Farmhouse Pizza',
    description: 'Freshly baked pizza topped with premium veggies and mozzarella.',
    fullDescription: 'Our signature pizza features a thin, crispy crust topped with rich tomato sauce, farm-fresh capsicum, olives, mushrooms, and a generous layer of melting mozzarella cheese.',
    price: 600,
    discountPrice: 300,
    rating: 4.8,
    reviewCount: 245,
    category: 'International',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    ingredients: ['Italian Flour', 'Mozzarella Cheese', 'Bell Peppers', 'Olives', 'Mushrooms', 'Tomato Purée']
  },
  {
    id: 'burger-01',
    name: 'Classic Everest Burger',
    description: 'Double patty burger with melted cheese and caramelized onions.',
    fullDescription: 'A towering burger featuring two succulent beef/chicken patties, layers of American cheese, crisp lettuce, tomato slices, and caramelized onions, all tucked in a toasted brioche bun.',
    price: 350,
    rating: 4.5,
    reviewCount: 89,
    category: 'Fast Food',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    ingredients: ['Meat Patty', 'Brioche Bun', 'Cheddar Cheese', 'Caramelized Onion', 'Secret Sauce', 'Pickles']
  },
  {
    id: 'chowmin-01',
    name: 'Spicy Veg Chowmin',
    description: 'Stir-fried noodles with seasonal vegetables and oriental spices.',
    fullDescription: 'Traditional street-style stir-fried noodles tossed in a high-heat wok with shredded cabbage, carrots, bell peppers, and a special blend of Nepali-Chinese sauces.',
    price: 250,
    rating: 4.4,
    reviewCount: 156,
    category: 'Nepali-Chinese',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=800',
    ingredients: ['Noodles', 'Mixed Vegetables', 'Soy Sauce', 'Chili Sauce', 'Spring Onion', 'Ginger']
  },
  {
    id: 'pasta-01',
    name: 'Creamy White Sauce Pasta',
    description: 'Italian pasta in a rich cheesy white sauce with garlic bread.',
    fullDescription: 'Penne pasta smothered in a velvety Bechamel sauce, infused with garlic and Parmesan cheese. Topped with fresh herbs and served with a side of crunchy garlic bread.',
    price: 420,
    rating: 4.3,
    reviewCount: 67,
    category: 'Italian',
    image: 'https://images.unsplash.com/photo-1645112481338-358aa4045330?auto=format&fit=crop&q=80&w=800',
    ingredients: ['Penne Pasta', 'Milk & Butter', 'Parmesan Cheese', 'Garlic', 'Oregano', 'Fresh Basil']
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    user: 'Sandeep Sharma',
    comment: 'Best momo in Dharke! The taste is authentic and the staff is very polite.',
    rating: 5,
    date: '2023-10-12'
  },
  {
    id: 'rev-2',
    user: 'Anjali Rai',
    comment: 'Pizza was delicious and worth the price. The 50% discount made it a steal!',
    rating: 5,
    date: '2023-11-05'
  },
  {
    id: 'rev-3',
    user: 'David Miller',
    comment: 'Clean hotel and friendly staff. A perfect pitstop during my travel to Pokhara.',
    rating: 4,
    date: '2024-01-20'
  }
];

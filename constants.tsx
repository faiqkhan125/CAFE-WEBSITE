
import { FoodItem } from './types';

export const COLORS = {
  primary: '#E85B24', // Main Orange
  secondary: '#5A8B5F', // Green for buttons/badges
  bg: '#FDF7F2', // Cream background
  text: '#333333',
  inactiveTab: '#F9E8DF',
  inactiveTabText: '#A65333',
  dark: '#1A1A1A'
};

export const FOOD_ITEMS: FoodItem[] = [
  // Snacks Category
  {
    id: '1',
    name: 'Cheesy Fries',
    price: 7.00,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop',
    category: 'Snacks',
    addons: [
      { name: 'Extra Cheese', price: 1.00 },
      { name: 'Extra Sauce', price: 1.00 },
      { name: 'Garlic Mayo', price: 1.50 },
      { name: 'Nacho Cheese', price: 1.50 },
      { name: 'Extra Fries', price: 2.00 }
    ]
  },
  {
    id: '2',
    name: 'Chicken Nuggets',
    price: 8.00,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=600&auto=format&fit=crop',
    category: 'Snacks'
  },
  {
    id: 's3',
    name: 'Onion Rings',
    price: 6.50,
    image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?q=80&w=600&auto=format&fit=crop',
    category: 'Snacks'
  },
  {
    id: 's4',
    name: 'Spring Rolls',
    price: 5.50,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop',
    category: 'Snacks'
  },
  {
    id: 's5',
    name: 'Garlic Bread',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?q=80&w=600&auto=format&fit=crop',
    category: 'Snacks'
  },

  // Food Category
  {
    id: 'f1',
    name: 'Nasi Lemak Special',
    price: 12.50,
    image: 'https://images.unsplash.com/photo-1619603364937-8d7af41ef206?q=80&w=600&auto=format&fit=crop',
    category: 'Food',
    addons: [
      { name: 'Extra Fried Chicken', price: 4.50 },
      { name: 'Fried Egg', price: 1.50 }
    ]
  },
  {
    id: 'f2',
    name: 'Mee Goreng Mamak',
    price: 9.50,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=600&auto=format&fit=crop',
    category: 'Food'
  },
  {
    id: 'f3',
    name: 'Chicken Chop Rice',
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1632778149975-44517156ef4e?q=80&w=600&auto=format&fit=crop',
    category: 'Food'
  },
  {
    id: 'f4',
    name: 'Beef Burger',
    price: 13.50,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop',
    category: 'Food'
  },
  {
    id: 'f5',
    name: 'Fish and Chips',
    price: 16.50,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=600&auto=format&fit=crop',
    category: 'Food'
  },

  // Drinks Category
  {
    id: '3',
    name: 'Iced Latte',
    price: 8.00,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=600&auto=format&fit=crop',
    category: 'Drinks'
  },
  {
    id: '4',
    name: 'Iced Lemon Tea',
    price: 5.00,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=600&auto=format&fit=crop',
    category: 'Drinks'
  },
  {
    id: 'd3',
    name: 'Teh Tarik Ice',
    price: 4.00,
    image: 'https://images.unsplash.com/photo-1594631252845-29fc4586c567?q=80&w=600&auto=format&fit=crop',
    category: 'Drinks'
  },
  {
    id: 'd4',
    name: 'Milo Ice',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1626305609432-8df21b6140cc?q=80&w=600&auto=format&fit=crop',
    category: 'Drinks'
  },
  {
    id: 'd5',
    name: 'Orange Juice',
    price: 6.00,
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=600&auto=format&fit=crop',
    category: 'Drinks'
  }
];

export const CAFE_DETAILS = {
  name: 'SR Cafe',
  address: 'Kolej Tan Sri Mustafaa Babjee, Universiti Putra Malaysia (UPM), 43400 Seri Kembangan, Selangor',
  hours: '24 Hours',
  phone: '+601 8269 8144',
  halal: 'Muslim-friendly'
};

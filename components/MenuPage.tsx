
import React, { useState } from 'react';
import { Page, FoodItem, CartItem } from '../types';
import { COLORS, FOOD_ITEMS, CAFE_DETAILS } from '../constants';
import { Menu, Share2, UtensilsCrossed, UserCircle, ShoppingCart, CheckCircle2, Search } from 'lucide-react';
import Logo from './Logo';

interface MenuPageProps {
  setCurrentPage: (page: Page) => void;
  onSelectItem: (item: FoodItem) => void;
  onAddToCart: (cartItem: CartItem) => void;
  cartCount: number;
  cartTotal: number;
  onOpenDrawer: () => void;
}

const MenuPage: React.FC<MenuPageProps> = ({ setCurrentPage, onSelectItem, onAddToCart, cartCount, cartTotal, onOpenDrawer }) => {
  const [activeCategory, setActiveCategory] = useState('Snacks');

  const filteredItems = FOOD_ITEMS.filter(item => item.category === activeCategory);

  const handleQuickAdd = (e: React.MouseEvent, item: FoodItem) => {
    e.stopPropagation();
    onAddToCart({
      id: Date.now().toString() + Math.random(),
      item,
      quantity: 1,
      selectedAddons: [],
    });
  };

  return (
    <div className="relative min-h-full flex flex-col pb-32 bg-[#FDF7F2]">
      {/* Header with Dark Background - Matching Page 1 Screenshot */}
      <div 
        className="h-60 w-full relative"
        style={{ 
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}
      >
        <div className="absolute top-8 right-6 p-2 bg-white rounded-full text-gray-800 cursor-pointer shadow-lg active:scale-95 transition-all z-20" onClick={onOpenDrawer}>
          <Menu size={24} />
        </div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
          <Logo className="h-32 w-auto" />
          <div 
            className="mt-2 inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-white text-xs font-bold shadow-md"
            style={{ backgroundColor: COLORS.secondary }}
          >
            <CheckCircle2 size={12} />
            Open now
          </div>
        </div>
      </div>

      {/* Info Tabs Section */}
      <div className="px-6 -mt-8 relative z-10">
        <div className="bg-white rounded-t-[2.5rem] p-6 shadow-sm flex flex-col border-b border-gray-50">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-black text-gray-800">{CAFE_DETAILS.name}</h1>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Share2 size={20} className="text-gray-400" />
            </button>
          </div>

          <div className="flex gap-4 mb-8">
            <button 
              className="flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 font-black transition-all shadow-lg active:scale-95"
              style={{ backgroundColor: COLORS.primary, color: 'white' }}
            >
              <UtensilsCrossed size={18} />
              Menu
            </button>
            <button 
              onClick={() => setCurrentPage(Page.INFO)}
              className="flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 font-black transition-all bg-[#F9E8DF] text-[#A65333] active:scale-95"
            >
              <UserCircle size={18} />
              Info
            </button>
          </div>

          {/* Category Tabs & Search - Matching Page 2 Screenshot */}
          <div className="flex items-center justify-between">
            <div className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth">
              {['Snacks', 'Food', 'Drinks'].map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-sm font-black pb-2 transition-all whitespace-nowrap ${activeCategory === cat ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-400'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="bg-gray-100 p-2.5 rounded-xl text-gray-400 cursor-pointer hover:bg-gray-200 transition-colors">
              <Search size={20} />
            </div>
          </div>
        </div>

        {/* Food List */}
        <div className="mt-6">
          <h2 className="text-2xl font-black text-gray-800 mb-6">{activeCategory}</h2>
          <div className="grid grid-cols-2 gap-5">
            {filteredItems.map((item) => (
              <div 
                key={item.id} 
                onClick={() => onSelectItem(item)}
                className="bg-white rounded-[2rem] shadow-md hover:shadow-xl overflow-hidden flex flex-col cursor-pointer transition-all active:scale-95 border border-gray-50"
              >
                <img src={item.image} alt={item.name} className="h-36 w-full object-cover" />
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-black text-gray-800 mb-1 leading-tight">{item.name}</h3>
                    <p className="text-xs text-gray-400 font-bold">RM{item.price.toFixed(2)}</p>
                  </div>
                  <button 
                    onClick={(e) => handleQuickAdd(e, item)}
                    className="mt-4 w-full py-2.5 rounded-xl text-white text-xs font-black shadow-md hover:brightness-110 active:scale-95 transition-all"
                    style={{ backgroundColor: COLORS.primary }}
                  >
                    + Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Bar - Matching Page 1/2 Screenshot */}
      {cartCount > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-[380px] z-50" onClick={() => setCurrentPage(Page.CART)}>
          <div className="bg-[#1A1A1A] text-white px-6 py-4 rounded-[1.8rem] flex justify-between items-center shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)] active:scale-95 transition-all cursor-pointer">
            <div className="flex items-center gap-3">
              <ShoppingCart size={22} className="text-orange-500" />
              <span className="font-black text-lg tracking-tight">Cart</span>
            </div>
            <div className="text-sm font-bold bg-gray-800 px-4 py-1.5 rounded-xl border border-gray-700">
              {cartCount} {cartCount === 1 ? 'Item' : 'Items'}
            </div>
            <div className="font-black text-lg">
              RM{cartTotal.toFixed(2)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuPage;

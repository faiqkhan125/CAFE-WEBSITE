
import React, { useState } from 'react';
import { Page, FoodItem, Addon, CartItem } from '../types';
import { COLORS } from '../constants';
import { ArrowLeft, Minus, Plus } from 'lucide-react';

interface FoodDetailPageProps {
  item: FoodItem;
  setCurrentPage: (page: Page) => void;
  onAddToCart: (cartItem: CartItem) => void;
}

const FoodDetailPage: React.FC<FoodDetailPageProps> = ({ item, setCurrentPage, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState<Addon[]>([]);
  const [remark, setRemark] = useState('');

  const toggleAddon = (addon: Addon) => {
    if (selectedAddons.find(a => a.name === addon.name)) {
      setSelectedAddons(selectedAddons.filter(a => a.name !== addon.name));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const totalAddonPrice = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const finalPrice = (item.price + totalAddonPrice) * quantity;

  return (
    <div className="flex flex-col min-h-full bg-white font-['Inter',sans-serif]">
      {/* Header Image */}
      <div className="relative h-72">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        <button 
          onClick={() => setCurrentPage(Page.MENU)}
          className="absolute top-10 left-6 p-2 bg-white rounded-full shadow-lg"
        >
          <ArrowLeft size={20} />
        </button>
      </div>

      {/* Details Card */}
      <div className="flex-1 bg-white -mt-8 rounded-t-[2.5rem] p-6 relative shadow-lg">
        <h1 className="text-2xl font-black text-center text-gray-800 mb-2">{item.name}</h1>
        <p className="text-xl font-black text-center text-green-700 mb-8">RM{item.price.toFixed(2)}</p>

        {/* Add-ons */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4 border-l-4 border-orange-500 pl-3">Add-ons</h2>
          <div className="space-y-4">
            {item.addons?.map(addon => (
              <div key={addon.name} className="flex justify-between items-center p-3 rounded-xl bg-gray-50 border border-transparent hover:border-orange-200 transition-all cursor-pointer" onClick={() => toggleAddon(addon)}>
                <div className="flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    checked={!!selectedAddons.find(a => a.name === addon.name)}
                    onChange={() => {}}
                    className="w-5 h-5 accent-orange-500 rounded-md"
                  />
                  <span className="text-sm font-bold text-gray-700">{addon.name}</span>
                </div>
                <span className="text-sm font-bold text-gray-500">RM {addon.price.toFixed(2)}</span>
              </div>
            )) || <p className="text-gray-400 italic text-sm">No add-ons available for this item.</p>}
          </div>
        </div>

        {/* Remark */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-3 border-l-4 border-orange-500 pl-3">Remark</h2>
          <textarea 
            placeholder="Add a note (e.g. less spicy)"
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
            className="w-full h-24 p-4 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-200 text-sm font-medium resize-none"
          />
        </div>

        {/* Quantity */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-lg font-bold text-gray-800">Quantity</h2>
          <div className="flex items-center gap-6 bg-gray-100 rounded-full px-4 py-2 shadow-inner">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-gray-400"><Minus size={18} /></button>
            <span className="text-lg font-black text-gray-800 w-6 text-center">{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} className="text-orange-500"><Plus size={18} /></button>
          </div>
        </div>

        {/* Submit */}
        <button 
          onClick={() => onAddToCart({ id: Date.now().toString(), item, quantity, selectedAddons, remark })}
          className="w-full py-4 rounded-2xl text-white font-black text-lg shadow-xl active:scale-95 transition-all mb-4"
          style={{ backgroundColor: COLORS.primary }}
        >
          🛒 Add to Cart - RM{finalPrice.toFixed(2)}
        </button>
      </div>
    </div>
  );
};

export default FoodDetailPage;

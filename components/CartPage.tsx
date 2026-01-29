
import React, { useState } from 'react';
import { Page, CartItem } from '../types';
import { COLORS } from '../constants';
import { ArrowLeft, Menu, Minus, Plus, Trash2 } from 'lucide-react';

interface CartPageProps {
  cart: CartItem[];
  setCurrentPage: (page: Page) => void;
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  total: number;
}

const CartPage: React.FC<CartPageProps> = ({ cart, setCurrentPage, onUpdateQuantity, onRemoveItem, total }) => {
  const [orderType, setOrderType] = useState<'Pickup' | 'Delivery'>('Pickup');

  const subtotal = total;
  const deliveryFee = orderType === 'Delivery' ? 2.50 : 0;
  const sst = subtotal * 0.06;
  const finalTotal = subtotal + deliveryFee + sst;

  return (
    <div className="min-h-full bg-[#FDF7F2] flex flex-col font-['Inter',sans-serif]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 flex justify-between items-center sticky top-0 z-20 shadow-sm">
        <button onClick={() => setCurrentPage(Page.MENU)} className="p-2 bg-gray-100 rounded-full">
          <ArrowLeft size={20} />
        </button>
        <span className="text-xl font-black text-gray-800">CART</span>
        <button className="p-2"><Menu size={24} /></button>
      </div>

      <div className="flex-1 p-6 space-y-6">
        {/* Order Type Toggle */}
        <div className="bg-white p-2 rounded-2xl shadow-sm flex gap-2">
          <button 
            onClick={() => setOrderType('Pickup')}
            className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-bold transition-all ${orderType === 'Pickup' ? 'bg-orange-600 text-white shadow-md' : 'text-gray-400'}`}
          >
            🍽️ Pickup
          </button>
          <button 
            onClick={() => setOrderType('Delivery')}
            className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-bold transition-all ${orderType === 'Delivery' ? 'bg-orange-600 text-white shadow-md' : 'text-gray-400'}`}
          >
            🚚 Delivery
          </button>
        </div>

        {/* Order Summary List */}
        <div className="bg-white rounded-[2.5rem] p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-6 border-l-4 border-orange-500 pl-3">Order Summary</h2>
          {cart.length === 0 ? (
            <div className="py-10 text-center text-gray-400 font-medium">Your cart is empty</div>
          ) : (
            <div className="space-y-8">
              {cart.map((item, idx) => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.item.image} className="w-20 h-20 rounded-2xl object-cover" />
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="font-bold text-gray-800">{item.item.name}</span>
                      <span className="font-bold text-gray-600">RM{item.item.price.toFixed(2)}</span>
                    </div>
                    {item.selectedAddons.map(a => (
                      <div key={a.name} className="flex justify-between text-xs text-gray-400 font-bold">
                        <span>+ {a.name}</span>
                        <span>RM{a.price.toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="mt-3 flex justify-between items-center">
                       <div className="flex items-center gap-4 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
                          <button onClick={() => onUpdateQuantity(idx, -1)} className="text-orange-500"><Minus size={14}/></button>
                          <span className="font-black text-sm">{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(idx, 1)} className="text-orange-500"><Plus size={14}/></button>
                       </div>
                       <button onClick={() => onRemoveItem(idx)} className="text-gray-300"><Trash2 size={18}/></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pricing Details */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm space-y-4">
          <div className="flex justify-between text-sm font-bold">
            <span className="text-gray-400">Subtotal</span>
            <span className="text-gray-800">RM{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm font-bold">
            <span className="text-gray-400">Delivery Fee</span>
            <span className="text-green-600">{deliveryFee === 0 ? 'Free' : `RM${deliveryFee.toFixed(2)}`}</span>
          </div>
          <div className="flex justify-between text-sm font-bold">
            <span className="text-gray-400">SST (6%)</span>
            <span className="text-gray-800">RM{sst.toFixed(2)}</span>
          </div>
          <hr className="border-gray-50" />
          <div className="flex justify-between text-lg font-black">
            <span className="text-gray-800">Total</span>
            <span className="text-orange-600">RM{finalTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Checkout Button */}
        <button 
          onClick={() => cart.length > 0 && setCurrentPage(Page.CHECKOUT)}
          disabled={cart.length === 0}
          className="w-full py-4 rounded-2xl text-white font-black text-lg shadow-xl active:scale-95 transition-all mb-8 bg-orange-600 disabled:opacity-50"
        >
          Checkout • RM{finalTotal.toFixed(2)}
        </button>
      </div>
    </div>
  );
};

export default CartPage;

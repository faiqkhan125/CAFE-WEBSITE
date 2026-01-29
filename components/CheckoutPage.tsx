
import React, { useState } from 'react';
import { Page, CartItem } from '../types';
import { COLORS } from '../constants';
import { ArrowLeft, MapPin, ChevronDown, CreditCard } from 'lucide-react';

interface CheckoutPageProps {
  cart: CartItem[];
  total: number;
  setCurrentPage: (page: Page) => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ cart, total, setCurrentPage }) => {
  const [deliveryLocation, setDeliveryLocation] = useState('Hospital A');
  const [dropoffPoint, setDropoffPoint] = useState('Main Lobby');

  const subtotal = total;
  const deliveryFee = 0; // Matching screenshot "Free"
  const sst = subtotal * 0.06;
  const finalTotal = subtotal + deliveryFee + sst;

  return (
    <div className="min-h-full bg-[#FDF7F2] flex flex-col font-['Inter',sans-serif]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 flex items-center justify-between sticky top-0 z-20 shadow-sm">
        <button onClick={() => setCurrentPage(Page.CART)} className="p-2 bg-gray-100 rounded-full"><ArrowLeft size={20}/></button>
        <span className="text-xl font-black text-gray-800">Checkout</span>
        <div className="w-10"></div>
      </div>

      <div className="p-6 space-y-6 flex-1">
        {/* Customer Info (Read-only for demo) */}
        <Section title="Customer Info">
           <div className="space-y-4">
              <div className="text-xs font-black text-gray-400 uppercase">Full Name</div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 font-bold text-gray-800">John Lee</div>
              <div className="text-xs font-black text-gray-400 uppercase">Contact Number</div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 font-bold text-gray-800">+60 123456789</div>
           </div>
        </Section>

        {/* Order Type Display */}
        <div className="bg-white rounded-2xl p-2 shadow-sm flex gap-2">
            <div className="flex-1 py-3 bg-white text-gray-400 rounded-xl flex items-center justify-center gap-2 font-bold opacity-50">🍽️ Pickup</div>
            <div className="flex-1 py-3 bg-orange-600 text-white rounded-xl flex items-center justify-center gap-2 font-bold shadow-md">🚚 Delivery</div>
        </div>

        {/* Delivery Details */}
        <Section title="Delivery Info">
           <div className="space-y-4">
              <div className="text-xs font-black text-orange-500 uppercase flex items-center gap-2"><MapPin size={12}/> Delivery Location *</div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex justify-between items-center cursor-pointer">
                 <span className="font-bold text-gray-800">{deliveryLocation}</span>
                 <ChevronDown size={18} className="text-gray-400" />
              </div>
              <div className="text-xs font-black text-orange-500 uppercase flex items-center gap-2"><MapPin size={12}/> Drop-off Point *</div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex justify-between items-center cursor-pointer">
                 <span className="font-bold text-gray-800">{dropoffPoint}</span>
                 <ChevronDown size={18} className="text-gray-400" />
              </div>
           </div>
        </Section>

        {/* Order Summary */}
        <Section title="Order Summary" action={<button className="text-orange-600 text-xs font-black uppercase">Edit Cart</button>}>
           <div className="space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.item.image} className="w-14 h-14 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-gray-800 text-sm">{item.item.name}</span>
                      <span className="font-bold text-gray-600 text-sm">RM{item.item.price.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between mt-1">
                       <span className="text-xs font-bold text-gray-400">Qty: {item.quantity}</span>
                    </div>
                  </div>
                </div>
              ))}
              <hr className="border-gray-50" />
              <SummaryRow label="Subtotal" value={`RM${subtotal.toFixed(2)}`} />
              <SummaryRow label="Delivery Fee" value="Free" color="text-green-600" />
              <SummaryRow label="SST (6%)" value={`RM${sst.toFixed(2)}`} />
              <div className="flex justify-between text-lg font-black pt-2">
                <span className="text-gray-800">Total</span>
                <span className="text-orange-600">RM{finalTotal.toFixed(2)}</span>
              </div>
           </div>
        </Section>

        {/* Payment Method */}
        <Section title="Payment Method">
           <div className="bg-white border-2 border-orange-500 p-5 rounded-2xl flex items-center justify-between shadow-inner">
              <div className="flex items-center gap-4">
                 <div className="p-2 bg-orange-100 rounded-lg text-orange-600"><CreditCard size={20}/></div>
                 <span className="font-black text-gray-800">FPX Online Banking</span>
              </div>
              <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center">
                 <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
              </div>
           </div>
        </Section>

        {/* Action */}
        <button 
          onClick={() => setCurrentPage(Page.QR_PAY)}
          className="w-full py-4 bg-orange-600 text-white font-black text-lg rounded-2xl shadow-xl active:scale-95 transition-all mb-10"
        >
          Place Order • RM{finalTotal.toFixed(2)}
        </button>
      </div>
    </div>
  );
};

const Section = ({ title, children, action }: any) => (
  <div className="bg-white rounded-[2rem] p-6 shadow-sm">
     <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-gray-800 border-l-4 border-orange-500 pl-3">{title}</h2>
        {action}
     </div>
     {children}
  </div>
);

const SummaryRow = ({ label, value, color = "text-gray-800" }: any) => (
  <div className="flex justify-between text-sm font-bold">
    <span className="text-gray-400">{label}</span>
    <span className={color}>{value}</span>
  </div>
);

export default CheckoutPage;

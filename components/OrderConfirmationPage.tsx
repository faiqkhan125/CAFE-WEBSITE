
import React from 'react';
import { Page } from '../types';
import { COLORS } from '../constants';
import { CheckCircle2, Navigation, ShoppingBag, Clock, Info } from 'lucide-react';

interface OrderConfirmationPageProps {
  total: number;
  setCurrentPage: (page: Page) => void;
}

const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({ total, setCurrentPage }) => {
  return (
    <div className="min-h-full bg-[#FDF7F2] flex flex-col font-['Inter',sans-serif]">
      <div className="flex-1 p-8 flex flex-col items-center pt-16">
         {/* Top Icon */}
         <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 shadow-lg">
            <CheckCircle2 size={40} />
         </div>

         <h1 className="text-3xl font-black text-gray-800 mb-2">Order Confirmed</h1>
         <p className="text-sm text-gray-400 font-bold mb-10 text-center max-w-[280px] leading-relaxed">
           Thank you. Your order has been successfully placed.
         </p>

         {/* Order Details Card */}
         <div className="w-full bg-white rounded-[2.5rem] p-6 shadow-sm space-y-6 mb-6">
            <div className="flex items-center justify-between pb-4 border-b border-gray-50">
               <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-50 text-green-600 rounded-lg"><CheckCircle2 size={16}/></div>
                  <div>
                     <div className="text-sm font-black text-gray-800">#SR-20250126-014</div>
                     <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Tue, Jan 26, 2025 9:50 AM</div>
                  </div>
               </div>
            </div>

            {/* Status Steps */}
            <div className="space-y-6 relative">
               <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gray-100"></div>
               <StatusStep active icon={<CheckCircle2 size={12}/>} label="Confirmed" />
               <StatusStep icon={<div className="w-1 h-1 bg-gray-300 rounded-full"></div>} label="Preparing" inactive />
               <StatusStep icon={<div className="w-1 h-1 bg-gray-300 rounded-full"></div>} label="On the Way" inactive />
               <StatusStep icon={<div className="w-1 h-1 bg-gray-300 rounded-full"></div>} label="Delivered" inactive />
            </div>
         </div>

         {/* Delivery Info */}
         <div className="w-full bg-white rounded-[2rem] p-6 shadow-sm space-y-6 mb-6">
            <div className="flex items-center gap-3 border-l-4 border-orange-500 pl-3">
               <Navigation size={18} className="text-orange-500" />
               <h2 className="text-lg font-bold text-gray-800">Delivery Details</h2>
            </div>
            <div className="space-y-4">
               <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-orange-500" size={16} />
                  <span className="text-sm font-bold text-gray-600">Main Lobby Only</span>
               </div>
               <div className="flex items-center gap-3 ml-7">
                  <span className="text-sm font-bold text-gray-800">Hospital A - Main Lobby</span>
               </div>
               <div className="flex items-center gap-3">
                  <Clock className="text-green-600" size={16} />
                  <span className="text-sm font-bold text-green-600">Estimated arrival: 25 - 35 minutes</span>
               </div>
            </div>
            <div className="bg-orange-50 p-4 rounded-2xl flex gap-3 border border-orange-100">
               <Info className="text-orange-600 flex-shrink-0" size={18} />
               <p className="text-[10px] text-orange-800 font-bold leading-relaxed">Please wait at the main lobby. Our rider will contact you upon arrival.</p>
            </div>
         </div>

         {/* Order Summary Link */}
         <button 
           onClick={() => setCurrentPage(Page.ORDER_STATUS)}
           className="w-full bg-white p-5 rounded-2xl flex justify-between items-center shadow-sm border border-gray-100 active:scale-95 transition-all"
         >
            <div className="flex items-center gap-3">
               <ShoppingBag size={20} className="text-gray-400" />
               <span className="font-bold text-gray-800">Order Summary</span>
            </div>
            <span className="font-black text-orange-600">RM{total.toFixed(2)} ›</span>
         </button>

         <button 
           onClick={() => setCurrentPage(Page.MENU)}
           className="mt-10 text-orange-600 font-black uppercase tracking-widest text-xs border-b-2 border-orange-600 pb-1"
         >
           Back to Home
         </button>
      </div>
    </div>
  );
};

const StatusStep = ({ icon, label, active, inactive }: any) => (
  <div className="flex items-center gap-4 relative z-10">
    <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors ${active ? 'bg-orange-500 border-orange-500 text-white' : 'bg-white border-gray-200 text-gray-400'} ${inactive ? 'opacity-30' : ''}`}>
       {icon}
    </div>
    <span className={`text-sm font-black ${active ? 'text-gray-800' : 'text-gray-400'} ${inactive ? 'opacity-30' : ''}`}>{label}</span>
  </div>
);

export default OrderConfirmationPage;

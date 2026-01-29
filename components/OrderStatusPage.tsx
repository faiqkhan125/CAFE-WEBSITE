
import React from 'react';
import { Page } from '../types';
import { COLORS } from '../constants';
import { ArrowLeft, CheckCircle2, Clock, Navigation, ShoppingBag } from 'lucide-react';

const OrderStatusPage: React.FC<{ setCurrentPage: (p: Page) => void }> = ({ setCurrentPage }) => {
  return (
    <div className="min-h-full bg-[#FDF7F2] flex flex-col font-['Inter',sans-serif]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 flex items-center justify-between shadow-sm">
        <button onClick={() => setCurrentPage(Page.ORDER_CONFIRMATION)} className="p-2 bg-gray-100 rounded-full"><ArrowLeft size={20}/></button>
        <span className="text-xl font-black text-gray-800">Order Status</span>
        <div className="w-10"></div>
      </div>

      <div className="p-6 space-y-6 flex-1 overflow-y-auto no-scrollbar pb-10">
        {/* Summary Card */}
        <div className="bg-white rounded-[2rem] p-8 shadow-sm text-center space-y-2 border border-gray-50">
           <div className="text-lg font-black text-gray-800">#SR-20250118-002</div>
           <div className="text-sm font-bold text-gray-400">Total: RM 22.50</div>
           
           <div className="flex flex-wrap justify-center gap-4 pt-6 border-t border-gray-50 mt-6">
              <div className="flex items-center gap-2">
                 <div className="px-2 py-0.5 bg-pink-50 text-pink-600 rounded text-[10px] font-black">QR Pay</div>
              </div>
              <div className="text-[10px] font-black text-gray-400 uppercase flex items-center gap-2">
                 <Clock size={12}/> Order Date: January 18, 2025, 6:32 PM
              </div>
           </div>
           <div className="text-[10px] font-black text-gray-400 uppercase flex items-center justify-center gap-2 pt-2">
              <Navigation size={12} className="text-orange-500"/> Pickup from: Main Lobby
           </div>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-[2rem] p-8 shadow-sm space-y-10 relative border border-gray-50">
           <div className="absolute left-[47px] top-10 bottom-10 w-1 bg-green-700"></div>
           <TimelineItem active icon={<CheckCircle2 size={16}/>} label="Confirmed" time="January 18, 2025, 6:32 PM" />
           <TimelineItem active icon={<CheckCircle2 size={16}/>} label="Preparing" time="January 18, 2025, 6:45 PM" />
           <TimelineItem active icon={<CheckCircle2 size={16}/>} label="On the Way" time="January 18, 2025, 7:05 PM" />
           <TimelineItem active icon={<CheckCircle2 size={16}/>} label="Delivered" time="January 18, 2025, 7:20 PM" />
        </div>

        {/* Breakdown Card */}
        <div className="bg-white rounded-[2rem] p-8 shadow-sm space-y-6 border border-gray-50">
           <h2 className="text-lg font-black text-gray-800 border-l-4 border-orange-500 pl-3">Order Summary</h2>
           <div className="space-y-4">
              <div className="flex justify-between items-center text-sm font-bold">
                 <span className="text-gray-800">1x Chicken Rice</span>
                 <span className="text-gray-600">RM 20.00</span>
              </div>
              <hr className="border-gray-50" />
              <Row label="Subtotal" value="RM 20.00" />
              <Row label="Service & Delivery Fee" value="RM 2.50" />
              <div className="flex justify-between text-lg font-black pt-2">
                 <span className="text-gray-800">Total</span>
                 <span className="text-orange-600">RM 22.50</span>
              </div>
           </div>
        </div>

        <button 
          onClick={() => setCurrentPage(Page.ORDER_HISTORY)}
          className="w-full py-5 bg-[#F9E8DF] text-[#A65333] font-black rounded-2xl shadow-sm active:scale-95 transition-all"
        >
          Back to Orders
        </button>
      </div>
    </div>
  );
};

const TimelineItem = ({ active, icon, label, time }: any) => (
  <div className="flex items-center gap-8 relative z-10">
     <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 transition-all ${active ? 'bg-green-700 border-green-50 text-white shadow-lg' : 'bg-white border-gray-100 text-gray-300'}`}>
        {icon}
     </div>
     <div className="flex flex-col">
        <span className={`text-lg font-black ${active ? 'text-gray-800' : 'text-gray-300'}`}>{label}</span>
        <span className="text-[10px] font-bold text-gray-400">{time}</span>
     </div>
  </div>
);

const Row = ({ label, value }: any) => (
  <div className="flex justify-between text-sm font-bold">
    <span className="text-gray-400">{label}</span>
    <span className="text-gray-800">{value}</span>
  </div>
);

export default OrderStatusPage;

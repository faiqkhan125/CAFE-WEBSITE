
import React, { useState } from 'react';
import { Page } from '../types';
import { COLORS } from '../constants';
import { ArrowLeft, CheckCircle2, XCircle, ShoppingBag, CreditCard } from 'lucide-react';

const DUMMY_ORDERS = [
  { id: '#SR-20250118-002', date: 'January 18, 2025, 6:32 PM', total: 22.50, status: 'Completed', method: 'QR Pay' },
  { id: '#SR-20250116-017', date: 'January 16, 2025, 2:44 PM', total: 18.02, status: 'Completed', method: 'QR Pay' },
  { id: '#SR-20250114-009', date: 'January 14, 2025, 1:20 PM', total: 21.50, status: 'Completed', method: 'FPX' },
  { id: '#SR-20250112-003', date: 'January 12, 2025, 11:01 AM', total: 15.00, status: 'Completed', method: 'Cash' },
  { id: '#SR-20250104-006', date: 'January 4, 2025, 5:45 PM', total: 27.10, status: 'Canceled', method: 'QR Pay' },
];

const OrderHistoryPage: React.FC<{ setCurrentPage: (p: Page) => void }> = ({ setCurrentPage }) => {
  const [activeTab, setActiveTab] = useState('Past');

  return (
    <div className="min-h-full bg-[#FDF7F2] flex flex-col font-['Inter',sans-serif]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 flex items-center justify-between shadow-sm">
        <button onClick={() => setCurrentPage(Page.MENU)} className="p-2 bg-gray-100 rounded-full"><ArrowLeft size={20}/></button>
        <span className="text-xl font-black text-gray-800">Order History</span>
        <div className="w-10"></div>
      </div>

      <div className="p-6 space-y-6 flex-1 overflow-y-auto no-scrollbar">
        {/* Tabs */}
        <div className="flex border-b border-gray-100">
           {['Current Orders', 'Past Orders'].map(tab => (
             <button 
               key={tab}
               onClick={() => setActiveTab(tab.includes('Current') ? 'Current' : 'Past')}
               className={`flex-1 py-4 text-sm font-black transition-all ${activeTab === (tab.includes('Current') ? 'Current' : 'Past') ? 'text-gray-800 border-b-2 border-orange-600' : 'text-gray-400'}`}
             >
               {tab}
             </button>
           ))}
        </div>

        {/* Order List */}
        <div className="space-y-4">
           {DUMMY_ORDERS.map(order => (
             <div key={order.id} className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-50 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                   <div>
                      <div className="text-sm font-black text-gray-800 mb-1">{order.id}</div>
                      <div className="text-[10px] font-bold text-gray-400 flex items-center gap-2"><ShoppingBag size={10}/> {order.date}</div>
                   </div>
                   <div className={`px-4 py-1.5 rounded-full text-[10px] font-black ${order.status === 'Completed' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                      {order.status}
                   </div>
                </div>

                <div className="space-y-2 pt-2">
                   <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded text-[10px] font-black uppercase ${order.method === 'QR Pay' ? 'bg-pink-50 text-pink-600' : 'bg-blue-50 text-blue-600'}`}>
                         {order.method}
                      </div>
                      <div className="text-xs font-black text-gray-700">RM{order.total.toFixed(2)}</div>
                   </div>
                </div>
             </div>
           ))}
           <div className="py-10 text-center text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">End of list</div>
        </div>
      </div>
    </div>
  );
};

export default OrderHistoryPage;

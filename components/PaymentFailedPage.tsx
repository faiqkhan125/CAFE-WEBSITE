
import React from 'react';
import { Page } from '../types';
import { COLORS } from '../constants';
import { XCircle, ArrowLeft } from 'lucide-react';

const PaymentFailedPage: React.FC<{ setCurrentPage: (p: Page) => void }> = ({ setCurrentPage }) => {
  return (
    <div className="min-h-full bg-white flex flex-col items-center justify-center p-10 font-['Inter',sans-serif]">
       <div className="w-24 h-24 bg-red-100 text-red-600 rounded-full flex items-center justify-center shadow-xl mb-12 animate-pulse">
          <XCircle size={48} />
       </div>

       <div className="text-center space-y-4 mb-10">
          <h1 className="text-3xl font-black text-gray-800">Payment Unsuccessful</h1>
          <p className="text-sm text-gray-400 font-bold leading-relaxed max-w-[280px] mx-auto">
            Your payment was not completed or not verified.
          </p>
       </div>

       <div className="w-full bg-[#FDF7F2] rounded-[2.5rem] p-8 space-y-6 border border-orange-50 mb-10">
          <div className="flex justify-between text-sm font-bold">
             <span className="text-gray-400">Order ID</span>
             <span className="text-gray-800">#SR-20250126-014</span>
          </div>
          <div className="flex justify-between text-sm font-bold">
             <span className="text-gray-400">Amount</span>
             <span className="text-red-600">RM 18.02</span>
          </div>
          <hr className="border-gray-100" />
          <div className="flex justify-between text-sm font-bold">
             <span className="text-gray-400">Payment Method</span>
             <span className="text-gray-800">QR Pay / Transfer</span>
          </div>
       </div>

       <button 
         onClick={() => setCurrentPage(Page.CART)}
         className="w-full py-5 bg-[#F9E8DF] text-[#A65333] font-black text-lg rounded-2xl shadow-sm active:scale-95 transition-all mb-8"
       >
         Back to Cart
       </button>

       <p className="text-[10px] text-gray-300 font-black text-center max-w-[240px] uppercase tracking-widest leading-relaxed">
         If money was deducted, it may take 1 - 3 working days to be refunded.
       </p>
    </div>
  );
};

export default PaymentFailedPage;

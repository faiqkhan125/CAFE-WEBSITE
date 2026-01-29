
import React, { useState } from 'react';
import { Page } from '../types';
import { COLORS } from '../constants';
import { ArrowLeft, Copy, Upload, Check } from 'lucide-react';

interface QRPayPageProps {
  total: number;
  setCurrentPage: (page: Page) => void;
}

const QRPayPage: React.FC<QRPayPageProps> = ({ total, setCurrentPage }) => {
  const [receiptUploaded, setReceiptUploaded] = useState(false);

  return (
    <div className="min-h-full bg-[#FDF7F2] flex flex-col font-['Inter',sans-serif]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 flex items-center justify-between shadow-sm">
        <button onClick={() => setCurrentPage(Page.CHECKOUT)} className="p-2 bg-gray-100 rounded-full"><ArrowLeft size={20}/></button>
        <span className="text-xl font-black text-gray-800">Payment</span>
        <div className="w-10"></div>
      </div>

      <div className="p-6 space-y-6 flex-1 overflow-y-auto no-scrollbar">
        <div className="text-center space-y-2">
           <h1 className="text-2xl font-black text-gray-800">Complete Your Payment</h1>
           <p className="text-sm text-gray-400 font-bold max-w-[280px] mx-auto leading-relaxed">Please complete your payment of RM{total.toFixed(2)} using the QR code or bank transfer below.</p>
        </div>

        {/* Order Card */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 space-y-4">
           <div className="flex justify-between text-sm font-bold">
              <span className="text-gray-400">Order ID</span>
              <span className="text-gray-800">#SR-20250126-014</span>
           </div>
           <div className="flex justify-between text-sm font-bold">
              <span className="text-gray-400">Amount</span>
              <span className="text-orange-600">RM{total.toFixed(2)}</span>
           </div>
           <hr className="border-gray-50" />
           <div className="flex justify-between items-center font-bold">
              <span className="text-xs text-gray-400">Payment Method</span>
              <div className="flex items-center gap-2">
                 <span className="text-sm text-gray-800">QR Pay / Transfer</span>
                 <div className="px-2 py-1 bg-pink-100 rounded text-[10px] text-pink-600 font-black">DuitNow</div>
              </div>
           </div>
        </div>

        {/* QR Section */}
        <div className="bg-white rounded-[2rem] p-8 shadow-md border-2 border-dashed border-gray-100 flex flex-col items-center">
           <div className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">Scan QR Code</div>
           <div className="bg-white p-4 rounded-3xl shadow-lg mb-4 border border-gray-100">
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=SRCAFE_PAYMENT_RM18.02" alt="QR Code" className="w-48 h-48" />
           </div>
           <div className="flex items-center gap-2 mb-8">
              <span className="text-[10px] font-black text-gray-400">Accepted:</span>
              <div className="px-2 py-0.5 bg-pink-50 rounded text-[8px] text-pink-600 font-black">DuitNow</div>
           </div>

           <div className="w-full space-y-4">
              <div className="flex justify-between items-center text-sm">
                 <span className="font-bold text-gray-400">Bank Transfer Details</span>
                 <span className="text-orange-500 font-black flex items-center gap-1 cursor-pointer"><Copy size={12}/> Copy</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-1">
                 <div className="text-xs text-gray-400 font-bold">Maybank Berhad (MY)</div>
                 <div className="font-black text-gray-800 text-lg">5124 1234 5678</div>
                 <div className="text-[10px] text-gray-400 font-black pt-2 uppercase tracking-widest">Payment Ref: #SR-20250126-014</div>
              </div>
           </div>
        </div>

        {/* Upload Section */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm space-y-6">
           <div className="flex items-center gap-3 border-l-4 border-orange-500 pl-3">
              <h2 className="text-lg font-bold text-gray-800">Upload Receipt</h2>
           </div>
           <div 
             onClick={() => setReceiptUploaded(true)}
             className={`h-40 border-2 border-dashed rounded-[2rem] flex flex-col items-center justify-center gap-3 transition-all cursor-pointer ${receiptUploaded ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-100 hover:border-orange-200'}`}
           >
              <div className={`p-4 rounded-full ${receiptUploaded ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                 {receiptUploaded ? <Check size={24}/> : <Upload size={24}/>}
              </div>
              <span className={`text-sm font-bold ${receiptUploaded ? 'text-green-600' : 'text-gray-400'}`}>
                 {receiptUploaded ? 'Receipt Uploaded!' : 'Click to upload proof of payment'}
              </span>
           </div>

           <button 
             onClick={() => receiptUploaded && setCurrentPage(Page.ORDER_CONFIRMATION)}
             className={`w-full py-4 rounded-2xl text-white font-black text-lg shadow-xl transition-all ${receiptUploaded ? 'bg-green-700 active:scale-95' : 'bg-gray-300'}`}
             disabled={!receiptUploaded}
           >
             Submit Proof
           </button>
        </div>

        <div className="p-4 bg-orange-50 rounded-2xl text-center space-y-2 mb-10 border border-orange-100">
           <p className="text-[10px] text-orange-800 font-bold leading-relaxed">
             Note: Payment verification may take 5 - 10 minutes. Your order will be prepared after payment is verified.
           </p>
        </div>
      </div>
    </div>
  );
};

export default QRPayPage;

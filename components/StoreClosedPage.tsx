
import React from 'react';
import { Page } from '../types';
import { COLORS } from '../constants';
import { Clock, XCircle } from 'lucide-react';
import Logo from './Logo';

const StoreClosedPage: React.FC<{ setCurrentPage: (p: Page) => void }> = ({ setCurrentPage }) => {
  return (
    <div className="min-h-full bg-white flex flex-col items-center font-['Inter',sans-serif]">
       {/* Dark Header */}
       <div 
        className="h-72 w-full relative"
        style={{ 
            backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1497933321027-94483ca49f22?q=80&w=2070&auto=format&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center pt-10">
           <Logo className="h-40 w-auto" variant="light" />
        </div>
      </div>

      <div className="flex-1 -mt-10 bg-white rounded-t-[3rem] w-full flex flex-col items-center px-10 pt-16 space-y-8 shadow-2xl relative z-10">
         <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center shadow-lg">
            <XCircle size={40} />
         </div>

         <div className="text-center space-y-4">
            <h1 className="text-3xl font-black text-gray-800">Store Closed</h1>
            <p className="text-sm text-gray-400 font-bold leading-relaxed max-w-[240px] mx-auto">
              Our store is currently closed. Please check back during our opening hours.
            </p>
         </div>

         <div className="w-full bg-orange-50 border border-orange-100 rounded-[2rem] p-8 space-y-4 shadow-inner">
            <h2 className="text-orange-600 font-black text-center text-lg uppercase tracking-widest">Opening Hours</h2>
            <div className="flex items-center justify-center gap-3 text-gray-700 font-bold">
               <Clock size={18} />
               <span>Daily, 8:00 AM - 9:00 PM</span>
            </div>
         </div>

         <button 
           onClick={() => setCurrentPage(Page.MENU)}
           className="w-full py-5 bg-[#C85600] text-white font-black text-lg rounded-2xl shadow-2xl active:scale-95 transition-all"
         >
           Come back later
         </button>
      </div>
    </div>
  );
};

export default StoreClosedPage;


import React from 'react';
import { Page } from '../types';
import { COLORS, CAFE_DETAILS } from '../constants';
import { ArrowLeft, MapPin, Clock, Phone, MessageCircle, Navigation, Share2, CheckCircle2, UserCircle } from 'lucide-react';

interface InfoPageProps {
  setCurrentPage: (page: Page) => void;
}

const InfoPage: React.FC<InfoPageProps> = ({ setCurrentPage }) => {
  return (
    <div className="relative min-h-full bg-gray-50 flex flex-col">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-6 pt-12 pb-4 bg-white sticky top-0 z-20 shadow-sm">
        <button 
          onClick={() => setCurrentPage(Page.MENU)}
          className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex items-center gap-2">
            <div className="bg-orange-600 rounded-full p-1">
                <UserCircle size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg text-gray-800">Info</span>
        </div>
        <div className="w-10"></div> {/* Spacer for alignment */}
      </div>

      {/* Main Info Card */}
      <div className="px-6 py-4 flex-1">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col gap-6">
          <h1 className="text-2xl font-bold text-center text-gray-800">{CAFE_DETAILS.name}</h1>
          
          <div className="space-y-4">
            {/* Address */}
            <div className="flex gap-4">
              <MapPin className="text-orange-600 flex-shrink-0" size={20} />
              <p className="text-sm text-gray-600 leading-relaxed">
                {CAFE_DETAILS.address}
              </p>
            </div>
            
            <hr className="border-gray-100" />
            
            {/* Hours */}
            <div className="flex items-center gap-4">
              <Clock className="text-orange-600 flex-shrink-0" size={20} />
              <p className="text-sm font-medium text-gray-700">{CAFE_DETAILS.hours}</p>
            </div>
            
            <hr className="border-gray-100" />
            
            {/* Phone */}
            <div className="flex items-center gap-4">
              <Phone className="text-orange-600 flex-shrink-0" size={20} />
              <a href={`tel:${CAFE_DETAILS.phone}`} className="text-sm font-medium text-gray-700 hover:text-orange-600">
                {CAFE_DETAILS.phone}
              </a>
            </div>
          </div>

          {/* WhatsApp Button */}
          <button 
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold transition-colors"
            style={{ backgroundColor: COLORS.secondary }}
          >
            <MessageCircle size={20} />
            WhatsApp Us
          </button>

          {/* Location Map Section */}
          <div className="mt-4">
            <h2 className="text-lg font-bold text-gray-800 mb-3 border-l-4 border-orange-500 pl-3">Location</h2>
            <div className="relative rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <img 
                src="https://maps.googleapis.com/maps/api/staticmap?center=3.0033,101.7067&zoom=15&size=600x300&markers=color:red%7C3.0033,101.7067&key=YOUR_API_KEY_NOT_NEEDED" 
                alt="Map Placeholder" 
                className="w-full h-40 object-cover opacity-80"
              />
              {/* Overlay with custom UI like screenshot */}
              <div className="absolute inset-0 bg-black/5 flex flex-col items-center justify-center p-4">
                 <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-md flex flex-col items-center">
                    <MapPin className="text-red-500 mb-1" size={24} />
                    <p className="text-[10px] text-center font-medium max-w-[200px] line-clamp-2">
                        {CAFE_DETAILS.address}
                    </p>
                 </div>
              </div>
            </div>
            <button 
              className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold shadow-md"
              style={{ backgroundColor: COLORS.primary }}
            >
              <Navigation size={18} />
              Get Directions
            </button>
          </div>

          {/* Policies Section */}
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-3 border-l-4 border-orange-500 pl-3">Policies</h2>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-600" size={20} />
                <p className="text-sm font-medium">
                  Halal Status <span className="text-gray-500 ml-2">{CAFE_DETAILS.halal}</span>
                </p>
              </div>
              <ArrowLeft size={16} className="rotate-180 text-gray-400" />
            </div>
          </div>

          {/* Share Button */}
          <button 
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold transition-colors"
            style={{ backgroundColor: COLORS.secondary }}
          >
            <Share2 size={18} />
            Share to your friends
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoPage;

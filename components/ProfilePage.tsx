
import React from 'react';
import { Page, User } from '../types';
import { COLORS } from '../constants';
import { ArrowLeft, User as UserIcon, Mail, Phone, Lock, Edit3, Eye } from 'lucide-react';

interface ProfilePageProps {
  user: User;
  setCurrentPage: (page: Page) => void;
  onLogout: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, setCurrentPage, onLogout }) => {
  return (
    <div className="min-h-full bg-[#FDF7F2] flex flex-col font-['Inter',sans-serif]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 flex items-center justify-between shadow-sm">
        <button onClick={() => setCurrentPage(Page.MENU)} className="p-2 bg-gray-100 rounded-full"><ArrowLeft size={20}/></button>
        <span className="text-xl font-black text-gray-800">My Profile</span>
        <button onClick={onLogout} className="text-xs font-black text-gray-400 uppercase tracking-widest">Logout</button>
      </div>

      <div className="p-6 space-y-6 flex-1 overflow-y-auto no-scrollbar">
        {/* Avatar Section */}
        <div className="flex flex-col items-center py-6">
           <div className="relative">
              <div className="w-28 h-28 bg-[#D6C4AD] rounded-full border-4 border-white shadow-xl flex items-center justify-center text-5xl font-black text-white">
                 {user.name.charAt(0).toUpperCase()}
              </div>
              <button className="absolute bottom-1 right-1 p-2 bg-white rounded-full shadow-lg border border-gray-100">
                 <Edit3 size={16} className="text-gray-400" />
              </button>
           </div>
        </div>

        {/* Info Card */}
        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm space-y-8">
           <ProfileField label="Name" value={user.name} />
           <ProfileField label="Contact Number" value={user.phone} />
           <ProfileField label="Email" value={user.email} />
           
           <div className="space-y-4 pt-4">
              <h3 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] border-b border-gray-50 pb-2">Security</h3>
              <ProfileField label="Current Password" value="••••••••" isPassword />
              <ProfileField label="New Password" placeholder="Minimum 8 characters" isPassword editable={false} />
              <ProfileField label="Confirm New Password" isPassword editable={false} />
           </div>

           <button className="w-full py-4 bg-orange-600 text-white font-black rounded-2xl shadow-xl active:scale-95 transition-all mt-4">
              Update Profile
           </button>
        </div>
      </div>
    </div>
  );
};

const ProfileField = ({ label, value = '', placeholder = '', isPassword, editable = true }: any) => (
  <div className="space-y-2 group">
    <div className="flex justify-between items-center">
       <label className="text-xs font-black text-gray-400 uppercase tracking-widest">{label}</label>
       {editable && <Edit3 size={14} className="text-gray-300" />}
    </div>
    <div className="flex items-center justify-between border-b border-gray-100 pb-3">
       <input 
         type={isPassword ? 'password' : 'text'} 
         defaultValue={value}
         placeholder={placeholder}
         readOnly={!editable}
         className="w-full bg-transparent border-none outline-none text-gray-800 font-bold text-sm placeholder:text-gray-200"
       />
       {isPassword && <Eye size={16} className="text-gray-300" />}
    </div>
  </div>
);

export default ProfilePage;

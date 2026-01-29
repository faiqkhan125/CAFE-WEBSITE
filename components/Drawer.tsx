
import React from 'react';
import { Page, User } from '../types';
import { COLORS } from '../constants';
import { 
  X, UserCircle, History, Info, Phone, LogIn, 
  ChevronRight, UserPlus, ShoppingCart, 
  CreditCard, XCircle, Package, LogOut, LayoutDashboard 
} from 'lucide-react';
import Logo from './Logo';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  setCurrentPage: (page: Page) => void;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, user, setCurrentPage }) => {
  const handleNav = (page: Page) => {
    setCurrentPage(page);
    onClose();
  };

  const handleLogout = () => {
    localStorage.removeItem('sr_cafe_user');
    window.location.reload(); // Simple way to clear state and return to Home
  };

  return (
    <div className={`fixed inset-0 z-[100] transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className={`absolute left-0 top-0 bottom-0 w-[85%] max-w-[340px] bg-[#1A1A1A] shadow-2xl transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}>
        {/* Drawer Header */}
        <div className="p-8 pb-10 flex flex-col items-start gap-6 border-b border-gray-800/50">
          <div className="flex justify-between w-full items-center">
             <Logo className="h-16 w-auto" />
             <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
                <X size={28}/>
             </button>
          </div>
          {user ? (
            <div className="text-white">
              <div className="text-2xl font-black mb-1">{user.name}</div>
              <div className="text-xs text-orange-500 font-bold tracking-widest uppercase">{user.email}</div>
            </div>
          ) : (
            <div className="text-white">
              <div className="text-2xl font-black mb-1">Welcome, Guest</div>
              <div className="text-xs text-gray-500 font-bold uppercase tracking-widest">Sign in to track orders</div>
            </div>
          )}
        </div>

        {/* Navigation Items - Scrollable area */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-1 py-6">
          <div className="px-4 mb-4 text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">General</div>
          <NavItem icon={<LayoutDashboard size={20}/>} label="Home / Menu" onClick={() => handleNav(Page.MENU)} />
          <NavItem icon={<Info size={20}/>} label="Cafe Info" onClick={() => handleNav(Page.INFO)} />
          <NavItem icon={<ShoppingCart size={20}/>} label="My Cart" onClick={() => handleNav(Page.CART)} />

          {user ? (
            <>
              <div className="px-4 mt-8 mb-4 text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">Account</div>
              <NavItem icon={<UserCircle size={20}/>} label="My Profile" onClick={() => handleNav(Page.PROFILE)} />
              <NavItem icon={<History size={20}/>} label="Order History" onClick={() => handleNav(Page.ORDER_HISTORY)} />
              <NavItem icon={<Package size={20}/>} label="Current Status" onClick={() => handleNav(Page.ORDER_STATUS)} />
              <NavItem icon={<LogOut size={20}/>} label="Logout" onClick={handleLogout} color="text-red-500" />
            </>
          ) : (
            <>
              <div className="px-4 mt-8 mb-4 text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">Authentication</div>
              <NavItem icon={<LogIn size={20}/>} label="Sign In" onClick={() => handleNav(Page.LOGIN)} />
              <NavItem icon={<UserPlus size={20}/>} label="Sign Up" onClick={() => handleNav(Page.SIGNUP)} />
            </>
          )}

          <div className="px-4 mt-8 mb-4 text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">Demo Pages (PDF)</div>
          <NavItem icon={<CreditCard size={20}/>} label="Checkout Demo" onClick={() => handleNav(Page.CHECKOUT)} />
          <NavItem icon={<CreditCard size={20}/>} label="QR Pay Demo" onClick={() => handleNav(Page.QR_PAY)} />
          <NavItem icon={<XCircle size={20}/>} label="Payment Failed" onClick={() => handleNav(Page.PAYMENT_FAILED)} />
          <NavItem icon={<XCircle size={20}/>} label="Store Closed" onClick={() => handleNav(Page.STORE_CLOSED)} />
        </div>

        {/* Footer */}
        <div className="p-8 border-t border-gray-800/50 bg-[#151515]">
          <div className="flex items-center gap-3 text-gray-500 mb-2">
            <Phone size={14} />
            <span className="text-[10px] font-bold">+601 8269 8144</span>
          </div>
          <div className="text-gray-700 text-[10px] font-black tracking-widest uppercase">
            SR Cafe App v2.0.0
          </div>
        </div>
      </div>
    </div>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  color?: string;
}

const NavItem = ({ icon, label, onClick, color = "text-orange-500" }: NavItemProps) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center justify-between p-4 rounded-2xl text-gray-300 hover:bg-white/5 hover:text-white transition-all group"
  >
    <div className="flex items-center gap-4">
       <span className={color}>{icon}</span>
       <span className="font-bold text-sm tracking-wide">{label}</span>
    </div>
    <ChevronRight size={16} className="text-gray-800 group-hover:text-gray-400 transition-colors" />
  </button>
);

export default Drawer;

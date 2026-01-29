
import React, { useState, useEffect } from 'react';
import { Page, FoodItem, CartItem, User, Addon } from './types';
import MenuPage from './components/MenuPage';
import InfoPage from './components/InfoPage';
import FoodDetailPage from './components/FoodDetailPage';
import CartPage from './components/CartPage';
import CheckoutPage from './components/CheckoutPage';
import OrderConfirmationPage from './components/OrderConfirmationPage';
import QRPayPage from './components/QRPayPage';
import PaymentFailedPage from './components/PaymentFailedPage';
import AuthPage from './components/AuthPage';
import ProfilePage from './components/ProfilePage';
import OrderHistoryPage from './components/OrderHistoryPage';
import OrderStatusPage from './components/OrderStatusPage';
import StoreClosedPage from './components/StoreClosedPage';
import Drawer from './components/Drawer';
import Logo from './components/Logo';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.MENU);
  const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('sr_cafe_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const addToCart = (newCartItem: CartItem) => {
    setCart((prevCart) => {
      // Check if an identical item (same ID, addons, and remark) already exists in the cart
      const existingItemIndex = prevCart.findIndex((ci) => 
        ci.item.id === newCartItem.item.id && 
        JSON.stringify(ci.selectedAddons) === JSON.stringify(newCartItem.selectedAddons) &&
        ci.remark === newCartItem.remark
      );

      if (existingItemIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += newCartItem.quantity;
        return updatedCart;
      }
      return [...prevCart, newCartItem];
    });

    if (currentPage === Page.FOOD_DETAIL) {
      setCurrentPage(Page.MENU);
    }
  };

  const removeFromCart = (index: number) => {
    setCart((prevCart) => {
      const newCart = [...prevCart];
      newCart.splice(index, 1);
      return newCart;
    });
  };

  const updateCartQuantity = (index: number, delta: number) => {
    setCart((prevCart) => {
      const newCart = [...prevCart];
      const newQuantity = newCart[index].quantity + delta;
      if (newQuantity > 0) {
        newCart[index].quantity = newQuantity;
        return newCart;
      }
      return prevCart;
    });
  };

  const cartTotal = cart.reduce((total, item) => {
    const addonsPrice = item.selectedAddons.reduce((sum, addon) => sum + addon.price, 0);
    return total + (item.item.price + addonsPrice) * item.quantity;
  }, 0);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const navigateToFoodDetail = (item: FoodItem) => {
    setSelectedItem(item);
    setCurrentPage(Page.FOOD_DETAIL);
  };

  const handleLogout = () => {
    localStorage.removeItem('sr_cafe_user');
    setUser(null);
    setCurrentPage(Page.MENU);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.MENU:
        return (
          <MenuPage 
            setCurrentPage={setCurrentPage} 
            onSelectItem={navigateToFoodDetail} 
            onAddToCart={addToCart}
            cartCount={cartCount} 
            cartTotal={cartTotal} 
            onOpenDrawer={() => setIsDrawerOpen(true)} 
          />
        );
      case Page.INFO:
        return <InfoPage setCurrentPage={setCurrentPage} />;
      case Page.FOOD_DETAIL:
        return <FoodDetailPage item={selectedItem!} setCurrentPage={setCurrentPage} onAddToCart={addToCart} />;
      case Page.CART:
        return <CartPage cart={cart} setCurrentPage={setCurrentPage} onUpdateQuantity={updateCartQuantity} onRemoveItem={removeFromCart} total={cartTotal} />;
      case Page.CHECKOUT:
        return <CheckoutPage cart={cart} total={cartTotal} setCurrentPage={setCurrentPage} />;
      case Page.ORDER_CONFIRMATION:
        return <OrderConfirmationPage total={cartTotal} setCurrentPage={setCurrentPage} />;
      case Page.QR_PAY:
        return <QRPayPage total={cartTotal} setCurrentPage={setCurrentPage} />;
      case Page.PAYMENT_FAILED:
        return <PaymentFailedPage setCurrentPage={setCurrentPage} />;
      case Page.LOGIN:
      case Page.SIGNUP:
        return <AuthPage isLogin={currentPage === Page.LOGIN} setCurrentPage={setCurrentPage} setUser={setUser} />;
      case Page.PROFILE:
        return <ProfilePage user={user!} setCurrentPage={setCurrentPage} onLogout={handleLogout} />;
      case Page.ORDER_HISTORY:
        return <OrderHistoryPage setCurrentPage={setCurrentPage} />;
      case Page.ORDER_STATUS:
        return <OrderStatusPage setCurrentPage={setCurrentPage} />;
      case Page.STORE_CLOSED:
        return <StoreClosedPage setCurrentPage={setCurrentPage} />;
      default:
        return (
          <MenuPage 
            setCurrentPage={setCurrentPage} 
            onSelectItem={navigateToFoodDetail} 
            onAddToCart={addToCart}
            cartCount={cartCount} 
            cartTotal={cartTotal} 
            onOpenDrawer={() => setIsDrawerOpen(true)} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif]">
      {/* MOBILE VIEW */}
      <div className="md:hidden h-screen overflow-hidden bg-white relative">
        <div className="h-full overflow-y-auto no-scrollbar">
          {renderPage()}
        </div>
        {isDrawerOpen && <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} user={user} setCurrentPage={setCurrentPage} />}
      </div>

      {/* DESKTOP VIEW */}
      <div className="hidden md:flex min-h-screen relative overflow-hidden bg-white">
        {/* Deep Red Wave Background */}
        <div className="absolute top-0 right-0 w-[55%] h-full z-0 pointer-events-none">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
            <path d="M40 0 C 20 50, 60 50, 40 100 L 100 100 L 100 0 Z" fill="#8B1A10" />
          </svg>
        </div>

        {/* Content Section (Left) */}
        <div className="flex-1 flex flex-col justify-center pl-[10%] pr-10 z-10 py-20 relative">
          <div className="mb-24 flex items-center gap-6">
             <div className="p-3 bg-black rounded-2xl shadow-2xl border border-gray-800">
                <Logo className="h-14 w-auto" variant="light" />
             </div>
             <span className="text-4xl font-black text-[#1E293B] tracking-tight">SR Cafe</span>
          </div>
          
          <h1 className="text-[5.5rem] font-black text-[#5C5C5C] leading-[1.1] mb-10 tracking-tight">
            Order from<br/>restaurants near you
          </h1>
          
          <p className="text-xl text-[#9CA3AF] max-w-lg mb-12 leading-relaxed font-medium">
            SR Cafe is the easy way to get the food you love delivered. We bring food from the best restaurants and desserts to your doorstep. We have hundreds of items to choose from.
          </p>
          
          <button 
             onClick={() => {}} 
             className="w-fit px-14 py-5 bg-[#C85600] text-white text-2xl font-bold rounded-xl shadow-[0_10px_30px_rgba(200,86,0,0.3)] hover:brightness-110 transition-all active:scale-95"
          >
            Use App Now
          </button>
          
          <div className="mt-auto">
            <div className="bg-[#1A1A1A] px-5 py-4 rounded-2xl flex items-center gap-4 w-fit border border-gray-800 shadow-2xl">
              <div className="w-10 h-16 bg-gray-800 rounded-md overflow-hidden border border-gray-700 p-0.5">
                 <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover rounded-sm" alt="Phone App" />
              </div>
              <div>
                <div className="text-white font-bold text-lg">Try it on your phone</div>
                <div className="text-gray-400 text-sm font-medium">to get the ultimate experience.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Phone Mockup Section (Right) */}
        <div className="flex-1 flex items-center justify-center z-10 pr-[5%]">
          <div className="relative w-[400px] h-[820px] bg-black rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border-[12px] border-[#222222] flex flex-col overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-44 h-8 bg-[#222222] rounded-b-3xl z-50 flex items-center justify-center">
               <div className="w-12 h-1 bg-[#333333] rounded-full"></div>
            </div>
            <div className="flex-1 bg-white overflow-y-auto no-scrollbar relative">
              {renderPage()}
              {isDrawerOpen && <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} user={user} setCurrentPage={setCurrentPage} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;

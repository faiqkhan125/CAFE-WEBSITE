
import React, { useState } from 'react';
import { Page, User } from '../types';
import { COLORS } from '../constants';
import { ArrowLeft, Mail, Lock, User as UserIcon, Phone } from 'lucide-react';

interface AuthPageProps {
  isLogin: boolean;
  setCurrentPage: (page: Page) => void;
  setUser: (user: User) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ isLogin, setCurrentPage, setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const storedUsers = JSON.parse(localStorage.getItem('sr_cafe_registered_users') || '[]');
      const user = storedUsers.find((u: any) => u.email === email && u.password === password);
      if (user) {
        const userData = { email: user.email, name: user.name, phone: user.phone };
        setUser(userData);
        localStorage.setItem('sr_cafe_user', JSON.stringify(userData));
        setCurrentPage(Page.MENU);
      } else {
        setError('Invalid email or password');
      }
    } else {
      if (email.length < 5 || password.length < 6 || !name || !phone) {
        setError('Please fill all fields correctly. Password min 6 chars.');
        return;
      }
      const storedUsers = JSON.parse(localStorage.getItem('sr_cafe_registered_users') || '[]');
      if (storedUsers.find((u: any) => u.email === email)) {
        setError('Email already registered');
        return;
      }
      const newUser = { email, password, name, phone };
      storedUsers.push(newUser);
      localStorage.setItem('sr_cafe_registered_users', JSON.stringify(storedUsers));
      
      const userData = { email, name, phone };
      setUser(userData);
      localStorage.setItem('sr_cafe_user', JSON.stringify(userData));
      setCurrentPage(Page.MENU);
    }
  };

  return (
    <div className="min-h-full bg-white flex flex-col p-8 font-['Inter',sans-serif]">
      <button onClick={() => setCurrentPage(Page.MENU)} className="mb-12 self-start p-2 bg-gray-50 rounded-full">
        <ArrowLeft size={20} />
      </button>

      <div className="flex-1 flex flex-col justify-center">
        <h1 className="text-4xl font-black text-gray-800 mb-2">{isLogin ? 'Login' : 'Sign Up'}</h1>
        <p className="text-gray-400 font-bold mb-10">
          {isLogin ? 'Welcome back! Please enter your details' : 'Create an account to track your orders'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <>
              <Input icon={<UserIcon size={18}/>} label="Full Name" value={name} onChange={setName} type="text" placeholder="John Lee" />
              <Input icon={<Phone size={18}/>} label="Phone Number" value={phone} onChange={setPhone} type="tel" placeholder="+60123456789" />
            </>
          )}
          <Input icon={<Mail size={18}/>} label="Email Address" value={email} onChange={setEmail} type="email" placeholder="john@email.com" />
          <Input icon={<Lock size={18}/>} label="Password" value={password} onChange={setPassword} type="password" placeholder="••••••••" />

          {error && <p className="text-red-500 text-xs font-bold bg-red-50 p-3 rounded-lg">{error}</p>}

          <button 
            type="submit"
            className="w-full py-4 bg-orange-600 text-white font-black text-lg rounded-2xl shadow-xl active:scale-95 transition-all mt-6"
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="mt-10 text-center text-sm font-bold text-gray-400">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => setCurrentPage(isLogin ? Page.SIGNUP : Page.LOGIN)}
            className="text-orange-600 font-black underline"
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
};

const Input = ({ icon, label, value, onChange, type, placeholder }: any) => (
  <div className="space-y-2">
    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">{label}</label>
    <div className="flex items-center gap-4 bg-gray-50 border border-gray-100 rounded-2xl p-4 focus-within:ring-2 focus-within:ring-orange-200 transition-all">
       <span className="text-gray-400">{icon}</span>
       <input 
         type={type} 
         value={value} 
         onChange={(e) => onChange(e.target.value)} 
         placeholder={placeholder}
         className="bg-transparent border-none outline-none w-full text-gray-800 font-bold placeholder:text-gray-300" 
       />
    </div>
  </div>
);

export default AuthPage;

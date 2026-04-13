import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaPlane, FaChevronRight, FaLock, FaEnvelope } from 'react-icons/fa';
import planeBg from '../../assets/plane-bg.jpg';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const validUser = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (validUser) {
      login({ 
        ...validUser, 
        lastLogin: new Date().toLocaleString() 
      });
      toast.success(`Welcome back, ${validUser.name}!`);
      navigate('/dashboard');
    } else {
      toast.error("Invalid credentials. Please try again.");
    }
  };

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center bg-no-repeat relative p-6 font-sans"
      style={{ backgroundImage: `url(${planeBg})` }}
    >
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px]"></div>

      <div className="relative z-10 w-full max-w-[450px] bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[3rem] shadow-2xl p-10 text-white animate-in fade-in zoom-in duration-500">
        
        <div className="flex items-center justify-between mb-10 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2.5 rounded-2xl">
              <FaPlane className="text-white text-xl rotate-45" />
            </div>
            <span className="text-2xl font-black italic tracking-tighter uppercase">ZEES SKYAIR</span>
          </div>
          <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Terminal 1A</span>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Email Address</label>
            <div className="relative">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input 
                type="email" 
                onChange={(e) => setEmail(e.target.value)}
                placeholder="passenger@email.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:border-blue-400 outline-none transition-all font-bold"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Password</label>
            <div className="relative">
              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input 
                type="password" 
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:border-blue-400 outline-none transition-all font-bold"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-500 text-white py-5 rounded-2xl font-black text-sm tracking-[0.2em] transition-all flex items-center justify-center gap-2 group shadow-xl active:scale-95 mt-4"
          >
            AUTHORIZE LOGIN <FaChevronRight className="text-[10px] group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 text-center border-t border-white/10 pt-6">
          <p className="text-[11px] font-bold uppercase text-white/60 tracking-widest">
            New Passenger? <Link to="/register" className="text-blue-400 hover:underline">Register Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
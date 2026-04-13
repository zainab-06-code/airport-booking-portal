import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaPlane, FaUserCircle, FaEnvelope, FaLock } from 'react-icons/fa';
import planeBg from '../../assets/plane-bg.jpg';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'passenger' });
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    // 1. Get current users
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');

    // 2. Check for duplicate email
    if (existingUsers.find(u => u.email === formData.email)) {
      return toast.error("This email is already registered!");
    }

    // 3. Save to LocalStorage
    existingUsers.push(formData);
    localStorage.setItem('users', JSON.stringify(existingUsers));

    toast.success("Account created successfully! Please sign in.");
    navigate('/login');
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-cover bg-center relative p-6"
         style={{ backgroundImage: `url(${planeBg})` }}>
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px]"></div>
      <div className="relative z-10 w-full max-w-[450px] bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[3rem] p-10 text-white shadow-2xl">
        
        <div className="mb-8 pb-4 border-b border-white/10">
          <h2 className="text-2xl font-black italic">REGISTER <span className="text-blue-400">SKYAIR</span></h2>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <input 
            type="text" placeholder="Full Name" required 
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 outline-none font-bold"
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          <input 
            type="email" placeholder="Email Address" required 
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 outline-none font-bold"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input 
            type="password" placeholder="Create Password" required 
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 outline-none font-bold"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          
          <button type="submit" className="w-full bg-blue-600 py-5 rounded-2xl font-black tracking-widest hover:bg-blue-500 transition-all">
            CREATE ACCOUNT
          </button>
        </form>
        
        <p className="text-center mt-6 text-xs text-white/60 font-bold uppercase">
          Already a member? <Link to="/login" className="text-blue-400">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaPlane, FaUserCircle, FaEnvelope, FaLock, FaChevronRight } from 'react-icons/fa';
import planeBg from '../../assets/plane-bg.jpg';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'passenger'
  });
  
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    // 1. Get existing users from localStorage
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');

    // 2. Check if email is already taken
    if (existingUsers.find(user => user.email.toLowerCase() === formData.email.toLowerCase())) {
      return toast.error("This email is already registered at Terminal 1A.");
    }

    // 3. Save new user to the "database"
    const updatedUsers = [...existingUsers, formData];
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    toast.success("Registration Successful! Welcome to ZEES SKYAIR.");
    navigate('/login');
  };

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center bg-no-repeat relative p-6 font-sans"
      style={{ backgroundImage: `url(${planeBg})` }}
    >
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px]"></div>

      <div className="relative z-10 w-full max-w-[480px] bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[3rem] shadow-2xl p-10 text-white animate-in fade-in zoom-in duration-700">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-6">
          <div className="bg-blue-600 p-2.5 rounded-2xl shadow-lg shadow-blue-600/40">
            <FaPlane className="text-white text-xl rotate-45" />
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase italic leading-tight">
            ZEES <br /> SKYAIR
          </span>
        </div>

        <div className="mb-6">
          <h1 className="text-3xl font-black tracking-tight">Create Account</h1>
          <p className="text-white/50 text-xs mt-2 font-bold uppercase tracking-widest">Join our global flight network</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          {/* Name */}
          <div className="relative">
            <FaUserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
            <input 
              type="text" required
              placeholder="Full Name"
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:bg-white/10 focus:border-blue-400 outline-none transition-all placeholder:text-white/20 font-bold"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          {/* Email */}
          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
            <input 
              type="email" required
              placeholder="Email Address"
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:bg-white/10 focus:border-blue-400 outline-none transition-all placeholder:text-white/20 font-bold"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
            <input 
              type="password" required
              placeholder="Create Password"
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:bg-white/10 focus:border-blue-400 outline-none transition-all placeholder:text-white/20 font-bold"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          {/* Role Selection */}
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Account Type</label>
            <select 
              className="w-full bg-white/10 border border-white/20 rounded-2xl p-4 text-sm focus:border-blue-400 outline-none cursor-pointer font-bold text-white"
              onChange={(e) => setFormData({...formData, role: e.target.value})}
            >
              <option value="passenger" className="text-slate-900">Passenger</option>
              <option value="admin" className="text-slate-900">Administrator</option>
              <option value="employee" className="text-slate-900">Flight Crew</option>
            </select>
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-500 text-white py-5 rounded-2xl font-black text-sm tracking-[0.2em] transition-all flex items-center justify-center gap-2 group shadow-2xl shadow-blue-600/30 mt-4"
          >
            REGISTER <FaChevronRight className="text-[10px] group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="text-center mt-8 text-[11px] font-bold uppercase tracking-widest text-white/40">
          Already have an account? <Link to="/login" className="text-blue-400 hover:underline">Sign In Here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
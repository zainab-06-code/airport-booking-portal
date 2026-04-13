import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FaBell, FaUserCircle, FaSearch, FaGlobeAmericas } from 'react-icons/fa';
import { useLocation } from 'react-router-dom';

const Navbar = () => {
  const { user } = useAuth();
  const location = useLocation();

  // Enhanced title logic: Converts '/manage-flights' to 'Manage Flights'
  const getPageTitle = () => {
    const path = location.pathname.split('/')[1];
    if (!path || path === 'dashboard') return 'Terminal Dashboard';
    return path.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  return (
    <nav className="h-24 bg-[#F4F7FE]/80 dark:bg-slate-950/80 backdrop-blur-xl flex items-center justify-between px-10 sticky top-0 z-40 transition-all duration-300">
      
      {/* 1. Page Identity Section */}
      <div className="flex items-center gap-4">
        <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl shadow-sm hidden md:block border border-white/50 dark:border-slate-800">
          <FaGlobeAmericas className="text-[#2D31FA]" size={18} />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] leading-none mb-1">
            Airport Terminal Control
          </span>
          <h2 className="text-xl font-black text-slate-800 dark:text-white tracking-tight">
            {getPageTitle()}
          </h2>
        </div>
      </div>

      {/* 2. Central Search - High Density Style */}
      <div className="hidden lg:flex items-center bg-white dark:bg-slate-900 px-6 py-3 rounded-2xl w-[450px] shadow-sm border border-transparent focus-within:border-[#2D31FA] transition-all group">
        <FaSearch className="text-slate-300 group-focus-within:text-[#2D31FA] mr-4 transition-colors" />
        <input 
          type="text" 
          placeholder="Search flight codes, gates, or staff..." 
          className="bg-transparent border-none outline-none text-sm w-full text-slate-600 dark:text-slate-300 font-bold placeholder:text-slate-300 placeholder:font-medium"
        />
      </div>

      {/* 3. Right Side: Utility & Profile */}
      <div className="flex items-center gap-8">
        
        {/* Animated Notifications */}
        <div className="relative cursor-pointer group">
          <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 border-2 border-[#F4F7FE] dark:border-slate-950 rounded-full text-[9px] flex items-center justify-center text-white font-black shadow-lg shadow-red-500/20">
            3
          </div>
          <FaBell className="text-slate-400 text-xl group-hover:text-[#2D31FA] transition-all group-hover:rotate-12" />
        </div>

        {/* Professional Profile Section */}
        <div className="flex items-center gap-4 border-l border-slate-200 dark:border-slate-800 pl-8 group cursor-pointer">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-black text-slate-800 dark:text-white leading-none mb-1 transition-colors">
              {user?.name || "Zainab Zahid"}
            </p>
            <div className="flex items-center justify-end gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
              <p className="text-[9px] text-emerald-500 font-black uppercase tracking-widest">
                {user?.role || 'Passenger'} Active
              </p>
            </div>
          </div>
          
          <div className="relative">
            {/* Displaying User Avatar with Initials if no image exists */}
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center border border-white dark:border-slate-700 shadow-sm group-hover:border-[#2D31FA] transition-all">
              <span className="text-slate-400 font-black text-sm group-hover:text-[#2D31FA]">
                {user?.name?.split(' ').map(n => n[0]).join('') || 'ZZ'}
              </span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-slate-950 rounded-full"></div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
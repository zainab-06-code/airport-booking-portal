import React from 'react';
import { FaPlane, FaUsers, FaTicketAlt, FaSignOutAlt, FaChartLine, FaHeadset, FaUserCircle, FaCog } from 'react-icons/fa';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Improved active link styling to match Travelweek's accent blue
  const isActive = (path) => 
    location.pathname === path 
      ? "bg-[#2D31FA] shadow-lg shadow-blue-900/40 text-white" 
      : "text-slate-400 hover:bg-slate-800/50 hover:text-white";

  return (
    <div className="w-64 h-screen bg-[#0F172A] text-white flex flex-col fixed left-0 top-0 z-50 border-r border-slate-800">
      
      {/* Branding Section */}
      <div className="p-8 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#2D31FA] rounded-2xl shadow-lg shadow-blue-600/20 shrink-0">
            <FaPlane className="text-white text-xl rotate-45" />
          </div>
          {/* UPDATED PORTAL NAME */}
          <span className="text-xl font-black tracking-tighter uppercase italic leading-tight">
            ZEES <br /> SKYPORTAL
          </span>
        </div>
        <div className="mt-5 px-3 py-1 bg-slate-800/50 border border-slate-700/50 rounded-full inline-flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[9px] uppercase font-black text-slate-400 tracking-[0.2em]">System Online</span>
        </div>
      </div>
      
      {/* Navigation Links */}
      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar">
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 ml-4">Main Menu</p>
        
        <Link to="/dashboard" className={`flex items-center gap-3 p-4 rounded-2xl transition-all duration-300 text-sm font-bold ${isActive('/dashboard')}`}>
          <FaChartLine className="text-lg" /> Dashboard
        </Link>
        
        {/* Admin Only: Manage Schedule */}
        {user?.role === 'admin' && (
          <Link to="/manage-flights" className={`flex items-center gap-3 p-4 rounded-2xl transition-all duration-300 text-sm font-bold ${isActive('/manage-flights')}`}>
            <FaCog className="text-lg" /> Manage Flights
          </Link>
        )}

        {/* Admin Only: User Control */}
        {user?.role === 'admin' && (
          <Link to="/users" className={`flex items-center gap-3 p-4 rounded-2xl transition-all duration-300 text-sm font-bold ${isActive('/users')}`}>
            <FaUsers className="text-lg" /> User Accounts
          </Link>
        )}

        {/* Shared: Flights Search */}
        <Link to="/flights" className={`flex items-center gap-3 p-4 rounded-2xl transition-all duration-300 text-sm font-bold ${isActive('/flights')}`}>
          <FaPlane className="text-lg" /> Global Flights
        </Link>

        {/* Passenger: My Bookings */}
        {user?.role === 'passenger' && (
          <Link to="/my-bookings" className={`flex items-center gap-3 p-4 rounded-2xl transition-all duration-300 text-sm font-bold ${isActive('/my-bookings')}`}>
            <FaTicketAlt className="text-lg" /> My Bookings
          </Link>
        )}

        {/* Shared: Contact */}
        <Link to="/contact" className={`flex items-center gap-3 p-4 rounded-2xl transition-all duration-300 text-sm font-bold ${isActive('/contact')}`}>
          <FaHeadset className="text-lg" /> Support Center
        </Link>
      </nav>

      {/* User Session & Logout */}
      <div className="p-4 bg-slate-900/50 border-t border-slate-800">
        <div className="flex items-center gap-3 p-4 mb-3 bg-slate-800/30 rounded-[1.5rem] border border-slate-700/30">
            <div className="relative">
              <FaUserCircle className="text-3xl text-slate-500" />
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-[#0F172A] rounded-full"></div>
            </div>
            <div className="overflow-hidden">
                <p className="text-[10px] font-black truncate uppercase tracking-widest text-[#2D31FA]">
                  {user?.role || "Passenger"}
                </p>
                <p className="text-xs font-bold truncate text-white">{user?.name || "Zainab Zahid"}</p>
            </div>
        </div>
        
        <button 
          onClick={handleLogout} 
          className="w-full flex items-center justify-center gap-3 p-4 text-slate-400 hover:text-white hover:bg-red-500 rounded-2xl transition-all text-xs font-black uppercase tracking-widest"
        >
          <FaSignOutAlt /> Terminate Session
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
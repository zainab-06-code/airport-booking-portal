import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { FaTicketAlt, FaPrint, FaTrashAlt, FaPlaneArrival, FaCalendarDay } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Bookings = () => {
  const { bookings, cancelBooking } = useAuth();

  const handleCancel = (id, pnr) => {
    // Custom styled confirmation would be better, but native works for logic
    if (window.confirm(`Are you sure you want to cancel booking ${pnr}?`)) {
      cancelBooking(id);
      toast.error(`Booking ${pnr} has been removed.`);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header Section */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-white/50 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 dark:text-white">My Travel Portfolio</h1>
          <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mt-1">Manage your SkyAir itineraries</p>
        </div>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl font-black text-xs tracking-widest hover:bg-slate-200 transition-all active:scale-95"
        >
          <FaPrint /> EXPORT TICKETS
        </button>
      </div>

      {/* Bookings List */}
      <div className="grid grid-cols-1 gap-6">
        {bookings && bookings.length > 0 ? (
          bookings.map((booking) => (
            <div 
              key={booking.id} 
              className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-sm border border-white/50 dark:border-slate-800 overflow-hidden flex flex-col md:flex-row group hover:border-blue-400 transition-all duration-500"
            >
              {/* Left Side: Ticket Stub Visual */}
              <div className="p-8 bg-slate-50 dark:bg-slate-800/40 md:w-1/3 border-r border-dashed border-slate-200 dark:border-slate-700 relative">
                {/* Decorative Perforation Notches */}
                <div className="hidden md:block absolute -top-4 -right-4 w-8 h-8 bg-[#F4F7FE] dark:bg-slate-950 rounded-full border border-slate-100 dark:border-slate-900"></div>
                <div className="hidden md:block absolute -bottom-4 -right-4 w-8 h-8 bg-[#F4F7FE] dark:bg-slate-950 rounded-full border border-slate-100 dark:border-slate-900"></div>
                
                <div className="flex items-center gap-3 text-[#2D31FA] mb-4">
                  <FaTicketAlt size={20} />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">Boarding Pass</span>
                </div>
                <h2 className="text-4xl font-black text-slate-800 dark:text-white tracking-tighter uppercase">{booking.pnr}</h2>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 italic">Ref No: #AIR-{booking.id?.slice(0,4)}</p>
                
                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Main Passenger</p>
                  <p className="font-bold text-slate-700 dark:text-slate-200 text-lg uppercase">Zainab Zahid</p>
                </div>
              </div>

              {/* Right Side: Journey Details */}
              <div className="p-8 flex-1 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6 w-full md:w-auto">
                  <div className="p-5 bg-blue-50 dark:bg-blue-900/20 text-[#2D31FA] rounded-[1.5rem] shadow-inner">
                    <FaPlaneArrival size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Flight Route</p>
                    <p className="text-xl font-black text-slate-800 dark:text-white">{booking.flight} <span className="text-[#2D31FA]">➔</span> {booking.destination}</p>
                    <div className="flex items-center gap-4 mt-2">
                       <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                         <FaCalendarDay className="text-blue-400" /> {booking.date || 'April 2026'}
                       </span>
                       <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg text-[10px] font-black uppercase tracking-tighter">
                         Ticketed
                       </span>
                    </div>
                  </div>
                </div>

                {/* Pricing and Actions */}
                <div className="flex flex-col items-end gap-1 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0 border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Fare</p>
                  <p className="text-3xl font-black text-slate-800 dark:text-white tracking-tight">{booking.amount}</p>
                  <button 
                    onClick={() => handleCancel(booking.id, booking.pnr)}
                    className="mt-3 group flex items-center gap-2 text-slate-400 hover:text-red-500 text-[10px] font-black uppercase tracking-[0.1em] transition-all"
                  >
                    <FaTrashAlt size={12} className="group-hover:shake" /> Void Booking
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          /* Empty State matching the Dashboard's clean style */
          <div className="py-24 text-center bg-white dark:bg-slate-900 rounded-[3rem] border-2 border-dashed border-slate-100 dark:border-slate-800">
            <div className="w-24 h-24 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <FaTicketAlt className="text-slate-200 text-4xl" />
            </div>
            <h3 className="text-2xl font-black text-slate-800 dark:text-white">No Active Tickets</h3>
            <p className="text-slate-400 mt-2 font-medium max-w-xs mx-auto">Your travel history is currently empty. Start by exploring available flights.</p>
            <button 
              onClick={() => window.location.href = '/flights'}
              className="mt-8 bg-[#2D31FA] text-white px-10 py-4 rounded-2xl font-black text-sm tracking-widest shadow-xl shadow-blue-200 hover:bg-blue-700 hover:shadow-blue-300 transition-all active:scale-95"
            >
              BOOK A NEW JOURNEY
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookings;
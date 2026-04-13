import React from "react";
import { useAuth } from "../context/AuthContext";
import { FaPlane, FaTicketAlt, FaUsers, FaCalendarAlt } from "react-icons/fa";

const Dashboard = () => {
  const { user } = useAuth();
  const userRole = user?.role || "Passenger";

  const summaryCards = [
    { label: "Air Booking", val: "38,950", icon: FaPlane, color: "bg-[#2D31FA]" },
    { label: "Total Bookings", val: "29,192", icon: FaTicketAlt, color: "bg-[#1CCCFE]" },
    { label: "Active Users", val: "10,249", icon: FaUsers, color: "bg-[#151D48]" },
  ];

  return (
    <div className="space-y-8">
      {/* 1. TOP SECTION: STATS & PROFILE GRID */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Statistics Cards (Left 8 Units) */}
        <div className="col-span-12 xl:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {summaryCards.map((card, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] shadow-sm flex items-center gap-5 border border-white/50 dark:border-slate-800 hover:shadow-md transition-shadow">
              <div className={`p-4 rounded-3xl text-white text-2xl ${card.color} shadow-lg shadow-blue-200/20`}>
                <card.icon />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{card.label}</p>
                <p className="text-3xl font-black text-slate-800 dark:text-white mt-1 tracking-tighter">{card.val}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Profile Card (Right 4 Units) */}
        <div className="col-span-12 xl:col-span-4 bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-white/50 dark:border-slate-800 flex items-center justify-between">
            <div className="text-left">
                <p className="text-[10px] font-black text-[#2D31FA] uppercase tracking-[0.2em]">System {userRole}</p>
                <h4 className="text-2xl font-black text-slate-800 dark:text-white mt-1">{user?.name || "Zainab Zahid"}</h4>
                <div className="mt-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Active Session</span>
                </div>
            </div>
            <div className="w-20 h-20 rounded-3xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border-4 border-[#F4F7FE] dark:border-slate-950 shadow-inner">
                <span className="text-2xl font-black text-slate-400">ZZ</span>
            </div>
        </div>
      </div>

      {/* 2. MIDDLE SECTION: ANALYTICS & CALENDAR */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Revenue Chart Area */}
        <div className="col-span-12 xl:col-span-8 bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-sm border border-white/50 dark:border-slate-800">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Revenue Overview</h3>
            <select className="bg-slate-50 dark:bg-slate-800 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest border-none outline-none cursor-pointer">
              <option>This Year</option>
              <option>Last Quarter</option>
            </select>
          </div>
          <div className="h-80 w-full bg-slate-50/50 dark:bg-slate-800/30 rounded-[2.5rem] border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center">
              <div className="w-16 h-1 w-32 bg-slate-200 dark:bg-slate-700 rounded-full mb-4 animate-pulse"></div>
              <p className="text-slate-300 dark:text-slate-600 font-black uppercase tracking-[0.3em] text-[10px]">Analytics Module Loading</p>
          </div>
        </div>

        {/* Booking Calendar */}
        <div className="col-span-12 xl:col-span-4 bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-sm border border-white/50 dark:border-slate-800 flex flex-col">
          <h3 className="text-xl font-black text-slate-800 dark:text-white mb-6">Booking Calendar</h3>
          <div className="flex-1 bg-blue-50/30 dark:bg-blue-900/10 rounded-[2rem] flex flex-col items-center justify-center text-blue-600 border border-blue-100/50">
             <FaCalendarAlt className="text-6xl mb-4 opacity-10" />
             <p className="text-lg font-black tracking-tight">April 2026</p>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Terminal Schedule</p>
          </div>
          <button className="w-full mt-8 bg-[#2D31FA] text-white py-5 rounded-[1.5rem] font-black text-xs tracking-[0.2em] shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all uppercase">
            Initialize Booking
          </button>
        </div>
      </div>

      {/* 3. BOTTOM SECTION: TABLES & SCHEDULES */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Latest Bookings Table */}
        <div className="col-span-12 xl:col-span-8 bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-sm border border-white/50 dark:border-slate-800">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-black text-slate-800 dark:text-white">Recent Transactions</h3>
            <button className="text-[10px] font-black uppercase tracking-widest text-[#2D31FA] hover:underline">Export Data</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-y-3">
              <thead>
                <tr className="text-slate-400 text-[10px] uppercase tracking-[0.25em] font-black">
                  <th className="px-4 pb-4">PNR</th>
                  <th className="px-4 pb-4">Passenger</th>
                  <th className="px-4 pb-4">Amount</th>
                  <th className="px-4 pb-4">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { pnr: "02GFD5", name: "Jane Cooper", price: "$13,149.00", status: "Ticketed", color: "text-emerald-500 bg-emerald-500/10" },
                  { pnr: "02HD4H", name: "Guy Hawkins", price: "$14,172.00", status: "On hold", color: "text-red-500 bg-red-500/10" },
                ].map((row, i) => (
                  <tr key={i} className="group bg-slate-50/50 dark:bg-slate-800/20 hover:bg-white dark:hover:bg-slate-800 transition-all">
                    <td className="px-6 py-5 font-black text-slate-900 dark:text-white rounded-l-3xl">{row.pnr}</td>
                    <td className="px-6 py-5 font-bold text-slate-500">{row.name}</td>
                    <td className="px-6 py-5 font-black text-[#2D31FA]">{row.price}</td>
                    <td className="px-6 py-5 rounded-r-3xl">
                      <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest ${row.color}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Flight Schedule List */}
        <div className="col-span-12 xl:col-span-4 bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-sm border border-white/50 dark:border-slate-800">
          <h3 className="text-xl font-black text-slate-800 dark:text-white mb-8">Active Schedule</h3>
          <div className="space-y-4">
            {[
              { time: "16:30", price: "$294", code: "VP-702", color: "bg-blue-600" },
              { time: "20:30", price: "$280", code: "UB-404", color: "bg-cyan-500" },
            ].map((f, i) => (
              <div key={i} className="p-5 bg-slate-50/50 dark:bg-slate-800/40 rounded-[2rem] flex justify-between items-center border border-transparent hover:border-[#2D31FA]/30 transition-all group">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl ${f.color} flex items-center justify-center text-white shadow-lg`}>
                    <FaPlane className="rotate-45" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-800 dark:text-white">{f.time}</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{f.code}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-[#2D31FA]">{f.price}</p>
                  <p className="text-[9px] font-black text-emerald-500 uppercase">Confirmed</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
import React, { useState } from 'react';
import { FaPlaneDeparture, FaPlus, FaTrashAlt, FaEdit, FaCheckCircle } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ManageFlights = () => {
  // Local state for managing the flight list (Admin only)
  const [flights, setFlights] = useState([
    { id: 1, flightNo: 'EK-802', route: 'DXB ➔ RUH', time: '16:30', status: 'On Time' },
    { id: 2, flightNo: 'QR-301', route: 'DOH ➔ LHR', time: '08:45', status: 'Delayed' },
    { id: 3, flightNo: 'PK-785', route: 'ISB ➔ MAN', time: '12:15', status: 'On Time' },
  ]);

  const [newFlight, setNewFlight] = useState({ flightNo: '', route: '', time: '' });

  const handleAddFlight = (e) => {
    e.preventDefault();
    if (!newFlight.flightNo || !newFlight.route) return toast.error("Please fill all fields");
    
    const flightEntry = { ...newFlight, id: Date.now(), status: 'On Time' };
    setFlights([flightEntry, ...flights]);
    setNewFlight({ flightNo: '', route: '', time: '' });
    toast.success("New flight added to schedule!");
  };

  const handleDelete = (id) => {
    setFlights(flights.filter(f => f.id !== id));
    toast.error("Flight removed from system");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* Header Section */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-white/50 dark:border-slate-800">
        <h1 className="text-3xl font-black text-slate-800 dark:text-white">Flight Management</h1>
        <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mt-1">Global Schedule Control</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* ADD NEW FLIGHT FORM (4 Units) */}
        <div className="lg:col-span-4">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-white/50 dark:border-slate-800 sticky top-24">
            <div className="flex items-center gap-3 mb-6 text-blue-600">
              <FaPlaneDeparture size={24} />
              <h2 className="text-xl font-black text-slate-800 dark:text-white">Schedule Flight</h2>
            </div>
            
            <form onSubmit={handleAddFlight} className="space-y-5">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Flight Number</label>
                <input 
                  type="text" 
                  value={newFlight.flightNo}
                  onChange={(e) => setNewFlight({...newFlight, flightNo: e.target.value})}
                  className="w-full mt-2 p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl outline-none focus:ring-2 ring-blue-500 font-bold text-sm" 
                  placeholder="e.g. EK-202" 
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Route (From ➔ To)</label>
                <input 
                  type="text" 
                  value={newFlight.route}
                  onChange={(e) => setNewFlight({...newFlight, route: e.target.value})}
                  className="w-full mt-2 p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl outline-none focus:ring-2 ring-blue-500 font-bold text-sm" 
                  placeholder="JED ➔ DXB" 
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Departure Time</label>
                <input 
                  type="time" 
                  value={newFlight.time}
                  onChange={(e) => setNewFlight({...newFlight, time: e.target.value})}
                  className="w-full mt-2 p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl outline-none focus:ring-2 ring-blue-500 font-bold text-sm text-slate-500" 
                />
              </div>
              <button className="w-full bg-[#2D31FA] text-white py-4 rounded-2xl font-black text-sm tracking-widest shadow-xl shadow-blue-200/50 flex items-center justify-center gap-2 hover:bg-blue-700 transition-all">
                <FaPlus /> ADD TO SYSTEM
              </button>
            </form>
          </div>
        </div>

        {/* ACTIVE SCHEDULE TABLE (8 Units) */}
        <div className="lg:col-span-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-white/50 dark:border-slate-800">
            <h3 className="text-xl font-black text-slate-800 dark:text-white mb-8">Active Air Schedule</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-400 text-[10px] uppercase tracking-[0.2em] font-black border-b border-slate-50 dark:border-slate-800">
                    <th className="pb-6 pl-4">Flight Info</th>
                    <th className="pb-6">Route</th>
                    <th className="pb-6">Time</th>
                    <th className="pb-6">Status</th>
                    <th className="pb-6 text-right pr-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  {flights.map((f) => (
                    <tr key={f.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="py-6 pl-4 font-black text-blue-600">{f.flightNo}</td>
                      <td className="py-6">{f.route}</td>
                      <td className="py-6">{f.time}</td>
                      <td className="py-6">
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${f.status === 'On Time' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                          {f.status}
                        </span>
                      </td>
                      <td className="py-6 text-right pr-4">
                        <div className="flex justify-end gap-2">
                          <button className="p-2 text-slate-400 hover:text-blue-500 transition-all"><FaEdit /></button>
                          <button onClick={() => handleDelete(f.id)} className="p-2 text-slate-400 hover:text-red-500 transition-all"><FaTrashAlt /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default ManageFlights;
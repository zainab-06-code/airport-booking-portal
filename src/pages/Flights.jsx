import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FaPlane, FaSearch, FaFilter, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Flights = () => {
  const { addBooking } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  // Dummy Data for Flights
  const allFlights = [
    { id: 1, flightNo: 'EK-802', from: 'Dubai (DXB)', to: 'Riyadh (RUH)', time: '16:30', duration: '2h 15m', price: 294, type: 'Economy' },
    { id: 2, flightNo: 'QR-301', from: 'Doha (DOH)', to: 'London (LHR)', time: '08:45', duration: '7h 30m', price: 850, type: 'Business' },
    { id: 3, flightNo: 'PK-785', from: 'Islamabad (ISB)', to: 'Manchester (MAN)', time: '12:15', duration: '8h 10m', price: 620, type: 'Economy' },
    { id: 4, flightNo: 'EY-202', from: 'Abu Dhabi (AUH)', to: 'Paris (CDG)', time: '22:30', duration: '7h 45m', price: 740, type: 'First Class' },
    { id: 5, flightNo: 'SV-112', from: 'Jeddah (JED)', to: 'New York (JFK)', time: '01:00', duration: '14h 20m', price: 1100, type: 'Economy' },
    { id: 6, flightNo: 'TK-190', from: 'Istanbul (IST)', to: 'Berlin (BER)', time: '10:50', duration: '3h 05m', price: 320, type: 'Business' },
  ];

  // Real-time filtering logic
  const filteredFlights = allFlights.filter(flight => 
    flight.to.toLowerCase().includes(searchTerm.toLowerCase()) || 
    flight.flightNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    flight.from.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBooking = (flight) => {
    addBooking({
      pnr: Math.random().toString(36).substring(2, 8).toUpperCase(),
      passenger: "Zainab Zahid",
      flight: flight.flightNo,
      amount: `$${flight.price}`,
      destination: flight.to
    });
    toast.success(`Flight ${flight.flightNo} booked successfully!`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Search Header */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-white/50 dark:border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black text-slate-800 dark:text-white">Available Flights</h1>
            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mt-1">Global Terminal Access</p>
          </div>
          
          <div className="relative flex-1 max-w-md">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by city or flight number..."
              className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl outline-none focus:ring-2 ring-blue-500 transition-all font-medium"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <button className="flex items-center gap-2 px-6 py-4 bg-slate-100 dark:bg-slate-800 rounded-2xl text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-200 transition-all">
            <FaFilter /> Filters
          </button>
        </div>
      </div>

      {/* Flights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredFlights.length > 0 ? (
          filteredFlights.map((flight) => (
            <div key={flight.id} className="bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-white/50 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              {/* Card Top: Flight Path */}
              <div className="p-8 bg-blue-600 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <FaPlane size={80} className="rotate-45" />
                </div>
                
                <div className="flex justify-between items-center relative z-10">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Departure</p>
                    <h2 className="text-2xl font-black">{flight.from.split(' ')[0]}</h2>
                    <p className="text-xs opacity-60">{flight.from.match(/\(([^)]+)\)/)[1]}</p>
                  </div>
                  
                  <div className="flex flex-col items-center flex-1 px-4">
                    <FaPlane className="rotate-45 text-xl mb-1" />
                    <div className="w-full h-[2px] bg-white/30 relative">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <p className="text-[10px] font-bold mt-2">{flight.duration}</p>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Arrival</p>
                    <h2 className="text-2xl font-black">{flight.to.split(' ')[0]}</h2>
                    <p className="text-xs opacity-60">{flight.to.match(/\(([^)]+)\)/)[1]}</p>
                  </div>
                </div>
              </div>

              {/* Card Bottom: Details */}
              <div className="p-8 space-y-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-tighter">
                    <FaClock /> {flight.time}
                  </div>
                  <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{flight.type}</span>
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Price</p>
                    <p className="text-3xl font-black text-slate-800 dark:text-white">${flight.price}</p>
                  </div>
                  <button 
                    onClick={() => handleBooking(flight)}
                    className="bg-[#2D31FA] text-white px-8 py-3 rounded-2xl font-black text-xs tracking-widest shadow-lg shadow-blue-200/50 hover:bg-blue-700 transition-all active:scale-95"
                  >
                    BOOK NOW
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center bg-white dark:bg-slate-900 rounded-[2.5rem]">
            <p className="text-slate-400 font-bold">No flights found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Flights;
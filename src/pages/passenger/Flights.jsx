import React from 'react';
import Sidebar from '../../components/Sidebar';
import { FLIGHTS } from '../../data/dummyData';
import { FaPlaneDeparture } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Flights = () => {
  const handleBook = (flightNo) => {
    toast.success(`Flight ${flightNo} selected! Proceed to seats.`);
  };

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Available Flights</h1>
        <div className="grid gap-6">
          {FLIGHTS.map((flight) => (
            <div key={flight.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-blue-50 text-blue-600 rounded-full"><FaPlaneDeparture size={24} /></div>
                <div>
                  <h3 className="text-xl font-bold">{flight.flightNo} → {flight.destination}</h3>
                  <p className="text-slate-500">Departure: {flight.time}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-blue-600">${flight.price}</p>
                <button 
                  onClick={() => handleBook(flight.flightNo)}
                  className="mt-2 bg-slate-900 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-all"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Flights;
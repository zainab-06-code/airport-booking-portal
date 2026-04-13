import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const SeatSelection = () => {
  const [selectedSeat, setSelectedSeat] = useState(null);
  const navigate = useNavigate();
  const seats = Array.from({ length: 24 }, (_, i) => i + 1);

  const handleConfirm = () => {
    if (!selectedSeat) return toast.error("Please select a seat!");
    toast.success(`Seat ${selectedSeat} reserved!`);
    navigate('/dashboard');
  };

  return (
    <div className="flex flex-col items-center p-10 bg-white rounded-3xl shadow-xl max-w-md mx-auto mt-20">
      <h2 className="text-2xl font-bold mb-6">Select Your Seat</h2>
      <div className="w-full bg-slate-200 h-8 mb-10 rounded-t-full text-center text-xs pt-2 text-slate-500 font-bold">FRONT OF PLANE</div>
      
      <div className="grid grid-cols-4 gap-4 mb-10">
        {seats.map(seat => (
          <button
            key={seat}
            onClick={() => setSelectedSeat(seat)}
            className={`w-12 h-12 rounded-lg font-bold transition-all ${
              selectedSeat === seat ? 'bg-blue-600 text-white' : 'bg-slate-100 hover:bg-blue-100 text-slate-600'
            }`}
          >
            {seat}
          </button>
        ))}
      </div>

      <button 
        onClick={handleConfirm}
        className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-blue-600 transition-all"
      >
        Confirm Selection
      </button>
    </div>
  );
};

export default SeatSelection;
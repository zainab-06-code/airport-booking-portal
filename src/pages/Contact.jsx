import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name.length < 3) return toast.error("Name too short!");
    if (!formData.email.includes("@")) return toast.error("Invalid email!");
    
    toast.success("Support ticket created!");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 ml-64 bg-slate-50 min-h-screen">
        <Navbar />
        <main className="p-10 max-w-3xl mx-auto">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
            <h1 className="text-3xl font-bold mb-2">Contact Support</h1>
            <p className="text-slate-500 mb-8">Average response time: 2 hours</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full p-4 bg-slate-50 border rounded-2xl outline-blue-500" 
                    placeholder="Zainab Zahid"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full p-4 bg-slate-50 border rounded-2xl outline-blue-500" 
                    placeholder="zainab@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                <textarea 
                  rows="5"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full p-4 bg-slate-50 border rounded-2xl outline-blue-500" 
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button className="w-full bg-blue-600 text-white p-4 rounded-2xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
                Submit Ticket
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Contact;
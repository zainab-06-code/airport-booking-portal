import React from 'react';
import { FaUserShield, FaUserEdit, FaTrashAlt, FaSearch, FaUserCircle } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Users = () => {
  const users = [
    { id: 1, name: 'Zainab Zahid', role: 'Admin', email: 'zainab@example.com', status: 'Active' },
    { id: 2, name: 'Usama Aslam', role: 'Employee', email: 'usama@example.com', status: 'Active' },
    { id: 3, name: 'John Doe', role: 'Passenger', email: 'john@example.com', status: 'Inactive' },
    { id: 4, name: 'Sarah Connor', role: 'Passenger', email: 'sarah.c@skyair.com', status: 'Active' },
  ];

  const handleRevoke = (name) => {
    toast.error(`Access revoked for ${name}`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* Page Header & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-white/50 dark:border-slate-800 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-slate-800 dark:text-white">System Users</h1>
            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mt-1">Manage portal access levels</p>
          </div>
          <div className="relative w-64">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Filter users..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-sm outline-none focus:ring-2 ring-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Small Stats Card */}
        <div className="lg:col-span-4 bg-blue-600 p-8 rounded-[2.5rem] shadow-lg shadow-blue-200/50 flex items-center justify-between text-white">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Total Users</p>
            <h2 className="text-4xl font-black">1,284</h2>
          </div>
          <FaUserShield size={40} className="opacity-30" />
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-sm border border-white/50 dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 text-[10px] uppercase tracking-[0.2em] font-black border-b border-slate-50 dark:border-slate-800">
                <th className="pb-6 pl-4">User Profile</th>
                <th className="pb-6">Role</th>
                <th className="pb-6">Status</th>
                <th className="pb-6 text-right pr-4">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm font-bold text-slate-700 dark:text-slate-300">
              {users.map((user) => (
                <tr key={user.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="py-5 pl-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                      <FaUserCircle size={24} />
                    </div>
                    <div>
                      <p className="text-slate-800 dark:text-white font-black leading-tight">{user.name}</p>
                      <p className="text-xs text-slate-400 font-medium">{user.email}</p>
                    </div>
                  </td>
                  <td className="py-5">
                    <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                      user.role === 'Admin' ? 'bg-purple-100 text-purple-700' : 
                      user.role === 'Employee' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-5">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
                      <span className="text-xs font-bold text-slate-500">{user.status}</span>
                    </div>
                  </td>
                  <td className="py-5 text-right pr-4">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                        <FaUserEdit size={18} />
                      </button>
                      <button 
                        onClick={() => handleRevoke(user.name)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                      >
                        <FaTrashAlt size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;
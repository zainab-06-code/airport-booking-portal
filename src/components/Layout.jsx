import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-[#F4F7FE] dark:bg-slate-950 transition-colors duration-300">
      
      {/* 1. Sidebar: Fixed and locked to the left */}
      <aside className="w-64 fixed inset-y-0 left-0 z-50 shadow-2xl">
        <Sidebar />
      </aside>

      {/* 2. Main Area: ml-64 creates the perfect gap for the Sidebar */}
      <div className="flex-1 ml-64 flex flex-col min-w-0 min-h-screen">
        
        {/* Navbar: Sticky at the very top */}
        <header className="sticky top-0 z-40 bg-[#F4F7FE]/90 dark:bg-slate-950/90 backdrop-blur-xl border-b border-slate-200/50">
          <Navbar />
        </header>

        {/* Page Content: This is where Dashboard/Flights will render */}
        <main className="p-6 lg:p-8 flex-grow">
          {/* Inner container to keep things centered and aligned */}
          <div className="max-w-[1600px] mx-auto w-full animate-in fade-in slide-in-from-bottom-3 duration-700">
            {children}
          </div>
        </main>

        {/* Clean Footer */}
        <footer className="p-8 text-center border-t border-slate-200/20">
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.4em]">
            SkyPortal Terminal Management • v1.0.4 • © 2026 Zainab Zahid
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
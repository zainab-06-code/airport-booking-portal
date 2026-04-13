import React, { createContext, useState, useContext, useEffect, useMemo } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('airport_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [bookings, setBookings] = useState(() => {
    try {
      const savedBookings = localStorage.getItem('all_bookings');
      return savedBookings ? JSON.parse(savedBookings) : [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    localStorage.setItem('all_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('airport_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('airport_user');
  };

  const registerUser = (newUser) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email.toLowerCase() === newUser.email.toLowerCase())) {
      throw new Error("Email already registered");
    }
    const updatedUsers = [...users, newUser];
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  const addBooking = (newBooking) => {
    const bookingWithId = {
      ...newBooking,
      id: `FL-${Math.random().toString(36).substr(2, 7).toUpperCase()}`,
      date: new Date().toLocaleDateString(),
      status: 'Confirmed'
    };
    setBookings(prev => [bookingWithId, ...prev]);
  };

  const value = useMemo(() => ({
    user, 
    login, 
    logout, 
    registerUser,
    bookings, 
    addBooking,
    loading
  }), [user, bookings, loading]);

  return (
    <AuthContext.Provider value={value}>
      {!loading ? children : (
        <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-900 text-blue-400">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <span className="font-black tracking-widest uppercase italic">ZEES SKYAIR</span>
        </div>
      )}
    </AuthContext.Provider>
  );
};

// Standard function declaration fixes the Vite HMR incompatibility
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
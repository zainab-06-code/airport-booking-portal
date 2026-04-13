import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // 1. Handle the "Loading" state to prevent accidental redirects on refresh
  if (loading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-900 text-white">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="font-medium tracking-widest uppercase text-xs text-slate-400">Verifying Credentials...</p>
      </div>
    );
  }

  // 2. If no user is logged in, redirect to Login
  // We save the "state" so we can redirect them back to where they were after login
  if (!user) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // 3. If user exists but doesn't have the right role (e.g., Passenger trying to see Admin)
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  // 4. Everything is fine, show the page
  return children;
};

export default ProtectedRoute;
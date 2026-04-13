import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context & Security
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register'; // Added for registration
import Dashboard from './pages/Dashboard';
import Flights from './pages/Flights';
import Contact from './pages/Contact';
import Users from './pages/admin/Users';
import ManageFlights from './pages/admin/ManageFlights';
import Bookings from './pages/passenger/Bookings';

function App() {
  const { user } = useAuth();

  return (
    <>
      {/* Premium Toast Notifications */}
      <Toaster 
        position="top-right" 
        toastOptions={{
          duration: 3000,
          style: {
            background: '#151D48',
            color: '#fff',
            borderRadius: '1.25rem',
            fontSize: '14px',
            fontWeight: 'bold',
            padding: '16px'
          }
        }} 
      />

      <Routes>
        {/* --- PUBLIC ROUTES --- */}
        {/* Redirect "/" to login if not authenticated, else dashboard */}
        <Route 
          path="/" 
          element={!user ? <Navigate to="/login" replace /> : <Navigate to="/dashboard" replace />} 
        />
        
        <Route 
          path="/login" 
          element={!user ? <Login /> : <Navigate to="/dashboard" replace />} 
        />

        <Route 
          path="/register" 
          element={!user ? <Register /> : <Navigate to="/dashboard" replace />} 
        />

        {/* --- PROTECTED ROUTES (Wrapped in Layout) --- */}
        
        {/* Shared: Dashboard */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['passenger', 'admin', 'employee']}>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          } 
        />

        {/* Passenger: Search & Book Flights */}
        <Route 
          path="/flights" 
          element={
            <ProtectedRoute allowedRoles={['passenger', 'admin']}>
              <Layout>
                <Flights />
              </Layout>
            </ProtectedRoute>
          } 
        />

        {/* Passenger: View Personal Tickets */}
        <Route 
          path="/my-bookings" 
          element={
            <ProtectedRoute allowedRoles={['passenger']}>
              <Layout>
                <Bookings />
              </Layout>
            </ProtectedRoute>
          } 
        />

        {/* Admin: User Access Management */}
        <Route 
          path="/users" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Layout>
                <Users />
              </Layout>
            </ProtectedRoute>
          } 
        />

        {/* Admin: Flight Schedule Control */}
        <Route 
          path="/manage-flights" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Layout>
                <ManageFlights />
              </Layout>
            </ProtectedRoute>
          } 
        />

        {/* Shared: Support Portal */}
        <Route 
          path="/contact" 
          element={
            <ProtectedRoute allowedRoles={['passenger', 'admin', 'employee']}>
              <Layout>
                <Contact />
              </Layout>
            </ProtectedRoute>
          } 
        />

        {/* Fallback: Safety Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
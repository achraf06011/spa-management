import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import Home           from './pages/Home';
import Services        from './pages/Services';
import Booking         from './pages/Booking';
import About           from './pages/About';
import Contact         from './pages/Contact';
import Login           from './pages/Login';
import Register        from './pages/Register';
import VerifyEmail     from './pages/VerifyEmail';
import ForgotPassword  from './pages/ForgotPassword';

import ClientDashboard from './pages/client/Dashboard';
import MyBookings      from './pages/client/MyBookings';

import AdminDashboard    from './pages/admin/AdminDashboard';
import AdminServices     from './pages/admin/AdminServices';
import AdminEmployees    from './pages/admin/AdminEmployees';
import AdminReservations from './pages/admin/AdminReservations';
import AdminProducts     from './pages/admin/AdminProducts';
import AdminClients      from './pages/admin/AdminClients';
import AdminStats        from './pages/admin/AdminStats';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public */}
        <Route path="/"          element={<Home />} />
        <Route path="/services"  element={<Services />} />
        <Route path="/booking"   element={<Booking />} />
        <Route path="/about"     element={<About />} />
        <Route path="/contact"   element={<Contact />} />
        <Route path="/login"            element={<Login />} />
        <Route path="/register"         element={<Register />} />
        <Route path="/verify-email"     element={<VerifyEmail />} />
        <Route path="/forgot-password"  element={<ForgotPassword />} />

        {/* Client */}
        <Route element={<ProtectedRoute role="client" />}>
          <Route path="/client"          element={<ClientDashboard />} />
          <Route path="/client/bookings" element={<MyBookings />} />
        </Route>

        {/* Admin */}
        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="/admin"               element={<AdminDashboard />} />
          <Route path="/admin/services"      element={<AdminServices />} />
          <Route path="/admin/employees"     element={<AdminEmployees />} />
          <Route path="/admin/reservations"  element={<AdminReservations />} />
          <Route path="/admin/products"      element={<AdminProducts />} />
          <Route path="/admin/clients"       element={<AdminClients />} />
          <Route path="/admin/stats"         element={<AdminStats />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}

import { Routes, Route } from 'react-router-dom';
import LoginPage from '../components/LoginPage';
import RegisterPage from '../components/RegisterPage';
import DashboardLayout from '../components/DashboardLayout';
import Dashboard from '../components/Dashboard';
import TransactionsPage from '../components/TransactionsPage';
import ProfileCard from '../components/ProfileCard';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      
      {/* Dashboard Routes */}
      <Route path="/" element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        <Route path="/profile" element={<ProfileCard />} />
        <Route path="/cards" element={<div>Cards Page</div>} />
        <Route path="/bank-accounts" element={<div>Bank Accounts Page</div>} />
        <Route path="/notifications" element={<div>Notifications Page</div>} />
        <Route path="/settings" element={<div>Settings Page</div>} />
      </Route>
    </Routes>
  );
}
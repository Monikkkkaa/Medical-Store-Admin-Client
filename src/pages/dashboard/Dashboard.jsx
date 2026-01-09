import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Users, Pill, ShoppingCart, AlertTriangle, TrendingUp, Activity } from 'lucide-react';
import { fetchDashboardStats } from '../../store/slices/orderSlice';
import StatCard from '../../components/dashboard/StatCard';
import Loader from '../../components/common/Loader';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { stats, loading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Simple Header */}
      <div className="bg-white rounded-lg p-6 mb-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-gray-800 mb-1">Medical Store Dashboard</h1>
        <p className="text-gray-600">Manage your pharmacy with ease and efficiency</p>
      </div>

      {/* Stats Grid */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Users"
            value={stats.totalUsers}
            icon={Users}
            color="blue"
            trend={{ type: 'up', value: 12 }}
          />
          <StatCard
            title="Total Medicines"
            value={stats.totalMedicines}
            icon={Pill}
            color="green"
            trend={{ type: 'up', value: 8 }}
          />
          <StatCard
            title="Total Orders"
            value={stats.totalOrders}
            icon={ShoppingCart}
            color="purple"
            trend={{ type: 'up', value: 15 }}
          />
          <StatCard
            title="Low Stock Alerts"
            value={stats.lowStockMedicines}
            icon={AlertTriangle}
            color="red"
            trend={{ type: 'down', value: 5 }}
          />
        </div>
      )}
    </div>
  );
};

export default Dashboard;
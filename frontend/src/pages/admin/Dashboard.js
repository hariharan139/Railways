import React, { useState, useEffect } from 'react';
import { FaUsers, FaTrain, FaTicketAlt, FaRupeeSign, FaChartLine, FaCalendarAlt, FaMapMarkerAlt, FaClock, FaStar, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTrains: 0,
    totalBookings: 0,
    totalRevenue: 0
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, bookingsRes] = await Promise.all([
        axios.get('/api/admin/stats'),
        axios.get('/api/admin/recent-bookings')
      ]);

      setStats(statsRes.data.data);
      setRecentBookings(bookingsRes.data.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon: Icon, color, change, changeType }) => (
    <div className="card-hover group">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-neutral-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-neutral-900">{value}</p>
          {change && (
            <div className="flex items-center mt-2">
              {changeType === 'up' ? (
                <FaArrowUp className="h-3 w-3 text-success-500 mr-1" />
              ) : (
                <FaArrowDown className="h-3 w-3 text-danger-500 mr-1" />
              )}
              <span className={`text-xs font-medium ${changeType === 'up' ? 'text-success-600' : 'text-danger-600'}`}>
                {change}% from last month
              </span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );

  const BookingCard = ({ booking }) => (
    <div className="card-hover group">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
            <FaTicketAlt className="h-5 w-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-neutral-900">#{booking.bookingId}</h4>
            <p className="text-sm text-neutral-600">{booking.userName}</p>
          </div>
        </div>
        <div className={`badge-${booking.status === 'confirmed' ? 'success' : booking.status === 'pending' ? 'warning' : 'danger'}`}>
          {booking.status}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FaMapMarkerAlt className="h-4 w-4 text-primary-500" />
            <span className="text-sm text-neutral-700">{booking.source}</span>
          </div>
          <div className="flex-1 mx-3 border-t border-dashed border-neutral-300"></div>
          <div className="flex items-center space-x-2">
            <FaMapMarkerAlt className="h-4 w-4 text-accent-500" />
            <span className="text-sm text-neutral-700">{booking.destination}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-neutral-600">
          <div className="flex items-center space-x-2">
            <FaCalendarAlt className="h-4 w-4" />
            <span>{new Date(booking.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center space-x-2">
            <FaClock className="h-4 w-4" />
            <span>{booking.trainName}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
          <div className="flex items-center space-x-2">
            <FaRupeeSign className="h-4 w-4 text-success-500" />
            <span className="font-semibold text-success-600">₹{booking.amount}</span>
          </div>
          <div className="flex items-center space-x-1">
            <FaStar className="h-3 w-3 text-warning-400" />
            <span className="text-xs text-neutral-500">Premium</span>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-neutral-200 rounded-lg w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 bg-neutral-200 rounded-2xl"></div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-96 bg-neutral-200 rounded-2xl"></div>
              <div className="h-96 bg-neutral-200 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gradient font-display mb-2">
            Admin Dashboard
          </h1>
          <p className="text-neutral-600">
            Welcome back! Here's what's happening with your railway booking system.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Users"
            value={stats.totalUsers?.toLocaleString() || '0'}
            icon={FaUsers}
            color="from-primary-500 to-primary-600"
            change="12"
            changeType="up"
          />
          <StatCard
            title="Active Trains"
            value={stats.totalTrains?.toLocaleString() || '0'}
            icon={FaTrain}
            color="from-accent-500 to-accent-600"
            change="8"
            changeType="up"
          />
          <StatCard
            title="Total Bookings"
            value={stats.totalBookings?.toLocaleString() || '0'}
            icon={FaTicketAlt}
            color="from-success-500 to-success-600"
            change="15"
            changeType="up"
          />
          <StatCard
            title="Revenue"
            value={`₹${stats.totalRevenue?.toLocaleString() || '0'}`}
            icon={FaRupeeSign}
            color="from-warning-500 to-warning-600"
            change="23"
            changeType="up"
          />
        </div>

        {/* Charts and Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Revenue Chart */}
          <div className="card-gradient">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-neutral-900">Revenue Overview</h3>
              <div className="flex items-center space-x-2">
                <FaChartLine className="h-5 w-5 text-primary-500" />
                <span className="text-sm text-neutral-600">Last 30 days</span>
              </div>
            </div>
            
            <div className="h-64 flex items-end justify-between space-x-2">
              {[65, 78, 90, 85, 95, 88, 92, 87, 94, 89, 96, 91, 88, 93, 89, 95, 92, 87, 90, 94, 88, 91, 89, 93, 87, 90, 92, 88, 95, 91].map((height, index) => (
                <div
                  key={index}
                  className="flex-1 bg-gradient-to-t from-primary-500 to-primary-600 rounded-t-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-300 cursor-pointer"
                  style={{ height: `${height}%` }}
                ></div>
              ))}
            </div>
            
            <div className="mt-4 flex items-center justify-between text-sm text-neutral-600">
              <span>₹0</span>
              <span>₹50K</span>
              <span>₹100K</span>
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="card-gradient">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-neutral-900">Recent Bookings</h3>
              <button className="btn-ghost text-sm">
                View All
              </button>
            </div>
            
            <div className="space-y-4 max-h-64 overflow-y-auto scrollbar-thin">
              {recentBookings.length > 0 ? (
                recentBookings.map((booking) => (
                  <BookingCard key={booking._id} booking={booking} />
                ))
              ) : (
                <div className="text-center py-8">
                  <FaTicketAlt className="h-12 w-12 text-neutral-300 mx-auto mb-4" />
                  <p className="text-neutral-500">No recent bookings</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-neutral-900 mb-6">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button className="card-hover group text-left p-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <FaTrain className="h-6 w-6 text-white" />
              </div>
              <h4 className="font-semibold text-neutral-900 mb-2">Add New Train</h4>
              <p className="text-sm text-neutral-600">Schedule a new train route</p>
            </button>
            
            <button className="card-hover group text-left p-6">
              <div className="w-12 h-12 bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <FaUsers className="h-6 w-6 text-white" />
              </div>
              <h4 className="font-semibold text-neutral-900 mb-2">Manage Users</h4>
              <p className="text-sm text-neutral-600">View and manage user accounts</p>
            </button>
            
            <button className="card-hover group text-left p-6">
              <div className="w-12 h-12 bg-gradient-to-br from-success-500 to-success-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <FaChartLine className="h-6 w-6 text-white" />
              </div>
              <h4 className="font-semibold text-neutral-900 mb-2">View Reports</h4>
              <p className="text-sm text-neutral-600">Generate detailed reports</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 
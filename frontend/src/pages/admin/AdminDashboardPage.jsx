import React, { useState, useEffect } from 'react';
import { useNavigate, Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { 
  LayoutDashboard, ShoppingBag, Package, Settings, LogOut, Menu, X, 
  Sparkles, TrendingUp, Clock, CheckCircle, Truck, IndianRupee,
  ChevronRight, Eye, RefreshCw
} from 'lucide-react';
import { Button } from '../../components/ui/button';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { admin, logout, getAuthHeader } = useAuth();
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dashboard, setDashboard] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
    fetchOrders();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await axios.get(`${API}/admin/dashboard`, {
        headers: getAuthHeader()
      });
      setDashboard(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
      if (error.response?.status === 401) {
        logout();
        navigate('/admin/login');
      }
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${API}/admin/orders`, {
        headers: getAuthHeader()
      });
      setOrders(response.data.orders || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`${API}/admin/orders/${orderId}/status`, 
        { status: newStatus },
        { headers: getAuthHeader() }
      );
      fetchOrders();
      fetchDashboard();
    } catch (error) {
      console.error('Error updating order:', error);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      new: 'bg-blue-100 text-blue-700',
      preparing: 'bg-amber-100 text-amber-700',
      out_for_delivery: 'bg-purple-100 text-purple-700',
      delivered: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-700'
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const getStatusLabel = (status) => {
    const labels = {
      new: 'New',
      preparing: 'Preparing',
      out_for_delivery: 'Out for Delivery',
      delivered: 'Delivered',
      cancelled: 'Cancelled'
    };
    return labels[status] || status;
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: ShoppingBag, label: 'Orders', path: '/admin/orders' },
    { icon: Package, label: 'Products', path: '/admin/products' },
  ];

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream)' }}>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white shadow-sm p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C4956A] to-[#A67B5B] flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-semibold" style={{ color: 'var(--chocolate)' }}>Admin Panel</span>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-40 transform transition-transform duration-300 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        <div className="p-6 border-b" style={{ borderColor: 'var(--beige)' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C4956A] to-[#A67B5B] flex items-center justify-center">
              <Sparkles size={20} className="text-white" />
            </div>
            <div>
              <h2 className="font-semibold" style={{ color: 'var(--chocolate)' }}>The Sugar Story</h2>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Admin Panel</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                location.pathname === item.path
                  ? 'bg-[#C4956A] text-white'
                  : 'hover:bg-gray-100'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t" style={{ borderColor: 'var(--beige)' }}>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 pt-20 lg:pt-8 px-4 lg:px-8 pb-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-serif" style={{ color: 'var(--chocolate)' }}>Dashboard</h1>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Welcome back, Admin</p>
          </div>
          <Button
            onClick={() => { fetchDashboard(); fetchOrders(); }}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <RefreshCw size={16} />
            Refresh
          </Button>
        </div>

        {/* Stats Cards */}
        {dashboard && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <ShoppingBag size={24} className="text-blue-600" />
                </div>
                <TrendingUp size={20} className="text-green-500" />
              </div>
              <p className="text-2xl font-bold" style={{ color: 'var(--chocolate)' }}>{dashboard.paid_orders}</p>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Total Orders</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                  <Clock size={24} className="text-amber-600" />
                </div>
              </div>
              <p className="text-2xl font-bold" style={{ color: 'var(--chocolate)' }}>{dashboard.new_orders}</p>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>New Orders</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <CheckCircle size={24} className="text-green-600" />
                </div>
              </div>
              <p className="text-2xl font-bold" style={{ color: 'var(--chocolate)' }}>{dashboard.today_orders}</p>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Today's Orders</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                  <IndianRupee size={24} className="text-purple-600" />
                </div>
              </div>
              <p className="text-2xl font-bold" style={{ color: 'var(--chocolate)' }}>₹{dashboard.total_revenue?.toLocaleString()}</p>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Total Revenue</p>
            </div>
          </div>
        )}

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b flex items-center justify-between" style={{ borderColor: 'var(--beige)' }}>
            <h2 className="text-lg font-semibold" style={{ color: 'var(--chocolate)' }}>Recent Orders</h2>
            <Link to="/admin/orders" className="text-sm flex items-center gap-1" style={{ color: 'var(--caramel)' }}>
              View All <ChevronRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="p-8 text-center">
              <div className="w-8 h-8 border-4 border-[#C4956A] border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          ) : orders.length === 0 ? (
            <div className="p-8 text-center" style={{ color: 'var(--text-muted)' }}>
              No orders yet
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left p-4 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Order</th>
                    <th className="text-left p-4 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Customer</th>
                    <th className="text-left p-4 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Delivery</th>
                    <th className="text-left p-4 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Total</th>
                    <th className="text-left p-4 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Status</th>
                    <th className="text-left p-4 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 10).map(order => (
                    <tr key={order.id} className="border-t hover:bg-gray-50" style={{ borderColor: 'var(--beige)' }}>
                      <td className="p-4">
                        <p className="font-medium text-sm" style={{ color: 'var(--chocolate)' }}>{order.order_number}</p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{formatDate(order.created_at)}</p>
                      </td>
                      <td className="p-4">
                        <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{order.customer?.name}</p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{order.customer?.phone}</p>
                      </td>
                      <td className="p-4">
                        <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{order.delivery?.date}</p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{order.delivery?.time_slot}</p>
                      </td>
                      <td className="p-4">
                        <p className="font-semibold" style={{ color: 'var(--caramel-dark)' }}>₹{order.total}</p>
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.order_status)}`}>
                          {getStatusLabel(order.order_status)}
                        </span>
                      </td>
                      <td className="p-4">
                        <select
                          value={order.order_status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          className="text-sm border rounded-lg px-2 py-1"
                          style={{ borderColor: 'var(--beige)' }}
                        >
                          <option value="new">New</option>
                          <option value="preparing">Preparing</option>
                          <option value="out_for_delivery">Out for Delivery</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}

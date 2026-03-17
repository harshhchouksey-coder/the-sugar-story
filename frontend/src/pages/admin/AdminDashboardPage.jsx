import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { 
  LayoutDashboard, ShoppingBag, Package, LogOut, Menu, X, 
  Sparkles, TrendingUp, Clock, CheckCircle, IndianRupee,
  ChevronRight, RefreshCw, Cake, Phone, Calendar, User,
  MessageSquare, Filter, Eye
} from 'lucide-react';
import { Button } from '../../components/ui/button';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { admin, logout, getAuthHeader } = useAuth();
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dashboard, setDashboard] = useState(null);
  const [orders, setOrders] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderFilter, setOrderFilter] = useState('all');
  const [enquiryFilter, setEnquiryFilter] = useState('all');

  useEffect(() => {
    fetchDashboard();
    fetchOrders();
    fetchEnquiries();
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

  const fetchEnquiries = async () => {
    try {
      const response = await axios.get(`${API}/admin/enquiries`, {
        headers: getAuthHeader()
      });
      setEnquiries(response.data.enquiries || []);
    } catch (error) {
      console.error('Error fetching enquiries:', error);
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

  const updateEnquiryStatus = async (enquiryId, newStatus) => {
    try {
      await axios.put(`${API}/admin/enquiries/${enquiryId}/status`, 
        { status: newStatus },
        { headers: getAuthHeader() }
      );
      fetchEnquiries();
      fetchDashboard();
    } catch (error) {
      console.error('Error updating enquiry:', error);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      new: 'bg-blue-100 text-blue-700',
      preparing: 'bg-amber-100 text-amber-700',
      out_for_delivery: 'bg-purple-100 text-purple-700',
      delivered: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-700',
      pending: 'bg-yellow-100 text-yellow-700',
      contacted: 'bg-blue-100 text-blue-700',
      quoted: 'bg-purple-100 text-purple-700',
      confirmed: 'bg-green-100 text-green-700',
      rejected: 'bg-red-100 text-red-700'
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const getStatusLabel = (status) => {
    const labels = {
      new: 'New',
      preparing: 'Preparing',
      out_for_delivery: 'Out for Delivery',
      delivered: 'Delivered',
      cancelled: 'Cancelled',
      pending: 'Pending',
      contacted: 'Contacted',
      quoted: 'Quoted',
      confirmed: 'Confirmed',
      rejected: 'Rejected'
    };
    return labels[status] || status;
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredOrders = orderFilter === 'all' 
    ? orders 
    : orders.filter(o => o.order_status === orderFilter);

  const filteredEnquiries = enquiryFilter === 'all'
    ? enquiries
    : enquiries.filter(e => e.status === enquiryFilter);

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', tab: 'dashboard' },
    { icon: ShoppingBag, label: 'Orders', tab: 'orders', badge: dashboard?.new_orders },
    { icon: Cake, label: 'Enquiries', tab: 'enquiries', badge: dashboard?.pending_enquiries },
    { icon: Package, label: 'Products', tab: 'products' },
  ];

  const refreshAll = () => {
    setLoading(true);
    fetchDashboard();
    fetchOrders();
    fetchEnquiries();
  };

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
            <button
              key={item.tab}
              onClick={() => { setActiveTab(item.tab); setSidebarOpen(false); }}
              className={`flex items-center justify-between w-full px-4 py-3 rounded-xl transition-colors ${
                activeTab === item.tab
                  ? 'bg-[#C4956A] text-white'
                  : 'hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} />
                {item.label}
              </div>
              {item.badge > 0 && (
                <span className={`px-2 py-0.5 text-xs rounded-full ${
                  activeTab === item.tab ? 'bg-white/20' : 'bg-red-500 text-white'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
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
            <h1 className="text-2xl font-serif" style={{ color: 'var(--chocolate)' }}>
              {activeTab === 'dashboard' && 'Dashboard'}
              {activeTab === 'orders' && 'Orders'}
              {activeTab === 'enquiries' && 'Custom Cake Enquiries'}
              {activeTab === 'products' && 'Products'}
            </h1>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Welcome back, Admin</p>
          </div>
          <Button
            onClick={refreshAll}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <RefreshCw size={16} />
            Refresh
          </Button>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <>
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
                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                      <Cake size={24} className="text-purple-600" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold" style={{ color: 'var(--chocolate)' }}>{dashboard.pending_enquiries || 0}</p>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Pending Enquiries</p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                      <IndianRupee size={24} className="text-green-600" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold" style={{ color: 'var(--chocolate)' }}>₹{dashboard.total_revenue?.toLocaleString() || 0}</p>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Total Revenue</p>
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div 
                className="bg-white rounded-2xl p-6 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setActiveTab('orders')}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: 'var(--chocolate)' }}>Recent Orders</h3>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      {dashboard?.new_orders || 0} new orders to process
                    </p>
                  </div>
                  <ChevronRight size={24} style={{ color: 'var(--caramel)' }} />
                </div>
              </div>
              
              <div 
                className="bg-white rounded-2xl p-6 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setActiveTab('enquiries')}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: 'var(--chocolate)' }}>Custom Cake Enquiries</h3>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      {dashboard?.pending_enquiries || 0} pending enquiries
                    </p>
                  </div>
                  <ChevronRight size={24} style={{ color: 'var(--caramel)' }} />
                </div>
              </div>
            </div>

            {/* Recent Orders Preview */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="p-6 border-b flex items-center justify-between" style={{ borderColor: 'var(--beige)' }}>
                <h2 className="text-lg font-semibold" style={{ color: 'var(--chocolate)' }}>Recent Orders</h2>
                <button 
                  onClick={() => setActiveTab('orders')}
                  className="text-sm flex items-center gap-1" 
                  style={{ color: 'var(--caramel)' }}
                >
                  View All <ChevronRight size={16} />
                </button>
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
                <div className="divide-y" style={{ borderColor: 'var(--beige)' }}>
                  {orders.slice(0, 5).map(order => (
                    <div key={order.id} className="p-4 flex items-center justify-between">
                      <div>
                        <p className="font-medium text-sm" style={{ color: 'var(--chocolate)' }}>{order.order_number}</p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{order.customer?.name} • ₹{order.total}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.order_status)}`}>
                        {getStatusLabel(order.order_status)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between flex-wrap gap-4" style={{ borderColor: 'var(--beige)' }}>
              <h2 className="text-lg font-semibold" style={{ color: 'var(--chocolate)' }}>All Orders ({filteredOrders.length})</h2>
              <div className="flex items-center gap-2">
                <Filter size={16} style={{ color: 'var(--text-muted)' }} />
                <select 
                  value={orderFilter}
                  onChange={(e) => setOrderFilter(e.target.value)}
                  className="text-sm border rounded-lg px-3 py-2"
                  style={{ borderColor: 'var(--beige)' }}
                >
                  <option value="all">All Orders</option>
                  <option value="new">New</option>
                  <option value="preparing">Preparing</option>
                  <option value="out_for_delivery">Out for Delivery</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="p-8 text-center">
                <div className="w-8 h-8 border-4 border-[#C4956A] border-t-transparent rounded-full animate-spin mx-auto" />
              </div>
            ) : filteredOrders.length === 0 ? (
              <div className="p-8 text-center" style={{ color: 'var(--text-muted)' }}>
                No orders found
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left p-4 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Order</th>
                      <th className="text-left p-4 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Customer</th>
                      <th className="text-left p-4 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Items</th>
                      <th className="text-left p-4 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Delivery</th>
                      <th className="text-left p-4 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Total</th>
                      <th className="text-left p-4 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Status</th>
                      <th className="text-left p-4 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map(order => (
                      <tr key={order.id} className="border-t hover:bg-gray-50" style={{ borderColor: 'var(--beige)' }}>
                        <td className="p-4">
                          <p className="font-medium text-sm" style={{ color: 'var(--chocolate)' }}>{order.order_number}</p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{formatDate(order.created_at)}</p>
                        </td>
                        <td className="p-4">
                          <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{order.customer?.name}</p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{order.customer?.phone}</p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{order.customer?.address}</p>
                        </td>
                        <td className="p-4">
                          <div className="max-w-xs">
                            {order.items?.slice(0, 2).map((item, i) => (
                              <p key={i} className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                {item.quantity}x {item.name}
                              </p>
                            ))}
                            {order.items?.length > 2 && (
                              <p className="text-xs" style={{ color: 'var(--caramel)' }}>
                                +{order.items.length - 2} more
                              </p>
                            )}
                          </div>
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
        )}

        {/* Enquiries Tab */}
        {activeTab === 'enquiries' && (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between flex-wrap gap-4" style={{ borderColor: 'var(--beige)' }}>
              <h2 className="text-lg font-semibold" style={{ color: 'var(--chocolate)' }}>
                Custom Cake Enquiries ({filteredEnquiries.length})
              </h2>
              <div className="flex items-center gap-2">
                <Filter size={16} style={{ color: 'var(--text-muted)' }} />
                <select 
                  value={enquiryFilter}
                  onChange={(e) => setEnquiryFilter(e.target.value)}
                  className="text-sm border rounded-lg px-3 py-2"
                  style={{ borderColor: 'var(--beige)' }}
                >
                  <option value="all">All Enquiries</option>
                  <option value="pending">Pending</option>
                  <option value="contacted">Contacted</option>
                  <option value="quoted">Quoted</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>

            {enquiries.length === 0 ? (
              <div className="p-8 text-center" style={{ color: 'var(--text-muted)' }}>
                No custom cake enquiries yet
              </div>
            ) : filteredEnquiries.length === 0 ? (
              <div className="p-8 text-center" style={{ color: 'var(--text-muted)' }}>
                No enquiries match this filter
              </div>
            ) : (
              <div className="divide-y" style={{ borderColor: 'var(--beige)' }}>
                {filteredEnquiries.map(enquiry => (
                  <div key={enquiry.id} className="p-6 hover:bg-gray-50">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      {/* Customer Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                            <User size={20} className="text-purple-600" />
                          </div>
                          <div>
                            <p className="font-semibold" style={{ color: 'var(--chocolate)' }}>{enquiry.name}</p>
                            <p className="text-sm flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                              <Phone size={12} /> {enquiry.phone}
                            </p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                          <div>
                            <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Occasion</p>
                            <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{enquiry.occasion}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Required Date</p>
                            <p className="text-sm flex items-center gap-1" style={{ color: 'var(--text-primary)' }}>
                              <Calendar size={12} /> {enquiry.delivery_date}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Weight</p>
                            <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{enquiry.weight}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Flavor</p>
                            <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{enquiry.flavor || 'Not specified'}</p>
                          </div>
                        </div>

                        {enquiry.message && (
                          <div className="p-3 rounded-lg" style={{ background: 'var(--cream)' }}>
                            <p className="text-xs font-medium mb-1 flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                              <MessageSquare size={12} /> Additional Notes
                            </p>
                            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{enquiry.message}</p>
                          </div>
                        )}
                        
                        <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
                          Submitted: {formatDate(enquiry.created_at)}
                        </p>
                      </div>

                      {/* Status & Actions */}
                      <div className="flex flex-col gap-3 min-w-[180px]">
                        <span className={`px-4 py-2 rounded-full text-sm font-medium text-center ${getStatusColor(enquiry.status)}`}>
                          {getStatusLabel(enquiry.status)}
                        </span>
                        <select
                          value={enquiry.status}
                          onChange={(e) => updateEnquiryStatus(enquiry.id, e.target.value)}
                          className="text-sm border rounded-lg px-3 py-2"
                          style={{ borderColor: 'var(--beige)' }}
                        >
                          <option value="pending">Pending</option>
                          <option value="contacted">Contacted</option>
                          <option value="quoted">Quoted</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="rejected">Rejected</option>
                        </select>
                        <a
                          href={`https://wa.me/91${enquiry.phone}?text=${encodeURIComponent(`Hi ${enquiry.name}! This is The Sugar Story. We received your custom cake enquiry for ${enquiry.occasion}. Let me share the details...`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-center py-2 px-4 rounded-lg text-white font-medium"
                          style={{ background: '#25D366' }}
                        >
                          Contact on WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
            <Package size={48} className="mx-auto mb-4" style={{ color: 'var(--text-muted)' }} />
            <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--chocolate)' }}>Product Management</h3>
            <p style={{ color: 'var(--text-muted)' }}>
              Product management features coming soon. You can currently manage products via the database.
            </p>
          </div>
        )}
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

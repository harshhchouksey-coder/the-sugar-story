import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { 
  LayoutDashboard, ShoppingBag, Package, LogOut, Menu, X, 
  Sparkles, TrendingUp, Clock, IndianRupee,
  ChevronRight, RefreshCw, Cake, Phone, Calendar, User,
  MessageSquare, Filter, Edit2, Trash2, Plus, Save, XCircle,
  BarChart3, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { Button } from '../../components/ui/button';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { logout, getAuthHeader } = useAuth();
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dashboard, setDashboard] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [orders, setOrders] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderFilter, setOrderFilter] = useState('all');
  const [enquiryFilter, setEnquiryFilter] = useState('all');
  const [editingProduct, setEditingProduct] = useState(null);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [productForm, setProductForm] = useState({ name: '', category: '', price: '', description: '', image: '', weight: '', min_quantity: 1 });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchDashboard();
    fetchOrders();
    fetchEnquiries();
    fetchProducts();
    fetchAnalytics();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await axios.get(`${API}/admin/dashboard`, { headers: getAuthHeader() });
      setDashboard(response.data);
    } catch (error) {
      if (error.response?.status === 401) { logout(); navigate('/admin/login'); }
    }
  };

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get(`${API}/admin/analytics`, { headers: getAuthHeader() });
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${API}/admin/orders`, { headers: getAuthHeader() });
      setOrders(response.data.orders || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchEnquiries = async () => {
    try {
      const response = await axios.get(`${API}/admin/enquiries`, { headers: getAuthHeader() });
      setEnquiries(response.data.enquiries || []);
    } catch (error) {
      console.error('Error fetching enquiries:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API}/admin/products`, { headers: getAuthHeader() });
      setProducts(response.data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await axios.put(`${API}/admin/orders/${orderId}/status`, 
        { status: newStatus }, { headers: getAuthHeader() }
      );
      fetchOrders();
      fetchDashboard();
      // Open WhatsApp notification link if available
      if (response.data.whatsapp_link) {
        window.open(response.data.whatsapp_link, '_blank');
      }
    } catch (error) {
      console.error('Error updating order:', error);
    }
  };

  const updateEnquiryStatus = async (enquiryId, newStatus) => {
    try {
      await axios.put(`${API}/admin/enquiries/${enquiryId}/status`, 
        { status: newStatus }, { headers: getAuthHeader() }
      );
      fetchEnquiries();
    } catch (error) {
      console.error('Error updating enquiry:', error);
    }
  };

  const saveProduct = async () => {
    setSaving(true);
    try {
      const payload = {
        ...productForm,
        price: parseFloat(productForm.price) || 0,
        min_quantity: parseInt(productForm.min_quantity) || 1
      };
      if (editingProduct) {
        await axios.put(`${API}/admin/products/${editingProduct.id}`, payload, { headers: getAuthHeader() });
      } else {
        await axios.post(`${API}/admin/products`, payload, { headers: getAuthHeader() });
      }
      setEditingProduct(null);
      setShowAddProduct(false);
      setProductForm({ name: '', category: '', price: '', description: '', image: '', weight: '', min_quantity: 1 });
      fetchProducts();
    } catch (error) {
      console.error('Error saving product:', error);
    } finally {
      setSaving(false);
    }
  };

  const deleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`${API}/admin/products/${productId}`, { headers: getAuthHeader() });
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const startEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name, category: product.category, price: product.price,
      description: product.description || '', image: product.image || '',
      weight: product.weight || '', min_quantity: product.min_quantity || 1
    });
    setShowAddProduct(true);
  };

  const getStatusColor = (status) => {
    const colors = {
      new: 'bg-blue-100 text-blue-700', preparing: 'bg-amber-100 text-amber-700',
      out_for_delivery: 'bg-purple-100 text-purple-700', delivered: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-700', pending: 'bg-yellow-100 text-yellow-700',
      contacted: 'bg-blue-100 text-blue-700', quoted: 'bg-purple-100 text-purple-700',
      confirmed: 'bg-green-100 text-green-700', rejected: 'bg-red-100 text-red-700'
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const getStatusLabel = (status) => {
    const labels = {
      new: 'New', preparing: 'Preparing', out_for_delivery: 'Out for Delivery',
      delivered: 'Delivered', cancelled: 'Cancelled', pending: 'Pending',
      contacted: 'Contacted', quoted: 'Quoted', confirmed: 'Confirmed', rejected: 'Rejected'
    };
    return labels[status] || status;
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  const getWhatsAppLink = (order, message) => {
    const phone = order.customer?.phone || '';
    const text = message || `Hi ${order.customer?.name}! Regarding your order #${order.order_number} from The Sugar Story.`;
    return `https://wa.me/91${phone}?text=${encodeURIComponent(text)}`;
  };

  const filteredOrders = orderFilter === 'all' ? orders : orders.filter(o => o.order_status === orderFilter);
  const filteredEnquiries = enquiryFilter === 'all' ? enquiries : enquiries.filter(e => e.status === enquiryFilter);

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', tab: 'dashboard' },
    { icon: ShoppingBag, label: 'Orders', tab: 'orders', badge: dashboard?.new_orders },
    { icon: Cake, label: 'Enquiries', tab: 'enquiries', badge: dashboard?.pending_enquiries },
    { icon: Package, label: 'Products', tab: 'products' },
  ];

  const refreshAll = () => {
    setLoading(true);
    fetchDashboard(); fetchOrders(); fetchEnquiries(); fetchProducts(); fetchAnalytics();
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
      <aside className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-40 transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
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
            <button key={item.tab} onClick={() => { setActiveTab(item.tab); setSidebarOpen(false); }}
              className={`flex items-center justify-between w-full px-4 py-3 rounded-xl transition-colors ${activeTab === item.tab ? 'bg-[#C4956A] text-white' : 'hover:bg-gray-100'}`}>
              <div className="flex items-center gap-3"><item.icon size={20} />{item.label}</div>
              {item.badge > 0 && (
                <span className={`px-2 py-0.5 text-xs rounded-full ${activeTab === item.tab ? 'bg-white/20' : 'bg-red-500 text-white'}`}>{item.badge}</span>
              )}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t" style={{ borderColor: 'var(--beige)' }}>
          <button onClick={() => { logout(); navigate('/admin/login'); }} className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors">
            <LogOut size={20} />Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 pt-20 lg:pt-8 px-4 lg:px-8 pb-8">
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
          <Button onClick={refreshAll} variant="outline" size="sm" className="flex items-center gap-2">
            <RefreshCw size={16} />Refresh
          </Button>
        </div>

        {/* ===== DASHBOARD TAB ===== */}
        {activeTab === 'dashboard' && (
          <>
            {/* Stats Cards */}
            {dashboard && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard icon={ShoppingBag} iconBg="bg-blue-100" iconColor="text-blue-600" value={dashboard.paid_orders} label="Total Orders" />
                <StatCard icon={Clock} iconBg="bg-amber-100" iconColor="text-amber-600" value={dashboard.new_orders} label="New Orders" />
                <StatCard icon={Cake} iconBg="bg-purple-100" iconColor="text-purple-600" value={dashboard.pending_enquiries || 0} label="Pending Enquiries" />
                <StatCard icon={IndianRupee} iconBg="bg-green-100" iconColor="text-green-600" value={`₹${dashboard.total_revenue?.toLocaleString() || 0}`} label="Total Revenue" />
              </div>
            )}

            {/* Analytics Row */}
            {analytics && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Today</p>
                    <ArrowUpRight size={16} className="text-green-500" />
                  </div>
                  <p className="text-2xl font-bold" style={{ color: 'var(--chocolate)' }}>₹{analytics.today?.revenue?.toLocaleString() || 0}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{analytics.today?.orders || 0} orders</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>This Week</p>
                    <BarChart3 size={16} className="text-blue-500" />
                  </div>
                  <p className="text-2xl font-bold" style={{ color: 'var(--chocolate)' }}>₹{analytics.week?.revenue?.toLocaleString() || 0}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{analytics.week?.orders || 0} orders</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>This Month</p>
                    <TrendingUp size={16} className="text-purple-500" />
                  </div>
                  <p className="text-2xl font-bold" style={{ color: 'var(--chocolate)' }}>₹{analytics.month?.revenue?.toLocaleString() || 0}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{analytics.month?.orders || 0} orders</p>
                </div>
              </div>
            )}

            {/* Top Products + Order Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Top Products */}
              {analytics?.top_products?.length > 0 && (
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                  <div className="p-6 border-b" style={{ borderColor: 'var(--beige)' }}>
                    <h2 className="text-lg font-semibold" style={{ color: 'var(--chocolate)' }}>Top Selling Products</h2>
                  </div>
                  <div className="divide-y" style={{ borderColor: 'var(--beige)' }}>
                    {analytics.top_products.slice(0, 5).map((p, i) => (
                      <div key={i} className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold" style={{ color: 'var(--caramel)' }}>{i + 1}</span>
                          <span className="text-sm font-medium truncate max-w-[180px]" style={{ color: 'var(--chocolate)' }}>{p.name}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold" style={{ color: 'var(--caramel-dark)' }}>₹{p.revenue?.toLocaleString()}</p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{p.quantity} sold</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Order Status Breakdown */}
              {analytics?.status_breakdown && (
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                  <div className="p-6 border-b" style={{ borderColor: 'var(--beige)' }}>
                    <h2 className="text-lg font-semibold" style={{ color: 'var(--chocolate)' }}>Order Status</h2>
                  </div>
                  <div className="p-6 space-y-4">
                    {Object.entries(analytics.status_breakdown).map(([status, count]) => {
                      const total = Object.values(analytics.status_breakdown).reduce((a, b) => a + b, 0);
                      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                      return (
                        <div key={status}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(status)}`}>{getStatusLabel(status)}</span>
                            <span style={{ color: 'var(--text-muted)' }}>{count} ({pct}%)</span>
                          </div>
                          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${pct}%`, background: 'var(--caramel)' }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm cursor-pointer hover:shadow-md transition-shadow" onClick={() => setActiveTab('orders')}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: 'var(--chocolate)' }}>Manage Orders</h3>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{dashboard?.new_orders || 0} new orders to process</p>
                  </div>
                  <ChevronRight size={24} style={{ color: 'var(--caramel)' }} />
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm cursor-pointer hover:shadow-md transition-shadow" onClick={() => setActiveTab('products')}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: 'var(--chocolate)' }}>Manage Products</h3>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{products.length} products in catalog</p>
                  </div>
                  <ChevronRight size={24} style={{ color: 'var(--caramel)' }} />
                </div>
              </div>
            </div>
          </>
        )}

        {/* ===== ORDERS TAB ===== */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between flex-wrap gap-4" style={{ borderColor: 'var(--beige)' }}>
              <h2 className="text-lg font-semibold" style={{ color: 'var(--chocolate)' }}>All Orders ({filteredOrders.length})</h2>
              <div className="flex items-center gap-2">
                <Filter size={16} style={{ color: 'var(--text-muted)' }} />
                <select value={orderFilter} onChange={(e) => setOrderFilter(e.target.value)}
                  className="text-sm border rounded-lg px-3 py-2" style={{ borderColor: 'var(--beige)' }}>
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
              <div className="p-8 text-center" style={{ color: 'var(--text-muted)' }}>No orders found</div>
            ) : (
              <div className="divide-y" style={{ borderColor: 'var(--beige)' }}>
                {filteredOrders.map(order => (
                  <div key={order.id} className="p-4 md:p-6 hover:bg-gray-50" data-testid={`order-row-${order.id}`}>
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <p className="font-semibold" style={{ color: 'var(--chocolate)' }}>{order.order_number}</p>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.order_status)}`}>
                            {getStatusLabel(order.order_status)}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-2">
                          <div>
                            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Customer</p>
                            <p className="font-medium">{order.customer?.name}</p>
                            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{order.customer?.phone}</p>
                          </div>
                          <div>
                            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Delivery</p>
                            <p className="font-medium">{order.delivery?.date}</p>
                            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{order.delivery?.time_slot}</p>
                          </div>
                          <div>
                            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Items</p>
                            {order.items?.slice(0, 2).map((item, i) => (
                              <p key={i} className="text-xs">{item.quantity}x {item.name}</p>
                            ))}
                            {order.items?.length > 2 && <p className="text-xs" style={{ color: 'var(--caramel)' }}>+{order.items.length - 2} more</p>}
                          </div>
                          <div>
                            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Total</p>
                            <p className="text-lg font-bold" style={{ color: 'var(--caramel-dark)' }}>₹{order.total}</p>
                          </div>
                        </div>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{formatDate(order.created_at)}</p>
                      </div>
                      <div className="flex flex-col gap-2 min-w-[180px]">
                        <select value={order.order_status} onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          className="text-sm border rounded-lg px-3 py-2" style={{ borderColor: 'var(--beige)' }}
                          data-testid={`order-status-select-${order.id}`}>
                          <option value="new">New</option>
                          <option value="preparing">Preparing</option>
                          <option value="out_for_delivery">Out for Delivery</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <a href={getWhatsAppLink(order, `Hi ${order.customer?.name}! Regarding your order #${order.order_number} (₹${order.total}) from The Sugar Story.`)}
                          target="_blank" rel="noopener noreferrer"
                          className="text-sm text-center py-2 px-4 rounded-lg text-white font-medium flex items-center justify-center gap-2"
                          style={{ background: '#25D366' }}
                          data-testid={`whatsapp-order-${order.id}`}>
                          <Phone size={14} /> WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===== ENQUIRIES TAB ===== */}
        {activeTab === 'enquiries' && (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between flex-wrap gap-4" style={{ borderColor: 'var(--beige)' }}>
              <h2 className="text-lg font-semibold" style={{ color: 'var(--chocolate)' }}>
                Custom Cake Enquiries ({filteredEnquiries.length})
              </h2>
              <div className="flex items-center gap-2">
                <Filter size={16} style={{ color: 'var(--text-muted)' }} />
                <select value={enquiryFilter} onChange={(e) => setEnquiryFilter(e.target.value)}
                  className="text-sm border rounded-lg px-3 py-2" style={{ borderColor: 'var(--beige)' }}>
                  <option value="all">All Enquiries</option>
                  <option value="pending">Pending</option>
                  <option value="contacted">Contacted</option>
                  <option value="quoted">Quoted</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="p-8 text-center" style={{ color: 'var(--text-muted)' }}>No enquiries found</div>
            ) : (
              <div className="divide-y" style={{ borderColor: 'var(--beige)' }}>
                {filteredEnquiries.map(enquiry => (
                  <div key={enquiry.id} className="p-6 hover:bg-gray-50">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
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
                            <p className="text-sm">{enquiry.occasion}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Date</p>
                            <p className="text-sm flex items-center gap-1"><Calendar size={12} /> {enquiry.delivery_date}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Weight</p>
                            <p className="text-sm">{enquiry.weight}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Flavor</p>
                            <p className="text-sm">{enquiry.flavor || 'Not specified'}</p>
                          </div>
                        </div>
                        {enquiry.message && (
                          <div className="p-3 rounded-lg" style={{ background: 'var(--cream)' }}>
                            <p className="text-xs font-medium mb-1 flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                              <MessageSquare size={12} /> Notes
                            </p>
                            <p className="text-sm">{enquiry.message}</p>
                          </div>
                        )}
                        <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>Submitted: {formatDate(enquiry.created_at)}</p>
                      </div>
                      <div className="flex flex-col gap-2 min-w-[180px]">
                        <span className={`px-4 py-2 rounded-full text-sm font-medium text-center ${getStatusColor(enquiry.status)}`}>
                          {getStatusLabel(enquiry.status)}
                        </span>
                        <select value={enquiry.status} onChange={(e) => updateEnquiryStatus(enquiry.id, e.target.value)}
                          className="text-sm border rounded-lg px-3 py-2" style={{ borderColor: 'var(--beige)' }}>
                          <option value="pending">Pending</option>
                          <option value="contacted">Contacted</option>
                          <option value="quoted">Quoted</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="rejected">Rejected</option>
                        </select>
                        <a href={`https://wa.me/91${enquiry.phone}?text=${encodeURIComponent(`Hi ${enquiry.name}! This is The Sugar Story. We received your custom cake enquiry for ${enquiry.occasion}. Let me share the details...`)}`}
                          target="_blank" rel="noopener noreferrer"
                          className="text-sm text-center py-2 px-4 rounded-lg text-white font-medium" style={{ background: '#25D366' }}>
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

        {/* ===== PRODUCTS TAB ===== */}
        {activeTab === 'products' && (
          <div>
            {/* Add/Edit Product Form */}
            {showAddProduct && (
              <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold" style={{ color: 'var(--chocolate)' }}>
                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                  </h2>
                  <button onClick={() => { setShowAddProduct(false); setEditingProduct(null); setProductForm({ name: '', category: '', price: '', description: '', image: '', weight: '', min_quantity: 1 }); }}>
                    <XCircle size={24} style={{ color: 'var(--text-muted)' }} />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Product Name *</label>
                    <input type="text" value={productForm.name} onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                      className="w-full border rounded-lg px-3 py-2 text-sm" style={{ borderColor: 'var(--beige)' }} placeholder="e.g., Chocolate Truffle Cake (Half Kg)"
                      data-testid="product-name-input" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Category *</label>
                    <select value={productForm.category} onChange={(e) => setProductForm({...productForm, category: e.target.value})}
                      className="w-full border rounded-lg px-3 py-2 text-sm" style={{ borderColor: 'var(--beige)' }}
                      data-testid="product-category-select">
                      <option value="">Select Category</option>
                      <option value="Jar Cakes">Jar Cakes</option>
                      <option value="Brownies">Brownies</option>
                      <option value="Tea Cakes">Tea Cakes</option>
                      <option value="Muffins">Muffins</option>
                      <option value="Donuts">Donuts</option>
                      <option value="Cookies">Cookies</option>
                      <option value="Cakes">Cakes</option>
                      <option value="Cheesecakes">Cheesecakes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Price (₹) *</label>
                    <input type="number" value={productForm.price} onChange={(e) => setProductForm({...productForm, price: e.target.value})}
                      className="w-full border rounded-lg px-3 py-2 text-sm" style={{ borderColor: 'var(--beige)' }} placeholder="e.g., 800"
                      data-testid="product-price-input" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Weight</label>
                    <input type="text" value={productForm.weight} onChange={(e) => setProductForm({...productForm, weight: e.target.value})}
                      className="w-full border rounded-lg px-3 py-2 text-sm" style={{ borderColor: 'var(--beige)' }} placeholder="e.g., 500g, 1kg, 200ml" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Description</label>
                    <textarea value={productForm.description} onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                      className="w-full border rounded-lg px-3 py-2 text-sm" style={{ borderColor: 'var(--beige)' }} rows={2} placeholder="Brief product description" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Image URL</label>
                    <input type="text" value={productForm.image} onChange={(e) => setProductForm({...productForm, image: e.target.value})}
                      className="w-full border rounded-lg px-3 py-2 text-sm" style={{ borderColor: 'var(--beige)' }} placeholder="https://..." />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <Button onClick={saveProduct} disabled={saving || !productForm.name || !productForm.category || !productForm.price}
                    className="flex items-center gap-2" style={{ background: 'var(--caramel)' }}
                    data-testid="save-product-btn">
                    <Save size={16} />{saving ? 'Saving...' : (editingProduct ? 'Update Product' : 'Add Product')}
                  </Button>
                  <Button variant="outline" onClick={() => { setShowAddProduct(false); setEditingProduct(null); }}>Cancel</Button>
                </div>
              </div>
            )}

            {/* Products List */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="p-6 border-b flex items-center justify-between" style={{ borderColor: 'var(--beige)' }}>
                <h2 className="text-lg font-semibold" style={{ color: 'var(--chocolate)' }}>All Products ({products.length})</h2>
                {!showAddProduct && (
                  <Button onClick={() => { setShowAddProduct(true); setEditingProduct(null); setProductForm({ name: '', category: '', price: '', description: '', image: '', weight: '', min_quantity: 1 }); }}
                    className="flex items-center gap-2" style={{ background: 'var(--caramel)' }}
                    data-testid="add-product-btn">
                    <Plus size={16} />Add Product
                  </Button>
                )}
              </div>

              {products.length === 0 ? (
                <div className="p-8 text-center" style={{ color: 'var(--text-muted)' }}>No products found</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="text-left p-4 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Product</th>
                        <th className="text-left p-4 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Category</th>
                        <th className="text-left p-4 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Price</th>
                        <th className="text-left p-4 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Weight</th>
                        <th className="text-right p-4 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(product => (
                        <tr key={product.id} className="border-t hover:bg-gray-50" style={{ borderColor: 'var(--beige)' }}>
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              {product.image && (
                                <img src={product.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                              )}
                              <div>
                                <p className="text-sm font-medium" style={{ color: 'var(--chocolate)' }}>{product.name}</p>
                                <p className="text-xs truncate max-w-[200px]" style={{ color: 'var(--text-muted)' }}>{product.description}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <span className="text-xs px-2 py-1 rounded-full bg-gray-100">{product.category}</span>
                          </td>
                          <td className="p-4">
                            <p className="font-semibold" style={{ color: 'var(--caramel-dark)' }}>₹{product.price}</p>
                          </td>
                          <td className="p-4">
                            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{product.weight || '-'}</p>
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button onClick={() => startEditProduct(product)} className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                                data-testid={`edit-product-${product.id}`}>
                                <Edit2 size={16} className="text-blue-600" />
                              </button>
                              <button onClick={() => deleteProduct(product.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                                data-testid={`delete-product-${product.id}`}>
                                <Trash2 size={16} className="text-red-600" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  );
}

function StatCard({ icon: Icon, iconBg, iconColor, value, label }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center`}>
          <Icon size={24} className={iconColor} />
        </div>
      </div>
      <p className="text-2xl font-bold" style={{ color: 'var(--chocolate)' }}>{value}</p>
      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{label}</p>
    </div>
  );
}

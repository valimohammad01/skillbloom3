import React, { useState } from 'react';
import { TrendingUp, Package, Star, Users, Eye, Edit, Trash2, CheckCircle, Clock, Truck } from 'lucide-react';

const sampleOrders = [
  {
    id: '1',
    items: [{ name: 'Coconut Cookies', quantity: 2, price: 240 }],
    customer: { name: 'Anjali Gupta', phone: '+91 98765 43210', address: 'Ashok Nagar, Jaipur' },
    total: 240,
    status: 'pending',
    date: '2025-01-27'
  },
  {
    id: '2',
    items: [{ name: 'Mehndi Service', quantity: 1, price: 250 }],
    customer: { name: 'Ritu Singh', phone: '+91 87654 32109', address: 'Civil Lines, Delhi' },
    total: 250,
    status: 'confirmed',
    date: '2025-01-26'
  }
];

const sampleProducts = [
  { id: '1', name: 'Coconut Cookies', views: 245, orders: 15, revenue: 1800 },
  { id: '2', name: 'Mehndi Service', views: 156, orders: 8, revenue: 2000 },
  { id: '3', name: 'Traditional Sweets', views: 89, orders: 5, revenue: 750 }
];

export default function Dashboard() {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [orders, setOrders] = useState(sampleOrders);

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    setSelectedOrder(null);
  };

  const totalRevenue = sampleProducts.reduce((sum, product) => sum + product.revenue, 0);
  const totalOrders = sampleProducts.reduce((sum, product) => sum + product.orders, 0);
  const totalViews = sampleProducts.reduce((sum, product) => sum + product.views, 0);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="text-yellow-500" size={16} />;
      case 'confirmed': return <CheckCircle className="text-green-500" size={16} />;
      case 'shipped': return <Truck className="text-blue-500" size={16} />;
      case 'delivered': return <CheckCircle className="text-green-600" size={16} />;
      default: return <Clock className="text-gray-500" size={16} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'shipped': return 'bg-blue-100 text-blue-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-none px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Seller Dashboard</h1>
          <p className="text-xl text-gray-600">Welcome back, Priya! Here's how your business is doing.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-3xl font-bold text-indigo-600">₹{totalRevenue}</p>
              </div>
              <TrendingUp className="text-indigo-500" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-3xl font-bold text-green-600">{totalOrders}</p>
              </div>
              <Package className="text-green-500" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Product Views</p>
                <p className="text-3xl font-bold text-orange-600">{totalViews}</p>
              </div>
              <Eye className="text-orange-500" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Customer Rating</p>
                <p className="text-3xl font-bold text-yellow-600">4.8</p>
              </div>
              <Star className="text-yellow-500" size={32} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Recent Orders */}
          <div className="col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Orders</h2>
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="font-semibold text-gray-800">Order #{order.id}</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </div>
                        <p className="text-gray-600">{order.customer.name}</p>
                        <p className="text-sm text-gray-500">{order.items[0].name} x{order.items[0].quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-indigo-600">₹{order.total}</p>
                        <p className="text-sm text-gray-500">{order.date}</p>
                      </div>
                      {getStatusIcon(order.status)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skill Journal & Milestones */}
          <div className="space-y-6">
            {/* Skill Journal */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Skill Journal</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Products Listed</span>
                  <span className="font-semibold text-indigo-600">3</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Orders Completed</span>
                  <span className="font-semibold text-green-600">{totalOrders}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Money Earned</span>
                  <span className="font-semibold text-orange-600">₹{totalRevenue}</span>
                </div>
              </div>
            </div>

            {/* Milestones */}
            <div className="bg-gradient-to-br from-mint-50 to-orange-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Milestones 🏆</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="text-green-500" size={20} />
                  <span className="text-gray-700">First Product Listed</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="text-green-500" size={20} />
                  <span className="text-gray-700">First Order Received</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="text-green-500" size={20} />
                  <span className="text-gray-700">₹1000 Earned</span>
                </div>
                <div className="flex items-center space-x-3 opacity-50">
                  <Clock className="text-gray-400" size={20} />
                  <span className="text-gray-500">₹5000 Earned</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Performance */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Product Performance</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Product</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Views</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Orders</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Revenue</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sampleProducts.map((product) => (
                  <tr key={product.id} className="border-b border-gray-100">
                    <td className="py-4 px-4 font-medium text-gray-800">{product.name}</td>
                    <td className="py-4 px-4 text-gray-600">{product.views}</td>
                    <td className="py-4 px-4 text-gray-600">{product.orders}</td>
                    <td className="py-4 px-4 font-semibold text-indigo-600">₹{product.revenue}</td>
                    <td className="py-4 px-4">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-800">
                          <Edit size={16} />
                        </button>
                        <button className="text-red-600 hover:text-red-800">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Order Details</h3>
            
            <div className="space-y-4 mb-6">
              <div>
                <h4 className="font-semibold text-gray-700">Customer</h4>
                <p className="text-gray-600">{selectedOrder.customer.name}</p>
                <p className="text-gray-600">{selectedOrder.customer.phone}</p>
                <p className="text-gray-600">{selectedOrder.customer.address}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-700">Items</h4>
                {selectedOrder.items.map((item: any, index: number) => (
                  <p key={index} className="text-gray-600">
                    {item.quantity}x {item.name} - ₹{item.price}
                  </p>
                ))}
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-700">Status</h4>
                <select
                  value={selectedOrder.status}
                  onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <button
                onClick={() => setSelectedOrder(null)}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-lg font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
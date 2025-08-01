import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, MessageCircle, MapPin, User, Phone, Mail, Gift, ArrowRight, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Checkout() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod' | 'whatsapp'>('razorpay');
  const [customerInfo, setCustomerInfo] = useState({
    name: state.user?.name || '',
    phone: state.user?.phone || '',
    email: state.user?.email || '',
    address: '',
    pincode: '',
    city: '',
    state: '',
    notes: ''
  });
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Redirect to login if not authenticated
  if (!state.user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white rounded-xl shadow-sm p-12">
          <Lock size={64} className="text-gray-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Login Required</h2>
          <p className="text-xl text-gray-600 mb-8">Please login to proceed with checkout</p>
          <Link
            to="/login"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center space-x-2 transition-colors"
          >
            <User size={20} />
            <span>Login Now</span>
          </Link>
        </div>
      </div>
    );
  }

  const cartTotal = state.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryFee = cartTotal > 500 ? 0 : 40;
  const discount = appliedCoupon ? appliedCoupon.discount : 0;
  const finalTotal = cartTotal + deliveryFee - discount;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value
    });
  };

  const applyCoupon = () => {
    const coupons = {
      'FIRST10': { discount: Math.min(cartTotal * 0.1, 100), description: '10% off (max ₹100)' },
      'BLOOM50': { discount: 50, description: '₹50 off' },
      'WELCOME': { discount: 25, description: '₹25 off for new users' }
    };

    const coupon = coupons[couponCode.toUpperCase() as keyof typeof coupons];
    if (coupon) {
      setAppliedCoupon({ code: couponCode.toUpperCase(), ...coupon });
      alert(`Coupon applied! You saved ₹${coupon.discount}`);
    } else {
      alert('Invalid coupon code');
    }
  };

  const generateWhatsAppMessage = () => {
    const items = state.cart.map(item => 
      `${item.quantity}x ${item.product.name} – ₹${item.product.price * item.quantity}`
    ).join('\n');
    
    const message = `Hello, I want to place an order from SkillBloom!

🛒 My Cart:

${items}

📍 Delivery Address:
${customerInfo.name}
${customerInfo.address}
${customerInfo.city}, ${customerInfo.state} - ${customerInfo.pincode}
Phone: ${customerInfo.phone}

💳 Payment Mode: Cash on Delivery
💰 Total Amount: ₹${finalTotal}

${customerInfo.notes ? `📝 Special Instructions: ${customerInfo.notes}` : ''}

Please confirm my order. Thank you!`;
    
    return `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
  };

  const processOrder = async () => {
    setIsProcessing(true);

    // Simulate order processing
    setTimeout(() => {
      const order = {
        id: Date.now().toString(),
        items: state.cart,
        total: finalTotal,
        status: 'pending',
        customerInfo,
        paymentMethod,
        createdAt: new Date(),
        discount,
        deliveryFee
      };

      dispatch({ type: 'ADD_ORDER', payload: order });
      dispatch({ type: 'CLEAR_CART' });
      
      setIsProcessing(false);
      
      if (paymentMethod === 'whatsapp') {
        window.open(generateWhatsAppMessage(), '_blank');
      } else if (paymentMethod === 'razorpay') {
        // Simulate Razorpay integration
        alert('Redirecting to payment gateway...');
      } else {
        alert('Order placed successfully! You will receive a confirmation call shortly.');
      }
      
      navigate('/dashboard');
    }, 2000);
  };

  if (state.cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
          <p className="text-xl text-gray-600 mb-8">Add some items to proceed with checkout</p>
          <Link
            to="/shop"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center space-x-2 transition-colors"
          >
            <span>Continue Shopping</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Checkout</h1>
        
        <div className="grid grid-cols-3 gap-8">
          {/* Left Side - Customer Information */}
          <div className="col-span-2 space-y-8">
            {/* Delivery Information */}
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                <MapPin className="text-indigo-600" size={24} />
                <span>Delivery Information</span>
              </h2>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      name="name"
                      value={customerInfo.name}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="tel"
                      name="phone"
                      value={customerInfo.phone}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="email"
                      name="email"
                      value={customerInfo.email}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    Complete Address *
                  </label>
                  <textarea
                    name="address"
                    value={customerInfo.address}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                    placeholder="House/Flat No., Street, Area, Landmark"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={customerInfo.city}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                    placeholder="Jaipur"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    value={customerInfo.pincode}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                    placeholder="302001"
                    maxLength={6}
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    State *
                  </label>
                  <select
                    name="state"
                    value={customerInfo.state}
                    onChange={handleInputChange as any}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                    required
                  >
                    <option value="">Select State</option>
                    <option value="Rajasthan">Rajasthan</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Punjab">Punjab</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    Special Instructions (Optional)
                  </label>
                  <textarea
                    name="notes"
                    value={customerInfo.notes}
                    onChange={handleInputChange}
                    rows={2}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                    placeholder="Any special delivery instructions..."
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Payment Method</h2>
              
              <div className="space-y-4">
                <div
                  onClick={() => setPaymentMethod('razorpay')}
                  className={`p-6 border-2 rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === 'razorpay' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-6 h-6 rounded-full border-2 ${
                      paymentMethod === 'razorpay' ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'
                    }`}>
                      {paymentMethod === 'razorpay' && <div className="w-2 h-2 bg-white rounded-full mx-auto mt-1"></div>}
                    </div>
                    <CreditCard className="text-indigo-600" size={24} />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">Pay Online</h3>
                      <p className="text-gray-600">Credit/Debit Card, UPI, Net Banking, Wallets</p>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-6 border-2 rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === 'cod' ? 'border-mint-500 bg-mint-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-6 h-6 rounded-full border-2 ${
                      paymentMethod === 'cod' ? 'border-mint-500 bg-mint-500' : 'border-gray-300'
                    }`}>
                      {paymentMethod === 'cod' && <div className="w-2 h-2 bg-white rounded-full mx-auto mt-1"></div>}
                    </div>
                    <Smartphone className="text-mint-600" size={24} />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">Cash on Delivery</h3>
                      <p className="text-gray-600">Pay when your order is delivered</p>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => setPaymentMethod('whatsapp')}
                  className={`p-6 border-2 rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === 'whatsapp' ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-6 h-6 rounded-full border-2 ${
                      paymentMethod === 'whatsapp' ? 'border-green-500 bg-green-500' : 'border-gray-300'
                    }`}>
                      {paymentMethod === 'whatsapp' && <div className="w-2 h-2 bg-white rounded-full mx-auto mt-1"></div>}
                    </div>
                    <MessageCircle className="text-green-600" size={24} />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">Order via WhatsApp</h3>
                      <p className="text-gray-600">Direct order through WhatsApp chat</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Order Summary */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {state.cart.map((item) => (
                  <div key={item.product.id} className="flex items-center space-x-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">{item.product.name}</h4>
                      <p className="text-gray-600">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-semibold text-gray-800">₹{item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-6 space-y-3">
                <div className="flex justify-between text-lg">
                  <span>Subtotal ({cartCount} items)</span>
                  <span>₹{cartTotal}</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span>Delivery Fee</span>
                  <span className={deliveryFee === 0 ? 'text-green-600' : ''}>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-lg text-green-600">
                    <span>Discount ({appliedCoupon.code})</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <hr />
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-indigo-600">₹{finalTotal}</span>
                </div>
              </div>

              {cartTotal < 500 && (
                <div className="mt-4 p-4 bg-orange-50 rounded-lg">
                  <p className="text-orange-700 text-sm">
                    Add ₹{500 - cartTotal} more to get free delivery!
                  </p>
                </div>
              )}
            </div>

            {/* Coupon Code */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
                <Gift className="text-orange-500" size={20} />
                <span>Apply Coupon</span>
              </h3>
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter coupon code"
                  disabled={!!appliedCoupon}
                />
                <button
                  onClick={applyCoupon}
                  disabled={!couponCode || !!appliedCoupon}
                  className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Apply
                </button>
              </div>
              {appliedCoupon && (
                <div className="mt-3 p-3 bg-green-50 rounded-lg">
                  <p className="text-green-700 font-medium">
                    ✓ Coupon applied: {appliedCoupon.description}
                  </p>
                </div>
              )}
            </div>

            {/* Place Order Button */}
            <button
              onClick={processOrder}
              disabled={
                isProcessing || 
                !customerInfo.name || 
                !customerInfo.phone || 
                !customerInfo.address || 
                !customerInfo.city || 
                !customerInfo.pincode || 
                !customerInfo.state
              }
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-2"
            >
              {isProcessing ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>
                    {paymentMethod === 'whatsapp' ? 'Order via WhatsApp' : 
                     paymentMethod === 'cod' ? 'Place Order (COD)' : 
                     'Proceed to Payment'}
                  </span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>

            <div className="text-center text-sm text-gray-500">
              <p>🔒 Your information is secure and encrypted</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, X, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const { state, dispatch } = useApp();

  const updateQuantity = (productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
  };

  const removeItem = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const cartTotal = state.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);

  const generateWhatsAppMessage = () => {
    const items = state.cart.map(item => 
      `${item.quantity}x ${item.product.name} – ₹${item.product.price * item.quantity}`
    ).join('\n');
    
    const message = `Hello, I want to order from SkillBloom!\n🛒 Items:\n\n${items}\n\n📍 Address: [Please enter your address]\n💳 Payment: Cash on Delivery\n\nPlease confirm!`;
    
    return `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
  };

  if (state.cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={64} className="text-gray-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
          <p className="text-xl text-gray-600 mb-8">Start shopping to add items to your cart</p>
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
      <div className="max-w-6xl mx-auto px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Shopping Cart</h1>
        
        <div className="grid grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="col-span-2 space-y-4">
            {state.cart.map((item) => (
              <div key={item.product.id} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center space-x-6">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.product.name}</h3>
                    <p className="text-gray-600 mb-2">{item.product.description}</p>
                    <div className="flex items-center space-x-2">
                      <img
                        src={item.product.seller.avatar}
                        alt={item.product.seller.name}
                        className="w-6 h-6 object-cover rounded-full"
                      />
                      <span className="text-sm text-gray-600">by {item.product.seller.name}</span>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-xl font-bold text-indigo-600 mb-4">₹{item.product.price}</p>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="bg-gray-200 hover:bg-gray-300 p-2 rounded-lg"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="text-lg font-semibold w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="bg-gray-200 hover:bg-gray-300 p-2 rounded-lg"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-xl font-bold text-gray-800 mb-4">
                      ₹{item.product.price * item.quantity}
                    </p>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-red-500 hover:text-red-700 p-2"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-sm p-6 h-fit">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-lg">
                <span>Items ({cartCount})</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="flex justify-between text-lg">
                <span>Delivery</span>
                <span className="text-green-600">Free</span>
              </div>
              <hr />
              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="text-indigo-600">₹{cartTotal}</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <Link
                to="/checkout"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-lg font-semibold text-lg text-center block transition-colors"
              >
                Proceed to Checkout
              </Link>
              
              <a
                href={generateWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg font-semibold text-lg text-center block transition-colors"
              >
                Order via WhatsApp
              </a>
              
              <Link
                to="/shop"
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-4 rounded-lg font-semibold text-lg text-center block transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
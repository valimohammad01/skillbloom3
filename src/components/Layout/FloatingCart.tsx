import React, { useState } from 'react';
import { ShoppingCart, X, Plus, Minus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Link } from 'react-router-dom';

export default function FloatingCart() {
  const { state, dispatch } = useApp();
  const [isExpanded, setIsExpanded] = useState(false);

  const cartTotal = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartValue = state.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const updateQuantity = (productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
  };

  const removeItem = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  if (cartTotal === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isExpanded && (
        <div className="bg-white rounded-lg shadow-2xl border-2 border-indigo-100 mb-4 w-96 max-h-96 overflow-y-auto">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-bold text-lg text-gray-800">Your Cart</h3>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="p-4 space-y-3">
            {state.cart.map((item) => (
              <div key={item.product.id} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-12 h-12 object-cover rounded"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-sm text-gray-800">{item.product.name}</h4>
                  <p className="text-indigo-600 font-semibold">₹{item.product.price}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <Plus size={16} />
                  </button>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="text-red-500 hover:text-red-700 ml-2"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t border-gray-200">
            <div className="flex justify-between items-center mb-3">
              <span className="font-semibold text-lg">Total: ₹{cartValue}</span>
            </div>
            <Link
              to="/checkout"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium text-center block transition-colors"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-lg flex items-center space-x-2 transition-all"
      >
        <ShoppingCart size={24} />
        <span className="font-semibold">{cartTotal}</span>
        <span className="text-sm">₹{cartValue}</span>
      </button>
    </div>
  );
}
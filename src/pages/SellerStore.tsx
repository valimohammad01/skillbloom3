import React from 'react';
import { useParams } from 'react-router-dom';
import { Star, MapPin, Phone, MessageCircle, ShoppingCart, Award, Package } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function SellerStore() {
  const { username } = useParams();
  const { state, dispatch } = useApp();

  // Find seller by username (simplified for demo)
  const seller = state.sellers.find(s => s.name.toLowerCase().replace(' ', '') === username);
  const sellerProducts = state.products.filter(p => p.seller.id === seller?.id);

  if (!seller) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Seller Not Found</h2>
          <p className="text-xl text-gray-600">The seller you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const addToCart = (product: any) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  const generateWhatsAppMessage = () => {
    const message = `Hello ${seller.name}, I found your store on SkillBloom and I'm interested in your products. Can you help me with my order?`;
    return `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
  };

  const shareStore = () => {
    if (navigator.share) {
      navigator.share({
        title: `${seller.name}'s Store on SkillBloom`,
        text: `Check out ${seller.name}'s amazing products on SkillBloom!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Store link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-none px-8 py-8">
        {/* Seller Header */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-8">
              <img
                src={seller.avatar}
                alt={seller.name}
                className="w-32 h-32 object-cover rounded-full border-4 border-indigo-100"
              />
              
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">{seller.name}</h1>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-500 fill-current" size={20} />
                    <span className="text-xl font-semibold">{seller.rating}</span>
                    <span className="text-gray-600">({seller.totalOrders} orders)</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <MapPin size={16} />
                    <span>Jaipur, Rajasthan</span>
                  </div>
                </div>
                
                <p className="text-lg text-gray-600 mb-6 max-w-2xl">{seller.bio}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {seller.categories.map((category, index) => (
                    <span
                      key={index}
                      className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {category}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-4">
                  <a
                    href={generateWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors"
                  >
                    <MessageCircle size={20} />
                    <span>Chat on WhatsApp</span>
                  </a>
                  
                  <button
                    onClick={shareStore}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                  >
                    Share Store
                  </button>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 text-center">
              <div className="bg-mint-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-mint-600">{sellerProducts.length}</div>
                <div className="text-sm text-gray-600">Products</div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">{seller.totalOrders}</div>
                <div className="text-sm text-gray-600">Orders</div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Achievements</h2>
          <div className="grid grid-cols-4 gap-6">
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <Award className="text-yellow-600 mx-auto mb-2" size={32} />
              <h4 className="font-semibold text-gray-800">Top Rated</h4>
              <p className="text-sm text-gray-600">4.8+ Rating</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Package className="text-green-600 mx-auto mb-2" size={32} />
              <h4 className="font-semibold text-gray-800">Fast Delivery</h4>
              <p className="text-sm text-gray-600">Same Day</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Star className="text-blue-600 mx-auto mb-2" size={32} />
              <h4 className="font-semibold text-gray-800">Quality Assured</h4>
              <p className="text-sm text-gray-600">Premium Products</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <MessageCircle className="text-purple-600 mx-auto mb-2" size={32} />
              <h4 className="font-semibold text-gray-800">Responsive</h4>
              <p className="text-sm text-gray-600">Quick Replies</p>
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Products by {seller.name}</h2>
            <span className="text-lg text-gray-600">{sellerProducts.length} items available</span>
          </div>

          {sellerProducts.length === 0 ? (
            <div className="text-center py-16">
              <Package size={64} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">No products yet</h3>
              <p className="text-gray-600">This seller hasn't added any products yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-6">
              {sellerProducts.map((product) => (
                <div key={product.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  
                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                    
                    <div className="flex flex-wrap gap-1 mb-3">
                      {product.tags.slice(0, 2).map((tag, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-indigo-600">₹{product.price}</span>
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors"
                      >
                        <ShoppingCart size={16} />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Contact Section */}
        <div className="mt-8 bg-gradient-to-r from-indigo-50 to-mint-50 rounded-xl p-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Want to place a custom order?</h3>
            <p className="text-lg text-gray-600 mb-6">
              Contact {seller.name} directly for custom requests, bulk orders, or special requirements.
            </p>
            <div className="flex justify-center space-x-4">
              <a
                href={generateWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center space-x-2 transition-colors"
              >
                <MessageCircle size={20} />
                <span>WhatsApp Chat</span>
              </a>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center space-x-2 transition-colors">
                <Phone size={20} />
                <span>Request Call</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
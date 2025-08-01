import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, ShoppingBag, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import FAQ from '../components/FAQ';

const categories = [
  { name: 'Food & Snacks', icon: '🍱', gradient: 'from-mint-400 to-mint-500' },
  { name: 'Home Decor', icon: '🎨', gradient: 'from-orange-400 to-orange-500' },
  { name: 'Jewelry', icon: '💍', gradient: 'from-yellow-400 to-yellow-500' },
  { name: 'Tailoring & Clothes', icon: '🧵', gradient: 'from-indigo-400 to-indigo-500' },
  { name: 'Beauty Services', icon: '💇', gradient: 'from-pink-400 to-pink-500' },
  { name: 'Gifts & Crafts', icon: '🎁', gradient: 'from-purple-400 to-purple-500' },
  { name: 'Accessories', icon: '🎒', gradient: 'from-green-400 to-green-500' },
  { name: 'Tutoring', icon: '📚', gradient: 'from-blue-400 to-blue-500' },
  { name: 'Home Help', icon: '🧽', gradient: 'from-red-400 to-red-500' }
];

const translations = {
  en: {
    hero: {
      title: 'Apna Kaam, Apna Store',
      subtitle: 'घर से बिज़नेस शुरू करो आज ही!',
      cta: 'Start Your Journey',
      shopNow: 'Shop Now'
    },
    features: {
      title: 'Why Choose SkillBloom?',
      whatsapp: 'WhatsApp Ordering',
      whatsappDesc: 'Easy ordering through WhatsApp',
      payments: 'Multiple Payments',
      paymentsDesc: 'UPI, COD, and Cards accepted',
      support: '24/7 Support',
      supportDesc: 'Always here to help you grow'
    },
    categories: {
      title: 'Popular Categories',
      subtitle: 'Discover amazing products from talented women'
    },
    featured: {
      title: 'Featured Bloomer',
      viewStore: 'View Store'
    }
  },
  hi: {
    hero: {
      title: 'अपना काम, अपना स्टोर',
      subtitle: 'घर से बिज़नेस शुरू करो आज ही!',
      cta: 'अपना सफर शुरू करें',
      shopNow: 'खरीदारी करें'
    },
    features: {
      title: 'SkillBloom क्यों चुनें?',
      whatsapp: 'WhatsApp ऑर्डरिंग',
      whatsappDesc: 'WhatsApp से आसान ऑर्डरिंग',
      payments: 'कई पेमेंट विकल्प',
      paymentsDesc: 'UPI, COD, और कार्ड स्वीकार',
      support: '24/7 सहायता',
      supportDesc: 'हमेशा आपकी मदद के लिए तैयार'
    },
    categories: {
      title: 'लोकप्रिय श्रेणियां',
      subtitle: 'प्रतिभाशाली महिलाओं के शानदार उत्पाद खोजें'
    },
    featured: {
      title: 'फीचर्ड ब्लूमर',
      viewStore: 'स्टोर देखें'
    }
  }
};

export default function Home() {
  const { state } = useApp();
  const t = translations[state.language.code];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-mint-100 via-white to-orange-50 py-20">
        <div className="max-w-none px-8">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-2xl">
              <h1 className="text-6xl font-bold text-gray-800 mb-6 leading-tight">
                {t.hero.title}
              </h1>
              <p className="text-3xl text-orange-500 mb-8 font-dancing-script italic">
                {t.hero.subtitle}
              </p>
              <p className="text-xl text-gray-600 mb-8 max-w-xl">
                India's first platform designed specifically for housewives to showcase and sell their homemade products and services.
              </p>
              <div className="flex space-x-6">
                <Link
                  to="/become-bloomer"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center space-x-2 transition-colors"
                >
                  <span>{t.hero.cta}</span>
                  <ArrowRight size={20} />
                </Link>
                <Link
                  to="/shop"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
                >
                  {t.hero.shopNow}
                </Link>
              </div>
            </div>
            
            <div className="flex-1 flex justify-end">
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Indian woman entrepreneur"
                  className="w-96 h-96 object-cover rounded-full shadow-2xl"
                />
                <div className="absolute -top-4 -right-4 bg-orange-500 text-white p-4 rounded-full">
                  <Heart size={24} />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-indigo-600 text-white p-4 rounded-full">
                  <Star size={24} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-none px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            {t.features.title}
          </h2>
          <div className="grid grid-cols-3 gap-8">
            <div className="text-center p-8 bg-mint-50 rounded-xl">
              <div className="bg-mint-500 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                📱
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {t.features.whatsapp}
              </h3>
              <p className="text-gray-600">{t.features.whatsappDesc}</p>
            </div>
            
            <div className="text-center p-8 bg-orange-50 rounded-xl">
              <div className="bg-orange-500 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                💳
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {t.features.payments}
              </h3>
              <p className="text-gray-600">{t.features.paymentsDesc}</p>
            </div>
            
            <div className="text-center p-8 bg-indigo-50 rounded-xl">
              <div className="bg-indigo-500 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {t.features.support}
              </h3>
              <p className="text-gray-600">{t.features.supportDesc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-none px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              {t.categories.title}
            </h2>
            <p className="text-xl text-gray-600">{t.categories.subtitle}</p>
          </div>
          
          <div className="grid grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={`/shop?category=${encodeURIComponent(category.name)}`}
                className={`bg-gradient-to-br ${category.gradient} p-8 rounded-xl text-white hover:scale-105 transition-transform duration-200 group`}
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-semibold group-hover:text-yellow-200 transition-colors">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Bloomer Section */}
      <section className="py-16 bg-white">
        <div className="max-w-none px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            {t.featured.title}
          </h2>
          <div className="bg-gradient-to-r from-indigo-50 to-mint-50 rounded-xl p-8">
            <div className="flex items-center space-x-8">
              <img
                src="https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=200"
                alt="Priya Sharma"
                className="w-32 h-32 object-cover rounded-full"
              />
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Priya Sharma</h3>
                <p className="text-gray-600 mb-4">Expert in traditional sweets and mehndi art</p>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-500 fill-current" size={16} />
                    <span className="font-semibold">4.8</span>
                  </div>
                  <span className="text-gray-600">156 orders completed</span>
                </div>
                <Link
                  to="/seller/priya"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium inline-flex items-center space-x-2 transition-colors"
                >
                  <ShoppingBag size={18} />
                  <span>{t.featured.viewStore}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-none px-8">
          <FAQ />
        </div>
      </section>
    </div>
  );
}
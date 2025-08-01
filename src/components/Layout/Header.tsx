import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Globe, UserPlus } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const translations = {
  en: {
    becomeBloomber: 'Become a Bloomer',
    login: 'Login',
    cart: 'Cart',
    language: 'Language'
  },
  hi: {
    becomeBloomber: 'ब्लूमर बनें',
    login: 'लॉगिन',
    cart: 'कार्ट',
    language: 'भाषा'
  }
};

export default function Header() {
  const { state, dispatch } = useApp();
  const t = translations[state.language.code];

  const toggleLanguage = () => {
    const newLang = state.language.code === 'en' 
      ? { code: 'hi' as const, name: 'हिंदी' }
      : { code: 'en' as const, name: 'English' };
    dispatch({ type: 'SET_LANGUAGE', payload: newLang });
  };

  const cartTotal = state.cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-white shadow-md border-b-2 border-indigo-100">
      <div className="max-w-none px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <Link to="/" className="flex items-center space-x-4">
            <img
              src="/SkillBloom_Logo_No_Grid.png"
              alt="SkillBloom Logo"
              className="w-12 h-12 object-contain"
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">SkillBloom</h1>
              <p className="text-orange-500 italic text-sm font-dancing-script">
                Seva Ka Digital Saathi
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center space-x-8">
            <Link
              to="/learn"
              className="text-gray-700 hover:text-indigo-600 font-medium text-lg transition-colors"
            >
              Success Stories
            </Link>

            <Link
              to="/about"
              className="text-gray-700 hover:text-indigo-600 font-medium text-lg transition-colors"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="text-gray-700 hover:text-indigo-600 font-medium text-lg transition-colors"
            >
              Contact
            </Link>

            <Link
              to="/become-bloomer"
              className="flex items-center space-x-2 bg-mint-500 hover:bg-mint-600 text-white px-6 py-3 rounded-lg font-medium text-lg transition-colors mr-4"
            >
              <UserPlus size={20} />
              <span>Become a Bloomer</span>
            </Link>

            <Link
              to="/login"
              className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 font-medium text-lg transition-colors"
            >
              <User size={20} />
              <span>{t.login}</span>
            </Link>

            <Link
              to="/cart"
              className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 font-medium text-lg transition-colors relative"
            >
              <ShoppingCart size={20} />
              <span>{t.cart}</span>
              {cartTotal > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
                  {cartTotal}
                </span>
              )}
            </Link>

            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 font-medium text-lg transition-colors"
            >
              <Globe size={20} />
              <span>{state.language.code === 'en' ? 'हिंदी' : 'English'}</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
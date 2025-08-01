import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Header from './components/Layout/Header';
import FloatingCart from './components/Layout/FloatingCart';
import ChatBot from './components/Chat/ChatBot';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Login from './pages/Login';
import BecomeBloomer from './pages/BecomeBloomer';
import Checkout from './pages/Checkout';

import Dashboard from './pages/Dashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import Learn from './pages/Learn';
import SellerStore from './pages/SellerStore';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route path="/become-bloomer" element={<BecomeBloomer />} />
              <Route path="/checkout" element={<Checkout />} />

              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/seller/:username" element={<SellerStore />} />
            </Routes>
          </main>
          <FloatingCart />
          <ChatBot />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
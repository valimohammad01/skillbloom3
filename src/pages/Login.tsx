import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Eye, EyeOff, ArrowRight, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { dispatch } = useApp();
  const [loginMethod, setLoginMethod] = useState<'phone' | 'email' | 'google'>('phone');
  const [formData, setFormData] = useState({
    phone: '',
    email: '',
    password: '',
    otp: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const sendOTP = async () => {
    setIsLoading(true);
    // Simulate OTP sending
    setTimeout(() => {
      setOtpSent(true);
      setIsLoading(false);
      alert('OTP sent successfully!');
    }, 1500);
  };

  const verifyOTP = async () => {
    setIsLoading(true);
    // Simulate OTP verification
    setTimeout(() => {
      const user = {
        id: '1',
        name: 'Priya Sharma',
        phone: formData.phone,
        email: formData.email || 'priya@example.com',
        type: 'customer'
      };
      dispatch({ type: 'SET_USER', payload: user });
      setIsLoading(false);
      alert('Login successful!');
      window.history.back();
    }, 1500);
  };

  const handleEmailLogin = async () => {
    setIsLoading(true);
    // Simulate email login
    setTimeout(() => {
      const user = {
        id: '1',
        name: 'Priya Sharma',
        phone: '+91 98765 43210',
        email: formData.email,
        type: 'customer'
      };
      dispatch({ type: 'SET_USER', payload: user });
      setIsLoading(false);
      alert('Login successful!');
      window.history.back();
    }, 1500);
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    // Simulate Google login
    setTimeout(() => {
      const user = {
        id: '1',
        name: 'Priya Sharma',
        phone: '+91 98765 43210',
        email: 'priya.sharma@gmail.com',
        type: 'customer'
      };
      dispatch({ type: 'SET_USER', payload: user });
      setIsLoading(false);
      alert('Google login successful!');
      window.history.back();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-mint-50 via-white to-orange-50">
      <div className="max-w-6xl mx-auto px-8 py-16">
        <div className="grid grid-cols-2 gap-16 items-center">
          {/* Left Side - Welcome */}
          <div>
            <h1 className="text-5xl font-bold text-gray-800 mb-6">Welcome Back!</h1>
            <p className="text-2xl text-orange-500 font-dancing-script italic mb-8">
              आपका स्वागत है
            </p>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Login to continue your entrepreneurial journey with SkillBloom. 
              Access your dashboard, manage orders, and grow your business.
            </p>
            
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Why Login?</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                  <span className="text-lg text-gray-600">Track your orders</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-mint-500 rounded-full"></div>
                  <span className="text-lg text-gray-600">Manage your store</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-lg text-gray-600">View earnings</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-lg text-gray-600">Connect with customers</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Login to SkillBloom</h2>

            {/* Login Method Selection */}
            <div className="flex space-x-2 mb-8 bg-gray-100 rounded-lg p-2">
              <button
                onClick={() => setLoginMethod('phone')}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
                  loginMethod === 'phone' 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Phone size={16} className="inline mr-2" />
                Phone
              </button>
              <button
                onClick={() => setLoginMethod('email')}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
                  loginMethod === 'email' 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Mail size={16} className="inline mr-2" />
                Email
              </button>
            </div>

            {/* Phone Login */}
            {loginMethod === 'phone' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                    placeholder="+91 98765 43210"
                    disabled={otpSent}
                  />
                </div>

                {otpSent && (
                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-3">
                      Enter OTP
                    </label>
                    <input
                      type="text"
                      name="otp"
                      value={formData.otp}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                      placeholder="Enter 6-digit OTP"
                      maxLength={6}
                    />
                  </div>
                )}

                <button
                  onClick={otpSent ? verifyOTP : sendOTP}
                  disabled={isLoading || (!otpSent && !formData.phone) || (otpSent && !formData.otp)}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>{otpSent ? 'Verify OTP' : 'Send OTP'}</span>
                      <ArrowRight size={20} />
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Email Login */}
            {loginMethod === 'email' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg pr-12"
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleEmailLogin}
                  disabled={isLoading || !formData.email || !formData.password}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Login</span>
                      <ArrowRight size={20} />
                    </>
                  )}
                </button>

                <div className="text-center">
                  <button className="text-indigo-600 hover:text-indigo-700 font-medium">
                    Forgot Password?
                  </button>
                </div>
              </div>
            )}

            {/* Divider */}
            <div className="my-8 flex items-center">
              <div className="flex-1 border-t border-gray-300"></div>
              <span className="px-4 text-gray-500">or</span>
              <div className="flex-1 border-t border-gray-300"></div>
            </div>

            {/* Google Login */}
            <button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full bg-white border-2 border-gray-300 hover:border-gray-400 text-gray-700 py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-3"
            >
              <img src="https://developers.google.com/identity/images/g-logo.png" alt="Google" className="w-6 h-6" />
              <span>Continue with Google</span>
            </button>

            {/* Sign Up Link */}
            <div className="mt-8 text-center">
              <p className="text-lg text-gray-600">
                Don't have an account?{' '}
                <Link to="/become-bloomer" className="text-indigo-600 hover:text-indigo-700 font-semibold">
                  Become a Bloomer
                </Link>
              </p>
            </div>

            {/* Help */}
            <div className="mt-6 text-center">
              <p className="text-gray-500 mb-4">Need help logging in?</p>
              <a
                href="https://wa.me/919876543210?text=Hi, I need help with login"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium"
              >
                <MessageCircle size={16} />
                <span>Chat with Support</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
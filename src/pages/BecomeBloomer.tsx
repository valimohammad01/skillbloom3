import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Phone, Mail, MapPin, Briefcase, Camera, ArrowRight, Star, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';

const categories = [
  'Food & Snacks', 'Home Decor', 'Jewelry', 'Tailoring & Clothes',
  'Beauty Services', 'Gifts & Crafts', 'Accessories', 'Tutoring', 'Home Help'
];

export default function BecomeBloomer() {
  const { dispatch } = useApp();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Info
    name: '',
    phone: '',
    email: '',
    city: '',
    state: '',
    address: '',
    
    // Business Info
    businessName: '',
    categories: [] as string[],
    experience: '',
    description: '',
    
    // Profile
    profilePhoto: null as File | null,
    
    // Verification
    otp: '',
    agreeTerms: false
  });
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleCategoryToggle = (category: string) => {
    const updatedCategories = formData.categories.includes(category)
      ? formData.categories.filter(c => c !== category)
      : [...formData.categories, category];
    setFormData({ ...formData, categories: updatedCategories });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, profilePhoto: e.target.files[0] });
    }
  };

  const sendOTP = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setOtpSent(true);
      setIsLoading(false);
      alert('OTP sent to your phone number!');
    }, 1500);
  };

  const verifyAndComplete = async () => {
    setIsLoading(true);
    setTimeout(() => {
      const newSeller = {
        id: Date.now().toString(),
        name: formData.name,
        bio: formData.description,
        avatar: formData.profilePhoto ? URL.createObjectURL(formData.profilePhoto) : 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150',
        rating: 5.0,
        totalOrders: 0,
        categories: formData.categories,
        city: formData.city,
        businessName: formData.businessName
      };

      const user = {
        id: newSeller.id,
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        type: 'seller',
        seller: newSeller
      };

      dispatch({ type: 'SET_USER', payload: user });
      dispatch({ type: 'SET_SELLERS', payload: [newSeller] });
      
      setIsLoading(false);
      alert('Congratulations! Your SkillBloom store is ready. Welcome to the Bloomer family!');
      window.location.href = '/dashboard';
    }, 2000);
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-mint-50">
      <div className="max-w-6xl mx-auto px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">Become a Bloomer</h1>
          <p className="text-2xl text-orange-500 font-dancing-script italic mb-8">
            अपना सपनों का बिज़नेस शुरू करें
          </p>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Join thousands of successful women entrepreneurs who have transformed their skills into thriving businesses
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3, 4].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                  step >= stepNum ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {stepNum}
                </div>
                {stepNum < 4 && (
                  <div className={`w-16 h-1 mx-2 ${
                    step > stepNum ? 'bg-indigo-600' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-4 space-x-8">
            <span className={`text-sm ${step >= 1 ? 'text-indigo-600 font-semibold' : 'text-gray-500'}`}>
              Personal Info
            </span>
            <span className={`text-sm ${step >= 2 ? 'text-indigo-600 font-semibold' : 'text-gray-500'}`}>
              Business Details
            </span>
            <span className={`text-sm ${step >= 3 ? 'text-indigo-600 font-semibold' : 'text-gray-500'}`}>
              Profile Setup
            </span>
            <span className={`text-sm ${step >= 4 ? 'text-indigo-600 font-semibold' : 'text-gray-500'}`}>
              Verification
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-12">
          {/* Left Side - Benefits */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Why Join SkillBloom?</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-mint-100 p-3 rounded-full">
                  <TrendingUp className="text-mint-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Grow Your Income</h4>
                  <p className="text-gray-600">Average sellers earn ₹8,000-₹25,000 per month</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 p-3 rounded-full">
                  <Star className="text-orange-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Build Your Brand</h4>
                  <p className="text-gray-600">Get your own store page and customer base</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <User className="text-indigo-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Full Support</h4>
                  <p className="text-gray-600">24/7 help with orders, payments, and growth</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-mint-50 to-orange-50 rounded-lg">
              <h4 className="font-bold text-gray-800 mb-3">Success Story</h4>
              <p className="text-gray-600 italic mb-3">
                "I started with just 5 pickle jars. Now I earn ₹15,000 monthly and serve 200+ families!"
              </p>
              <p className="text-sm text-gray-500">- Sunita Gupta, Jaipur</p>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="col-span-2 bg-white rounded-xl shadow-sm p-8">
            {/* Step 1: Personal Information */}
            {step === 1 && (
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Personal Information</h2>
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
                        value={formData.name}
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
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                        placeholder="+91 98765 43210"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-3">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-3">
                      City *
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                        placeholder="Jaipur"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-3">
                      State *
                    </label>
                    <select
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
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
                      Address *
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                      placeholder="Enter your complete address"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Business Details */}
            {step === 2 && (
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Business Details</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-3">
                      Business/Store Name *
                    </label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="text"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                        placeholder="Priya's Kitchen, Meera's Crafts, etc."
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-3">
                      Select Your Categories * (Choose up to 3)
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {categories.map((category) => (
                        <button
                          key={category}
                          type="button"
                          onClick={() => handleCategoryToggle(category)}
                          disabled={!formData.categories.includes(category) && formData.categories.length >= 3}
                          className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                            formData.categories.includes(category)
                              ? 'bg-indigo-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50'
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-3">
                      Experience Level *
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                      required
                    >
                      <option value="">Select Experience</option>
                      <option value="beginner">Beginner (Just starting)</option>
                      <option value="intermediate">Intermediate (1-3 years)</option>
                      <option value="experienced">Experienced (3+ years)</option>
                      <option value="expert">Expert (5+ years)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-3">
                      Tell us about your skills and what you offer *
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                      placeholder="Describe your products/services, specialties, and what makes you unique..."
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Profile Setup */}
            {step === 3 && (
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Profile Setup</h2>
                <div className="space-y-8">
                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-3">
                      Profile Photo *
                    </label>
                    <div className="flex items-center space-x-6">
                      <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                        {formData.profilePhoto ? (
                          <img
                            src={URL.createObjectURL(formData.profilePhoto)}
                            alt="Profile"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Camera className="text-gray-400" size={32} />
                        )}
                      </div>
                      <div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                          id="profile-photo"
                        />
                        <label
                          htmlFor="profile-photo"
                          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium cursor-pointer inline-block transition-colors"
                        >
                          Upload Photo
                        </label>
                        <p className="text-sm text-gray-500 mt-2">
                          Choose a clear, friendly photo of yourself
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-mint-50 rounded-lg p-6">
                    <h4 className="text-xl font-semibold text-gray-800 mb-4">Your Store Preview</h4>
                    <div className="bg-white rounded-lg p-6 border-2 border-mint-200">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                          {formData.profilePhoto ? (
                            <img
                              src={URL.createObjectURL(formData.profilePhoto)}
                              alt="Profile"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <User className="text-gray-400" size={24} />
                          )}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">
                            {formData.businessName || 'Your Business Name'}
                          </h3>
                          <p className="text-gray-600">by {formData.name || 'Your Name'}</p>
                          <p className="text-sm text-gray-500">{formData.city}, {formData.state}</p>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-4">
                        {formData.description || 'Your business description will appear here...'}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {formData.categories.map((category, index) => (
                          <span
                            key={index}
                            className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Verification */}
            {step === 4 && (
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Phone Verification</h2>
                <div className="space-y-6">
                  <div className="bg-indigo-50 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Almost Done!</h4>
                    <p className="text-gray-600">
                      We'll send an OTP to <strong>{formData.phone}</strong> to verify your phone number.
                    </p>
                  </div>

                  {!otpSent ? (
                    <button
                      onClick={sendOTP}
                      disabled={isLoading}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-2"
                    >
                      {isLoading ? (
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <Phone size={20} />
                          <span>Send OTP</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-lg font-medium text-gray-700 mb-3">
                          Enter OTP
                        </label>
                        <input
                          type="text"
                          name="otp"
                          value={formData.otp}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg text-center"
                          placeholder="Enter 6-digit OTP"
                          maxLength={6}
                        />
                      </div>

                      <div className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          name="agreeTerms"
                          checked={formData.agreeTerms}
                          onChange={handleInputChange}
                          className="mt-1 w-5 h-5 text-indigo-600"
                          required
                        />
                        <label className="text-gray-600">
                          I agree to SkillBloom's{' '}
                          <Link to="/terms" className="text-indigo-600 hover:text-indigo-700">
                            Terms of Service
                          </Link>{' '}
                          and{' '}
                          <Link to="/privacy" className="text-indigo-600 hover:text-indigo-700">
                            Privacy Policy
                          </Link>
                        </label>
                      </div>

                      <button
                        onClick={verifyAndComplete}
                        disabled={isLoading || !formData.otp || !formData.agreeTerms}
                        className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-2"
                      >
                        {isLoading ? (
                          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <>
                            <span>Complete Registration</span>
                            <ArrowRight size={20} />
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-12">
              <button
                onClick={prevStep}
                disabled={step === 1}
                className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
              >
                Previous
              </button>

              {step < 4 && (
                <button
                  onClick={nextStep}
                  disabled={
                    (step === 1 && (!formData.name || !formData.phone || !formData.email || !formData.city || !formData.state || !formData.address)) ||
                    (step === 2 && (!formData.businessName || formData.categories.length === 0 || !formData.experience || !formData.description)) ||
                    (step === 3 && !formData.profilePhoto)
                  }
                  className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors flex items-center space-x-2"
                >
                  <span>Next</span>
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
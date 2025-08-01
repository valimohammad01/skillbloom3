import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    userType: 'customer'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      userType: 'customer'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-none px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">Contact Us</h1>
          <p className="text-2xl text-orange-500 font-dancing-script italic mb-8">
            We're Here to Help You Bloom
          </p>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Have questions about starting your business or need support? Our team is ready to assist you 
            on your entrepreneurial journey.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Get in Touch</h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <Mail className="text-indigo-600" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">Email</h4>
                  <p className="text-lg text-gray-600">skillbloom3@gmail.com</p>
                  <p className="text-sm text-gray-500">We respond within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-mint-100 p-3 rounded-full">
                  <Phone className="text-mint-600" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">WhatsApp Support</h4>
                  <p className="text-lg text-gray-600">+91 98765 43210</p>
                  <p className="text-sm text-gray-500">Available 9 AM - 7 PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 p-3 rounded-full">
                  <MapPin className="text-orange-600" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">Location</h4>
                  <p className="text-lg text-gray-600">Jaipur, Rajasthan</p>
                  <p className="text-sm text-gray-500">Serving all of India</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-purple-100 p-3 rounded-full">
                  <Clock className="text-purple-600" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">Support Hours</h4>
                  <p className="text-lg text-gray-600">Mon - Sat: 9 AM - 7 PM</p>
                  <p className="text-sm text-gray-500">Sunday: 10 AM - 4 PM</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h4 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h4>
              <div className="space-y-3">
                <a
                  href="https://wa.me/919876543210?text=Hi, I need help with SkillBloom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 bg-green-50 hover:bg-green-100 p-3 rounded-lg transition-colors"
                >
                  <MessageCircle className="text-green-600" size={20} />
                  <span className="text-green-700 font-medium">Chat on WhatsApp</span>
                </a>
                <button className="flex items-center space-x-3 bg-indigo-50 hover:bg-indigo-100 p-3 rounded-lg transition-colors w-full">
                  <Phone className="text-indigo-600" size={20} />
                  <span className="text-indigo-700 font-medium">Schedule a Call</span>
                </button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-span-2 bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Send us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    I am a *
                  </label>
                  <select
                    name="userType"
                    value={formData.userType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                    required
                  >
                    <option value="customer">Customer</option>
                    <option value="seller">Seller/Entrepreneur</option>
                    <option value="partner">Business Partner</option>
                    <option value="media">Media/Press</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                    placeholder="your@email.com"
                    required
                  />
                </div>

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
                  />
                </div>
              </div>

              <div>
                <label className="block text-lg font-medium text-gray-700 mb-3">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                  placeholder="What can we help you with?"
                  required
                />
              </div>

              <div>
                <label className="block text-lg font-medium text-gray-700 mb-3">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                  placeholder="Tell us more about your question or how we can help..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-lg font-semibold text-lg flex items-center justify-center space-x-2 transition-colors"
              >
                <Send size={20} />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 bg-white rounded-xl shadow-sm p-12">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Frequently Asked Questions</h2>
          <div className="grid grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">How do I start selling on SkillBloom?</h4>
                <p className="text-lg text-gray-600">
                  Simply click "Become a Bloomer", create your account, and start uploading your products. 
                  Our team will guide you through the process.
                </p>
              </div>
              
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Is there any fee to join?</h4>
                <p className="text-lg text-gray-600">
                  No, joining SkillBloom is completely free. We only charge a small commission on successful sales.
                </p>
              </div>
              
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">How do I receive payments?</h4>
                <p className="text-lg text-gray-600">
                  You can receive payments directly through UPI, bank transfer, or cash on delivery. 
                  We also support online payment gateways.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Can I sell food items from home?</h4>
                <p className="text-lg text-gray-600">
                  Yes! Many of our successful sellers offer homemade food. Just ensure proper hygiene 
                  and packaging standards.
                </p>
              </div>
              
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Do I need any licenses?</h4>
                <p className="text-lg text-gray-600">
                  For small-scale homemade goods, usually no special license is required. 
                  We'll guide you if any documentation is needed.
                </p>
              </div>
              
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">How do customers find my products?</h4>
                <p className="text-lg text-gray-600">
                  Your products appear in our marketplace, and customers can also visit your 
                  personal store page that we create for you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
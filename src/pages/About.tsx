import React from 'react';
import { Heart, Users, Target, Mail, MapPin } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-none px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">About SkillBloom</h1>
          <p className="text-2xl text-orange-500 font-dancing-script italic mb-8">
            Seva Ka Digital Saathi
          </p>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            A digital partner helping Indian women turn homes into service centers. 
            We believe every woman has unique skills that can bloom into successful businesses.
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid grid-cols-3 gap-12 mb-16">
          <div className="text-center p-8 bg-mint-50 rounded-xl">
            <div className="bg-mint-500 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <Heart size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
            <p className="text-lg text-gray-600">
              Empowering Indian women to transform their skills into sustainable income sources 
              from the comfort of their homes.
            </p>
          </div>

          <div className="text-center p-8 bg-orange-50 rounded-xl">
            <div className="bg-orange-500 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <Users size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Community</h3>
            <p className="text-lg text-gray-600">
              Building a supportive network of women entrepreneurs who inspire and help 
              each other grow their businesses.
            </p>
          </div>

          <div className="text-center p-8 bg-indigo-50 rounded-xl">
            <div className="bg-indigo-500 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <Target size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Goal</h3>
            <p className="text-lg text-gray-600">
              Creating 1 lakh women-led stores by 2026, making every neighborhood a hub 
              of local entrepreneurship.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-gradient-to-r from-mint-50 to-orange-50 rounded-xl p-12 mb-16">
          <div className="grid grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                SkillBloom was born from the belief that every Indian woman possesses unique talents 
                that can flourish into successful businesses. We started in Jaipur with a simple idea: 
                what if we could help women monetize their cooking, crafting, and caring skills?
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Today, we're building a platform that connects talented women with customers who 
                appreciate authentic, homemade products and personalized services. From traditional 
                sweets to modern accessories, from mehndi art to tutoring services - we celebrate 
                the diversity of women's skills.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our technology is designed to be simple yet powerful, ensuring that even those 
                new to digital platforms can easily showcase their talents and grow their businesses.
              </p>
            </div>
            <div className="text-center">
              <img
                src="https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=500"
                alt="Indian women entrepreneurs"
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-xl shadow-sm border-2 border-gray-100 p-12">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Get in Touch</h2>
          <div className="grid grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <Mail className="text-indigo-600" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-800">Email Us</h4>
                  <p className="text-lg text-gray-600">skillbloom3@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="bg-orange-100 p-3 rounded-full">
                  <MapPin className="text-orange-600" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-800">Location</h4>
                  <p className="text-lg text-gray-600">Jaipur, Rajasthan, India</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-mint-50 p-8 rounded-xl">
              <h4 className="text-2xl font-bold text-gray-800 mb-4">Join Our Mission</h4>
              <p className="text-lg text-gray-600 mb-6">
                Whether you're a talented woman looking to start your business or someone who 
                wants to support local entrepreneurs, we'd love to hear from you.
              </p>
              <div className="space-y-3">
                <p className="text-lg text-gray-700">
                  <strong>For Sellers:</strong> Start your journey today
                </p>
                <p className="text-lg text-gray-700">
                  <strong>For Customers:</strong> Discover amazing local products
                </p>
                <p className="text-lg text-gray-700">
                  <strong>For Partners:</strong> Let's grow together
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
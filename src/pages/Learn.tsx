import React from 'react';
import { Star, TrendingUp, Award, ArrowRight } from 'lucide-react';

const successStories = [
  {
    id: 1,
    name: 'Sunita Gupta',
    category: 'Food & Snacks',
    city: 'Jaipur',
    photo: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=300',
    quote: 'Sold 50 jars of pickles in my first month!',
    monthlyEarning: 8500,
    story: 'Started with traditional Rajasthani pickles, now serves 200+ families across Jaipur.',
    achievement: 'First to earn ₹10,000 in a month'
  },
  {
    id: 2,
    name: 'Kavita Singh',
    category: 'Beauty Services',
    city: 'Delhi',
    photo: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300',
    quote: 'My mehndi art is now booked for 3 weeks ahead!',
    monthlyEarning: 12000,
    story: 'Expert in bridal mehndi, expanded to home beauty services during festivals.',
    achievement: 'Most booked beauty service provider'
  },
  {
    id: 3,
    name: 'Rekha Patel',
    category: 'Crafts & Gifts',
    city: 'Mumbai',
    photo: 'https://images.pexels.com/photos/1181391/pexels-photo-1181391.jpeg?auto=compress&cs=tinysrgb&w=300',
    quote: 'My handmade bags are loved by college students!',
    monthlyEarning: 15000,
    story: 'Creates trendy bags and accessories, popular among young professionals.',
    achievement: 'Highest rated craft seller'
  },
  {
    id: 4,
    name: 'Meera Devi',
    category: 'Home Decor',
    city: 'Pune',
    photo: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300',
    quote: 'Turned my hobby into ₹20,000 monthly income!',
    monthlyEarning: 20000,
    story: 'Specializes in festival decorations and custom home decor items.',
    achievement: 'Top earning home decor seller'
  },
  {
    id: 5,
    name: 'Pooja Sharma',
    category: 'Tutoring',
    city: 'Ahmedabad',
    photo: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=300',
    quote: 'Teaching 25 kids from home, earning ₹18,000!',
    monthlyEarning: 18000,
    story: 'Former teacher now runs successful home tutoring for primary school children.',
    achievement: 'Most students taught simultaneously'
  },
  {
    id: 6,
    name: 'Deepika Jain',
    category: 'Tailoring',
    city: 'Lucknow',
    photo: 'https://images.pexels.com/photos/1181605/pexels-photo-1181605.jpeg?auto=compress&cs=tinysrgb&w=300',
    quote: 'My custom blouses are in high demand!',
    monthlyEarning: 14000,
    story: 'Expert in traditional and modern blouse designs, serves brides across the city.',
    achievement: 'Fastest growing tailoring business'
  }
];

export default function Learn() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-none px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">Success Stories</h1>
          <p className="text-2xl text-orange-500 font-dancing-script italic mb-8">
            Real Women, Real Success
          </p>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Meet the inspiring women who transformed their skills into thriving businesses. 
            Their journeys prove that with the right platform, every woman can bloom.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-4 gap-8 mb-16">
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <div className="text-4xl font-bold text-indigo-600 mb-2">500+</div>
            <div className="text-lg text-gray-600">Active Sellers</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <div className="text-4xl font-bold text-mint-600 mb-2">₹2.5L</div>
            <div className="text-lg text-gray-600">Total Earnings</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <div className="text-4xl font-bold text-orange-600 mb-2">15K+</div>
            <div className="text-lg text-gray-600">Happy Customers</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">9</div>
            <div className="text-lg text-gray-600">Categories</div>
          </div>
        </div>

        {/* Success Stories Grid */}
        <div className="grid grid-cols-3 gap-8 mb-16">
          {successStories.map((story) => (
            <div key={story.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={story.photo}
                    alt={story.name}
                    className="w-16 h-16 object-cover rounded-full"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{story.name}</h3>
                    <p className="text-gray-600">{story.city}</p>
                    <span className="inline-block bg-indigo-100 text-indigo-800 text-sm px-3 py-1 rounded-full mt-1">
                      {story.category}
                    </span>
                  </div>
                </div>

                <blockquote className="text-lg text-gray-700 italic mb-4 border-l-4 border-orange-500 pl-4">
                  "{story.quote}"
                </blockquote>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Monthly Earning:</span>
                    <span className="text-2xl font-bold text-green-600">₹{story.monthlyEarning.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Award className="text-yellow-500" size={16} />
                    <span className="text-sm text-gray-600">{story.achievement}</span>
                  </div>
                </div>

                <p className="text-gray-600 mb-4">{story.story}</p>

                <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors">
                  <span>Read Full Story</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-indigo-600 to-orange-500 rounded-xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to Write Your Success Story?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Join thousands of women who have already started their entrepreneurial journey with SkillBloom. 
            Your skills are valuable, and we're here to help you monetize them.
          </p>
          <div className="flex justify-center space-x-6">
            <button className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
              Start Your Store Today
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-indigo-600 transition-colors">
              Learn More
            </button>
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-16 bg-white rounded-xl shadow-sm p-12">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Tips for Success</h2>
          <div className="grid grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Getting Started</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="bg-mint-500 text-white rounded-full p-1 mt-1">
                    <span className="text-xs font-bold px-2">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Choose Your Niche</h4>
                    <p className="text-gray-600">Focus on what you do best - cooking, crafting, or services</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="bg-mint-500 text-white rounded-full p-1 mt-1">
                    <span className="text-xs font-bold px-2">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Take Great Photos</h4>
                    <p className="text-gray-600">Good lighting and clean backgrounds make products shine</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="bg-mint-500 text-white rounded-full p-1 mt-1">
                    <span className="text-xs font-bold px-2">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Price Competitively</h4>
                    <p className="text-gray-600">Research local prices and value your time properly</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Growing Your Business</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="bg-orange-500 text-white rounded-full p-1 mt-1">
                    <span className="text-xs font-bold px-2">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Deliver Quality</h4>
                    <p className="text-gray-600">Consistent quality builds trust and repeat customers</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="bg-orange-500 text-white rounded-full p-1 mt-1">
                    <span className="text-xs font-bold px-2">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Engage with Customers</h4>
                    <p className="text-gray-600">Respond quickly and build personal relationships</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="bg-orange-500 text-white rounded-full p-1 mt-1">
                    <span className="text-xs font-bold px-2">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Expand Gradually</h4>
                    <p className="text-gray-600">Add new products based on customer feedback</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
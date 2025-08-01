import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqData = [
  {
    id: 1,
    question: 'How do I start my shop on SkillBloom?',
    answer: 'Click "Become a Bloomer", sign in with your phone number or Google account, and add your first product. Our team will guide you through the process and help you set up your store.'
  },
  {
    id: 2,
    question: 'Do I need a license to sell food items?',
    answer: 'For small-scale homemade food items, you typically don\'t need special licenses. However, we recommend following basic hygiene standards and proper packaging. For larger operations, we\'ll guide you on any required documentation.'
  },
  {
    id: 3,
    question: 'How will I get paid for my sales?',
    answer: 'You can receive payments directly through UPI, bank transfer, or cash on delivery. For online payments, we use secure payment gateways like Razorpay. Payments are processed quickly and securely.'
  },
  {
    id: 4,
    question: 'Can I use my phone to manage orders?',
    answer: 'Yes! While our platform is optimized for desktop, you can manage orders through WhatsApp on your phone. We send order notifications and you can update order status easily.'
  },
  {
    id: 5,
    question: 'Is there any fee to join SkillBloom?',
    answer: 'Joining SkillBloom is completely free! We only charge a small commission (5-10%) on successful sales. There are no monthly fees or hidden charges.'
  },
  {
    id: 6,
    question: 'How do customers find my products?',
    answer: 'Your products appear in our main marketplace where customers can search and browse. You also get a personal store page that you can share with friends and family. We help promote quality sellers through our platform.'
  },
  {
    id: 7,
    question: 'What if I need help with photography or product descriptions?',
    answer: 'We provide guides and tips for taking great product photos and writing compelling descriptions. Our support team is also available to help you optimize your listings for better visibility.'
  },
  {
    id: 8,
    question: 'Can I sell services like tutoring or beauty treatments?',
    answer: 'Absolutely! SkillBloom supports both products and services. You can offer tutoring, mehndi application, tailoring services, home cleaning, and many other services from your location.'
  }
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [showAll, setShowAll] = useState(false);

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const displayedFAQs = showAll ? faqData : faqData.slice(0, 4);

  return (
    <div className="bg-white rounded-xl shadow-sm p-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
        <p className="text-xl text-gray-600">Get answers to common questions about SkillBloom</p>
      </div>

      <div className="max-w-4xl mx-auto space-y-4">
        {displayedFAQs.map((faq) => (
          <div key={faq.id} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleItem(faq.id)}
              className="w-full px-6 py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
            >
              <span className="text-lg font-semibold text-gray-800">{faq.question}</span>
              {openItems.includes(faq.id) ? (
                <ChevronUp className="text-gray-600" size={20} />
              ) : (
                <ChevronDown className="text-gray-600" size={20} />
              )}
            </button>
            
            {openItems.includes(faq.id) && (
              <div className="px-6 py-4 bg-white border-t border-gray-200">
                <p className="text-lg text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {!showAll && faqData.length > 4 && (
        <div className="text-center mt-8">
          <button
            onClick={() => setShowAll(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors"
          >
            See More Questions
          </button>
        </div>
      )}

      {showAll && (
        <div className="text-center mt-8">
          <button
            onClick={() => setShowAll(false)}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-8 py-3 rounded-lg font-semibold text-lg transition-colors"
          >
            Show Less
          </button>
        </div>
      )}
    </div>
  );
}
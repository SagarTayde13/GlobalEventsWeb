// --- src/components/GetStartedPage.js ---

import React from 'react';
import { Search, ClipboardEdit, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';

// 1. Define the steps with icons
const steps = [
  {
    icon: Search,
    title: 'Explore Events',
    description: 'Search, browse, or filter by category to find the perfect event or activity for you.',
  },
  {
    icon: ClipboardEdit,
    title: 'Register in Minutes',
    description: 'Click "Register Now" on any event and fill out our simple, secure form.',
  },
  {
    icon: Ticket,
    title: 'Live the Action',
    description: 'Receive your digital ticket instantly. You\'re all set to enjoy your adventure!',
  }
];

export default function GetStartedPage() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header --- */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 sm:text-5xl tracking-tight">
            How It Works
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Your next adventure is just a few clicks away.
          </p>
        </div>
        
        {/* --- Steps Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center border-t-4 border-blue-500"
            >
              {/* --- Icon --- */}
              <div className="flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6 shadow-inner">
                <step.icon className="w-10 h-10 text-blue-600" />
              </div>
              
              {/* --- Step Number --- */}
              <span className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2">
                Step {index + 1}
              </span>
              
              {/* --- Text Content --- */}
              <h3 className="text-2xl font-bold text-gray-800 mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>

        {/* --- Call to Action (CTA) --- */}
        <div className="text-center mt-16">
          <Link
            to="/events"
            className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
          >
            Start Exploring Now
          </Link>
        </div>

      </div>
    </section>
  );
}
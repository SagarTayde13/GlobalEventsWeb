// --- src/components/RegisterPage.js (WITH CONFETTI) ---
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti'; // 1. Import confetti

export default function RegisterPage({ allEvents }) {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const event = allEvents.find(e => e.id.toString() === eventId);

  const handleRegister = (e) => {
    e.preventDefault();
    
    // 2. TRIGGER THE CONFETTI CANNON!
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }, // Starts from bottom-center
      colors: ['#2563eb', '#9333ea', '#db2777'] // Your brand colors
    });

    toast.success(`You are going to ${event.title}!`);
    
    setTimeout(() => {
      navigate('/');
    }, 3000); // Wait 3 seconds to enjoy the confetti
  };

  if (!event) return <div>Event not found</div>;

  return (
    <section className="py-20 bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="max-w-2xl w-full mx-auto px-4">
        <div className="bg-white p-8 rounded-2xl shadow-2xl border-t-4 border-blue-600">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Register for: {event.title}
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            {event.location} | {event.date}
          </p>
          
          <form className="space-y-6" onSubmit={handleRegister}>
            {/* Inputs (Name/Email) remain the same ... */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Full Name</label>
              <input type="text" required className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email Address</label>
              <input type="email" required className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500" />
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity shadow-lg transform active:scale-95"
            >
              Confirm Registration
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
// --- src/App.js (FINAL VERSION) ---
import React, { useState } from 'react'; 
import { Toaster } from 'react-hot-toast';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import CategoryPage from './components/CategoryPage.js';
import RegisterPage from './components/RegisterPage';
import { featuredEvents, categories } from './data'; 
import EventsPage from './components/EventsPage';
import ActivitiesPage from './components/ActivitiesPage';
import DestinationPage from './components/DestinationPage'; 
import BlogPage from './components/BlogPage';
import GetStartedPage from './components/GetStartedPage';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="font-['Inter'] antialiased text-gray-900 min-h-screen relative selection:bg-blue-500 selection:text-white">
      
      {/* BACKGROUND LAYER */}
      <div className="fixed inset-0 -z-10 h-full w-full bg-white">
        <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-blue-400/30 rounded-full blur-[100px] mix-blend-multiply animate-blob" />
        <div className="absolute top-[-10%] right-[-10%] w-[35rem] h-[35rem] bg-purple-400/30 rounded-full blur-[100px] mix-blend-multiply animate-blob animation-delay-2000" />
        <div className="absolute bottom-[-20%] left-[20%] w-[45rem] h-[45rem] bg-pink-400/30 rounded-full blur-[100px] mix-blend-multiply animate-blob animation-delay-4000" />
      </div>

      <Toaster position="top-center" />
      
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      
      <main className="relative z-0">
        <Routes>
          <Route 
            path="/" 
            element={<HomePage 
              categories={categories} 
              featuredEvents={featuredEvents} 
              searchTerm={searchTerm}
            />} 
          />
          
          <Route path="/login" element={<LoginPage />} />
          
          <Route 
            path="/category/:categoryName" 
            element={<CategoryPage allEvents={featuredEvents} />} 
          />
          
          <Route 
            path="/register/:eventId" 
            element={<RegisterPage allEvents={featuredEvents} />} 
          />
          
          <Route path="/get-started" element={<GetStartedPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/destination" element={<DestinationPage />} />
          <Route path="/blog" element={<BlogPage />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
}
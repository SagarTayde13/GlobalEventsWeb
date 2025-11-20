// --- src/components/Hero.js (FINAL COMPLETE VERSION) ---
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation'; 
import { Flag, Wind } from 'lucide-react'; 
// CORRECT
import FloatingCard from './FloatingCard';

// Animation variants
const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.2 } } };
const itemVariants = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };

const Hero = () => {
  return (
    // 1. GLASS BACKGROUND APPLIED HERE (bg-white/50)
    <section className="relative min-h-[90vh] flex items-center bg-white/50 backdrop-blur-sm overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-20">
        
        {/* --- LEFT SIDE --- */}
        <motion.div 
          className="z-10"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.h1 variants={itemVariants} className="text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tighter h-[160px] sm:h-auto">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Live The
            </span>
            <br />
            <span className="text-blue-600">
              <TypeAnimation
                sequence={[ 'Action.', 1000, 'Adventure.', 1000, 'Dream.', 1000, 'Moment.', 1000 ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent"
              />
            </span>
          </motion.h1>
          
           <motion.p variants={itemVariants} className="mt-6 text-lg text-gray-600 max-w-md">
             Discover thousands of sports events. Your next adventure starts here.
           </motion.p>
           
           <motion.div variants={itemVariants} className="mt-10 flex gap-4">
             <Link to="/get-started" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 shadow-lg hover:scale-105 transform transition-transform">Get Started</Link>
             <Link to="/events" className="bg-gray-100 text-gray-800 px-8 py-3 rounded-full font-bold hover:bg-gray-200 hover:scale-105 transform transition-transform">Explore</Link>
           </motion.div>
        </motion.div>
        
        {/* --- RIGHT SIDE (IMAGE & FLOATING CARDS) --- */}
        <div className="relative h-[30rem] lg:h-full w-full">
           <motion.img 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            src="https://miro.medium.com/v2/resize:fit:4800/format:webp/1*7C2IFLNNE2heF-jwlo8XBQ.jpeg" 
            className="rounded-3xl shadow-2xl w-full h-full object-cover" 
            alt="Hero"
           />
           
           {/* Floating Card 1 */}
           <motion.div
            animate={{ y: [0, -20, 0] }} 
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute z-10 top-1/4 -left-10 lg:-left-20"
           >
             <FloatingCard 
               title="Live: F1 Grand Prix"
               subtitle="Monaco"
               icon={<Flag className="w-5 h-5 text-red-500" />}
             />
           </motion.div>

           {/* Floating Card 2 */}
           <motion.div
            animate={{ y: [0, 20, 0] }} 
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute z-10 bottom-1/4 -right-10 lg:-right-20"
           >
             <FloatingCard 
               title="Upcoming: Skydiving"
               subtitle="Interlaken, CH"
               icon={<Wind className="w-5 h-5 text-blue-500" />}
             />
           </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
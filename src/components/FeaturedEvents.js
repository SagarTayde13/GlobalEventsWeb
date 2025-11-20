import React from 'react';
import { ArrowRight } from 'lucide-react';
import EventCard from './EventCard';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const FeaturedEvents = ({ featuredEvents }) => {
  return (
    <section className="py-20 bg-white/40 backdrop-blur-sm border-t border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:padding-8">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-4xl font-bold text-center text-gray-800 mb-12">
          Featured Events & Activities
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        <div className="text-center mt-16">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/events" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-lg px-8 py-4 rounded-full shadow-lg group">
              View All Events
              <motion.div initial={{ x: 0 }} whileHover={{ x: 5 }} transition={{ type: 'spring', stiffness: 300 }} className="transition-transform duration-300 group-hover:translate-x-2">
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default FeaturedEvents;
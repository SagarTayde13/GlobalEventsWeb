import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

const EventCard = ({ event }) => {
  return (
    <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
      <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} perspective={1000} scale={1.02} className="bg-white rounded-2xl shadow-xl overflow-hidden h-full flex flex-col">
        <img src={event.image} alt={event.title} className="w-full h-56 object-cover" />
        <div className="p-6 flex flex-col flex-grow">
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full self-start">{event.category}</span>
          <h3 className="font-bold text-2xl mt-4 text-gray-800">{event.title}</h3>
          <div className="mt-3 space-y-2 text-gray-600">
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /><span>{event.location}</span></div>
            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>{event.date}</span></div>
          </div>
          <div className="mt-auto pt-6"> 
            <Link to={`/register/${event.id}`} className="block text-center w-full bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-blue-600 transition-colors">Register Now</Link>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};
export default EventCard;
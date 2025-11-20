import React from 'react';
import { motion } from 'framer-motion';

const FloatingCard = ({ title, subtitle, icon, className = '' }) => {
  return (
    <motion.div className={`bg-white/30 backdrop-blur-xl rounded-2xl shadow-2xl p-4 w-56 border border-white/20 ${className}`}>
      <div className="flex items-center space-x-3">
        <div className="bg-white/50 p-2 rounded-full shadow-lg">{icon}</div>
        <div>
          <h4 className="font-semibold text-gray-900">{title}</h4>
          <p className="text-sm text-gray-700">{subtitle}</p>
        </div>
      </div>
    </motion.div>
  );
};
export default FloatingCard;
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const CategoryHighlight = ({ categories }) => {
  return (
    <section className="py-20 bg-white/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:padding-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Explore by Category</h2>
        <motion.div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6" variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          {categories.map((category) => (
            <motion.div key={category.name} variants={itemVariants} whileHover={{ scale: 1.05, y: -8 }} className="bg-white rounded-2xl shadow-lg flex flex-col items-center justify-center gap-3 cursor-pointer">
              <Link to={`/category/${category.name}`} className="p-6 w-full h-full flex flex-col items-center justify-center">
                <motion.div className="bg-blue-100 p-4 rounded-full transition-colors duration-300" whileHover={{ scale: 1.15 }}>
                  <category.icon className="w-10 h-10 text-blue-600" />
                </motion.div>
                <span className="font-semibold text-gray-700 text-center mt-4">{category.name}</span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
export default CategoryHighlight;
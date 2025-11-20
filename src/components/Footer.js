import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div><h3 className="text-2xl font-bold text-white mb-4">GlobalEvents</h3><p className="text-sm">Your adventure starts here.</p></div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Events</h4>
            <ul className="space-y-2">
              <li><Link to="/category/Football" className="hover:text-white">Football</Link></li>
              <li><Link to="/category/F1 Racing" className="hover:text-white">F1 Racing</Link></li>
              <li><Link to="/events" className="hover:text-white">View All</Link></li>
            </ul>
          </div>
          <div>
             <h4 className="text-lg font-semibold text-white mb-4">Activities</h4>
             <ul className="space-y-2">
               <li><Link to="/category/Sky Diving" className="hover:text-white">Sky Diving</Link></li>
               <li><Link to="/activities" className="hover:text-white">View All</Link></li>
             </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link to="/destinations" className="hover:text-white">Destinations</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-sm"><p>&copy; {new Date().getFullYear()} SagarTayde. All rights reserved.</p></div>
      </div>
    </footer>
  );
};
export default Footer;
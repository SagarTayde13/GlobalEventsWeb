import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu } from 'lucide-react';

const Header = ({ searchTerm, setSearchTerm }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <h1 className="text-3xl font-bold text-blue-600">
              <Link to="/">GlobalEvents</Link>
            </h1>
          </div>
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link to="/events" className="text-gray-600 hover:text-blue-600 font-medium">Events</Link>
            <Link to="/activities" className="text-gray-600 hover:text-blue-600 font-medium">Activities</Link>
            <Link to="/destination" className="text-gray-600 hover:text-blue-600 font-medium">Destinations</Link>
            <Link to="/blog" className="text-gray-600 hover:text-blue-600 font-medium">Blog</Link>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search any event..."
                className="bg-gray-100 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
            <Link to="/login" className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium text-sm hover:bg-blue-700 transition-colors">
              Login
            </Link>
          </div>
          <div className="md:hidden flex items-center">
            <button className="p-2 rounded-md text-gray-600 hover:text-blue-600">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
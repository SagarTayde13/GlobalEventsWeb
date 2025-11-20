import React from 'react';
import { useParams } from 'react-router-dom';
import EventCard from './EventCard';

export default function CategoryPage({ allEvents }) {
  const { categoryName } = useParams();

  const filteredEvents = allEvents.filter(
    event => event.category.toLowerCase() === categoryName.toLowerCase()
  );

  return (
    <section className="py-20 bg-white/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Category: {categoryName}
        </h2>
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600 text-lg">
            No events found in this category.
          </p>
        )}
      </div>
    </section>
  );
}
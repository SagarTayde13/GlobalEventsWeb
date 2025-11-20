
import React from 'react';
import EventCard from './EventCard';
import { featuredEvents } from '../data'; // Import data

export default function ActivitiesPage() {

  const activities = featuredEvents.filter(event => 
    ['Sky Diving', 'Bungee Jumping', 'Skiing'].includes(event.category)
  );

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          All Activities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
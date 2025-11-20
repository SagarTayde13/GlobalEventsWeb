import React from 'react';
import Hero from './Hero'; 
import CategoryHighlight from './CategoryHighlight';
import FeaturedEvents from './FeaturedEvents';

export default function HomePage({ categories, featuredEvents, searchTerm }) {
  const filteredEvents = featuredEvents.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <>
      <Hero />
      <CategoryHighlight categories={categories} />
      <FeaturedEvents featuredEvents={filteredEvents} />
    </>
  );
}
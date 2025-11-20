// --- src/data.js ---

import {
  Goal, 
  Disc,       
  Target,    
  Flag, 
  Waves,
  Wind,       
  Snowflake,  
  Mountain,
  MoveVertical 
} from 'lucide-react';

export const featuredEvents = [
  {
    id: 1,
    title: 'World Cup Finals',
    category: 'Football',
    location: 'Rio de Janeiro, Brazil',
    date: 'Dec 18, 2025',
    image: 'https://placehold.co/600x400/3498db/ffffff?text=World+Cup+Finals'
  },
  {
    id: 2,
    title: 'Interlaken Skydiving',
    category: 'Sky Diving',
    location: 'Interlaken, Switzerland',
    date: 'Aug 05, 2025',
    image: 'https://placehold.co/600x400/9b59b6/ffffff?text=Skydiving'
  },
  {
    id: 3,
    title: 'Monaco Grand Prix',
    category: 'F1 Racing',
    location: 'Monte Carlo, Monaco',
    date: 'May 26, 2025',
    image: 'https://placehold.co/600x400/e74c3c/ffffff?text=Monaco+F1'
  },
  {
    id: 4,
    title: 'Queenstown Bungee',
    category: 'Bungee Jumping',
    location: 'Queenstown, New Zealand',
    date: 'Open All Year',
    image: 'https://placehold.co/600x400/f39c12/ffffff?text=Bungee'
  },
  {
    id: 5,
    title: 'Aspen Skiing Adventure',
    category: 'Skiing',
    location: 'Aspen, USA',
    date: 'Jan 10, 2026',
    image: 'https://placehold.co/600x400/1abc9c/ffffff?text=Skiing'
  },
  {
    id: 6,
    title: 'NBA Finals Game 7',
    category: 'Basketball',
    location: 'Los Angeles, USA',
    date: 'Jun 20, 2025',
    image: 'https://placehold.co/600x400/2ecc71/ffffff?text=NBA+Finals'
  },
];

export const categories = [
  { name: 'Football', icon: Goal },
  { name: 'Baseball', icon: Disc },
  { name: 'Basketball', icon: Target },
  { name: 'F1 Racing', icon: Flag },
  { name: 'Swimming', icon: Waves },
  { name: 'Cricket', icon: Mountain }, 
  { name: 'Sky Diving', icon: Wind },
  { name: 'Paragliding', icon: Wind },
  { name: 'Bungee', icon: MoveVertical },
  { name: 'Skiing', icon: Snowflake },
];
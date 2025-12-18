import { useEffect, useState } from 'react';
import api from '../utils/api';
import EventCard from '../components/EventCard';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const { data } = await api.get('/events');
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-black rounded-full animate-spin" />
        <p className="text-sm font-medium text-gray-400 tracking-widest uppercase">Loading Experience</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      {/* Hero Section - Minimalist approach */}
      <header className="mb-20 mt-8 max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6 leading-[1.1]">
          Discover <span className="text-gray-400">Local</span> Events.
        </h1>
        <p className="text-lg text-gray-500 leading-relaxed">
          A curated space to join the community, share moments, and meet new people in your city.
        </p>
      </header>

      {/* Section Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-400 mb-2">
            Browse
          </h2>
          <h3 className="text-2xl font-bold text-gray-900">Upcoming Events</h3>
        </div>
        <div className="h-[1px] flex-grow ml-8 bg-gray-100 hidden md:block" />
      </div>
      
      {/* Events Grid */}
      {events.length === 0 ? (
        <div className="py-20 text-center border-2 border-dashed border-gray-100 rounded-2xl">
          <p className="text-gray-400 font-medium">No events found. Be the first to create one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {events.map((event) => (
            <div 
              key={event._id} 
              className="transition-transform duration-500 hover:-translate-y-2"
            >
              <EventCard 
                event={event} 
                refreshEvents={fetchEvents} 
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
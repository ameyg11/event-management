// client/src/pages/Home.jsx
import { useEffect, useState } from 'react';
import api from '../utils/api';
import EventCard from '../components/EventCard';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Function to fetch events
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

  // Run on mount
  useEffect(() => {
    fetchEvents();
  }, []);

  if (loading) return <div className="text-center mt-10">Loading events...</div>;

  return (
    <div className="my-8">
      {/* Hero Section */}
      <div className="bg-gray-100 p-8 rounded-lg mb-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Discover Local Events</h1>
        <p className="text-gray-600">Join the community and meet new people.</p>
      </div>

      {/* Events Grid */}
      <h2 className="text-2xl font-bold mb-6">Upcoming Events</h2>
      
      {events.length === 0 ? (
        <p className="text-gray-500 text-center">No events found. Be the first to create one!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard 
              key={event._id} 
              event={event} 
              refreshEvents={fetchEvents} // Pass down the refresh function
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
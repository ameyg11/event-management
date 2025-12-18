import { useEffect, useState } from 'react';
import api from '../utils/api';
import EventCard from '../components/EventCard';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [data, setData] = useState({ createdEvents: [], attendingEvents: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await api.get('/events/myevents');
        setData(data);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="text-center mt-20">Loading Dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-black mb-12">My Dashboard</h1>

      {/* Created Events Section */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 flex items-center">
          <span className="bg-black text-white px-2 py-1 text-xs mr-3 rounded">HOSTING</span>
          Events I Created
        </h2>
        
        {data.createdEvents.length === 0 ? (
          <p className="text-gray-500">You haven't hosted any events yet. <Link to="/create-event" className="text-blue-600 underline">Create one?</Link></p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.createdEvents.map(event => (
              <EventCard key={event._id} event={event} refreshEvents={() => {}} />
            ))}
          </div>
        )}
      </section>

      {/* Attending Events Section */}
      <section>
        <h2 className="text-2xl font-bold mb-6 flex items-center">
          <span className="bg-green-600 text-white px-2 py-1 text-xs mr-3 rounded">GOING</span>
          Attending
        </h2>

        {data.attendingEvents.length === 0 ? (
          <p className="text-gray-500">You aren't attending any events yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.attendingEvents.map(event => (
              <EventCard key={event._id} event={event} refreshEvents={() => {}} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
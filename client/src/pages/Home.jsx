import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // Import Link for navigation
import api from "../utils/api";
import EventCard from "../components/EventCard";
import useAuth from "../hooks/useAuth"; // Import Auth Hook to check login status

const Home = () => {
  const { user } = useAuth(); // Get current user to decide which buttons to show
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const fetchEvents = async () => {
    try {
      let url = "/events?";
      if (searchTerm) url += `search=${searchTerm}&`;
      if (dateFilter) url += `date=${dateFilter}`;

      const { data } = await api.get(url);
      setEvents(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchEvents();
    }, 500); // Wait 500ms after typing stops

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, dateFilter]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-black rounded-full animate-spin" />
        <p className="text-sm font-medium text-gray-400 tracking-widest uppercase">
          Loading Experience
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      {/* Hero Section */}
      <header className="mb-12 mt-8 max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6 leading-[1.1]">
          Discover <span className="text-gray-400">Local</span> Events.
        </h1>
        <p className="text-lg text-gray-500 leading-relaxed mb-8">
          A curated space to join the community, share moments, and meet new
          people in your city.
        </p>

        {/* --- NEW: Dashboard & Action Buttons --- */}
        <div className="flex flex-wrap gap-4">
          {user ? (
            <Link
              to="/dashboard"
              className="bg-black text-white px-8 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-zinc-800 transition-all transform active:scale-95 shadow-lg shadow-gray-200"
            >
              My Dashboard →
            </Link>
          ) : (
            <Link
              to="/login"
              className="bg-black text-white px-8 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-zinc-800 transition-all transform active:scale-95 shadow-lg shadow-gray-200"
            >
              Get Started
            </Link>
          )}

          <Link
            to="/create-event"
            className="bg-white text-black border border-gray-200 px-8 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:border-black transition-colors"
          >
            Create Event
          </Link>
        </div>
      </header>

      {/* --- NEW: Search & Filter Inputs --- */}
      <div className="flex flex-col md:flex-row gap-4 mb-16">
        <div className="flex-grow">
          <input
            type="text"
            placeholder="Search events by title..."
            className="w-full bg-gray-50 border border-gray-200 px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div>
          <input
            type="date"
            className="w-full bg-gray-50 border border-gray-200 px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all text-gray-500"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
        </div>
      </div>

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
          <p className="text-gray-400 font-medium">
            No events found. Be the first to create one!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {events.map((event) => (
            <div
              key={event._id}
              className="transition-transform duration-500 hover:-translate-y-2"
            >
              <EventCard event={event} refreshEvents={fetchEvents} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
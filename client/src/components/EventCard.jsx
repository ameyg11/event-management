// client/src/components/EventCard.jsx
import { format } from 'date-fns'; // We will install this next
import useAuth from '../hooks/useAuth';
import api from '../utils/api';
import { toast } from 'react-toastify';

const EventCard = ({ event, refreshEvents }) => {
  const { user } = useAuth();

  // 1. Calculate Spots Left
  const spotsLeft = event.capacity - event.attendees.length;
  
  // 2. Check Status
  const isFull = spotsLeft <= 0;
  const hasJoined = user && event.attendees.includes(user._id);
  const isOwner = user && event.organizer._id === user._id;

  // 3. Handle RSVP Click
  const handleRSVP = async () => {
    if (!user) {
      toast.error("Please login to join events");
      return;
    }

    try {
      await api.post(`/events/${event._id}/rsvp`);
      toast.success("RSVP Successful! You are going.");
      refreshEvents(); // Reload the list to update numbers
    } catch (error) {
      toast.error(error.response?.data?.message || "RSVP Failed");
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Event Image */}
      <img 
        src={`http://localhost:5000${event.image}`} 
        alt={event.title} 
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        {/* Date Badge */}
        <div className="text-sm text-blue-600 font-semibold mb-1">
          {new Date(event.date).toLocaleDateString()} at {new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold mb-2 truncate">{event.title}</h3>

        {/* Location & Organizer */}
        <p className="text-gray-600 text-sm mb-2">📍 {event.location}</p>
        <p className="text-gray-500 text-xs mb-4">By: {event.organizer.name}</p>

        {/* Capacity Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1">
            <span>Capacity</span>
            <span className={isFull ? "text-red-500 font-bold" : "text-green-600"}>
              {isFull ? "Event Full" : `${spotsLeft} spots left`}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${isFull ? 'bg-red-500' : 'bg-green-500'}`} 
              style={{ width: `${(event.attendees.length / event.capacity) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Action Button */}
        {isOwner ? (
          <button className="w-full bg-gray-300 text-gray-700 py-2 rounded cursor-not-allowed">
            Your Event
          </button>
        ) : hasJoined ? (
          <button className="w-full bg-green-100 text-green-700 py-2 rounded border border-green-300 cursor-not-allowed">
            ✓ You are going
          </button>
        ) : isFull ? (
          <button className="w-full bg-red-100 text-red-700 py-2 rounded cursor-not-allowed">
            Sold Out
          </button>
        ) : (
          <button 
            onClick={handleRSVP}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            RSVP Now
          </button>
        )}
      </div>
    </div>
  );
};

export default EventCard;
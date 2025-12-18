import { format } from "date-fns";
import useAuth from "../hooks/useAuth";
import api from "../utils/api";
import { toast } from "react-toastify";

const EventCard = ({ event, refreshEvents }) => {
  const { user } = useAuth();

  const spotsLeft = event.capacity - event.attendees.length;
  const isFull = spotsLeft <= 0;
  const hasJoined = user && event.attendees.includes(user._id);
  const isOwner = user && event.organizer._id === user._id;

  const handleRSVP = async () => {
    if (!user) {
      toast.error("Please login to join events");
      return;
    }
    try {
      await api.post(`/events/${event._id}/rsvp`);
      toast.success("RSVP Successful!");
      refreshEvents();
    } catch (error) {
      toast.error(error.response?.data?.message || "RSVP Failed");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Delete this event?")) {
      try {
        await api.delete(`/events/${event._id}`);
        toast.success("Event Deleted");
        refreshEvents();
      } catch (error) {
        toast.error(error.response?.data?.message || "Delete Failed");
      }
    }
  };

  return (
    <div className="group bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all duration-300 hover:border-gray-300">
      {/* Visual Header */}
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={`http://localhost:5000${event.image}`}
          alt={event.title}
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-gray-800 rounded-full shadow-sm">
            {format(new Date(event.date), "MMM dd")}
          </span>
        </div>
      </div>

      <div className="p-6">
        {/* Metadata */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
            {event.location}
          </span>
          <span className="text-[11px] font-medium text-gray-400 italic">
            by {event.organizer.name}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight group-hover:text-blue-600 transition-colors">
          {event.title}
        </h3>

        {/* Minimalist Capacity Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-baseline mb-2">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Availability</span>
            <span className={`text-[11px] font-semibold ${isFull ? 'text-red-400' : 'text-gray-900'}`}>
              {isFull ? "Fully Booked" : `${spotsLeft} spots remaining`}
            </span>
          </div>
          <div className="w-full bg-gray-100 h-[3px] rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-1000 ${isFull ? "bg-red-400" : "bg-black"}`}
              style={{ width: `${(event.attendees.length / event.capacity) * 100}%` }}
            />
          </div>
        </div>

        {/* Contextual Actions */}
        <div className="flex items-center gap-3">
          {isOwner ? (
            <>
              <div className="flex-1 text-center py-2.5 bg-gray-50 border border-gray-200 text-gray-500 text-xs font-bold rounded-lg uppercase tracking-widest">
                Owner View
              </div>
              <button
                onClick={handleDelete}
                className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all rounded-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
              </button>
            </>
          ) : hasJoined ? (
            <div className="w-full text-center py-3 bg-green-50 text-green-600 text-xs font-bold rounded-lg border border-green-100 uppercase tracking-widest">
              ✓ Attending
            </div>
          ) : isFull ? (
            <div className="w-full text-center py-3 bg-gray-50 text-gray-400 text-xs font-bold rounded-lg uppercase tracking-widest border border-gray-100">
              Waitlist Only
            </div>
          ) : (
            <button
              onClick={handleRSVP}
              className="w-full py-3.5 bg-gray-900 text-white text-xs font-bold rounded-xl hover:bg-black transition-all transform active:scale-[0.98] uppercase tracking-[0.15em]"
            >
              Secure Spot
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;   
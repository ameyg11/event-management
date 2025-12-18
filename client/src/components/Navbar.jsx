import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <div className="fixed top-6 inset-x-0 z-50 flex justify-center px-6">
      <nav className="flex items-center justify-between w-full max-w-5xl h-16 px-8 bg-white/70 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)] rounded-full">
        
        {/* Logo - Minimalist approach */}
        <Link to="/" className="group flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center transition-transform duration-500 group-hover:rotate-180">
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
          <span className="text-sm font-black uppercase tracking-[0.3em] text-gray-900 hidden sm:block">
            Journal
          </span>
        </Link>

        {/* Dynamic Navigation */}
        <div className="flex items-center gap-8">
          {user ? (
            <div className="flex items-center gap-6">
              {/* User Identity - "Quiet" UI */}
              <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Member</span>
                <span className="text-xs font-bold text-gray-900">{user.name}</span>
              </div>
              
              {/* Vertical Divider */}
              <div className="h-4 w-[1px] bg-gray-200 hidden md:block" />

              <div className="flex items-center gap-4">
                <Link 
                  to="/create-event" 
                  className="p-2 text-gray-400 hover:text-black transition-colors"
                  title="Host Experience"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
                </Link>

                <button 
                  onClick={logout}
                  className="px-5 py-2 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-zinc-800 transition-all active:scale-95 shadow-lg shadow-black/10"
                >
                  Exit
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-6">
              <Link
                to="/login" 
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-black transition-colors"
              >
                Sign In
              </Link>
              <Link 
                to="/register" 
                className="px-6 py-2.5 bg-black text-white text-[11px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-zinc-800 transition-all shadow-xl shadow-black/5"
              >
                Join
              </Link>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
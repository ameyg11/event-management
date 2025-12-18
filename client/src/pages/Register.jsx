import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const success = await register(name, email, password);
    if (success) {
      navigate('/');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen flex bg-white flex-row-reverse">
      {/* Right Side: Visual Narrative (Swapped for Register) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gray-900">
        <img 
          src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80" 
          alt="Community" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale hover:scale-110 transition-transform duration-[3000ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="relative z-10 m-16 self-end max-w-md">
          <p className="text-white/50 text-[10px] font-bold uppercase tracking-[0.6em] mb-6">New Era</p>
          <h2 className="text-6xl font-black text-white leading-[0.85] tracking-tighter">
            JOIN THE <br /> <span className="text-transparent stroke-text-white">JOURNAL.</span>
          </h2>
          <p className="text-white/60 mt-6 font-light text-sm leading-relaxed">
            Create an account to host events, RSVP to gatherings, and build your local presence.
          </p>
        </div>
      </div>

      {/* Left Side: Minimalist Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16">
        <div className="max-w-sm w-full">
          <header className="mb-12">
            <h1 className="text-3xl font-black tracking-tighter text-gray-900 uppercase">Create Profile</h1>
            <p className="text-gray-400 mt-2 text-sm font-light">Be part of the curated experience.</p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="group relative">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 group-focus-within:text-black transition-colors">
                Full Name
              </label>
              <input
                type="text"
                className="w-full py-3 bg-transparent border-b border-gray-200 focus:border-black focus:outline-none transition-all text-sm tracking-wide"
                placeholder="Ex. Bhupendra Jogi"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="group relative">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 group-focus-within:text-black transition-colors">
                Email Address
              </label>
              <input
                type="email"
                className="w-full py-3 bg-transparent border-b border-gray-200 focus:border-black focus:outline-none transition-all text-sm tracking-wide"
                placeholder="name@example.com"
                value={email}                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="group relative">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 group-focus-within:text-black transition-colors">
                Password
              </label>
              <input
                type="password"
                className="w-full py-3 bg-transparent border-b border-gray-200 focus:border-black focus:outline-none transition-all text-sm tracking-wide"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full group relative flex items-center justify-center py-4 bg-black text-white text-[11px] font-bold uppercase tracking-[0.3em] overflow-hidden transition-all hover:bg-zinc-800 disabled:bg-gray-200"
            >
              <span className={isSubmitting ? "opacity-0" : "opacity-100 transition-opacity"}>
                Onboard
              </span>
              {isSubmitting && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                </div>
              )}
            </button>
          </form>

          <footer className="mt-12 pt-8 border-t border-gray-50 flex justify-between items-center">
            <p className="text-xs text-gray-400">Already a member?</p>
            <Link 
              to="/login" 
              className="text-xs font-bold uppercase tracking-widest text-black hover:underline underline-offset-4"
            >
              Sign In
            </Link>
          </footer>
        </div>
      </div>

      <style jsx>{`
        .stroke-text-white {
          -webkit-text-stroke: 1px #ffffff;
        }
      `}</style>
    </div>
  );
};

export default Register;
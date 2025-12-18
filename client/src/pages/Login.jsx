import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const success = await login(email, password);
    if (success) {
      navigate('/');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Side: Visual Narrative */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gray-100">
        <img 
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80" 
          alt="Atmosphere" 
          className="absolute inset-0 w-full h-full object-cover grayscale brightness-75 hover:scale-105 transition-transform duration-[2000ms]"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 m-12 self-end">
          <p className="text-white text-xs font-bold uppercase tracking-[0.5em] mb-4">The Collective</p>
          <h2 className="text-5xl font-light text-white leading-tight tracking-tighter">
            Access the <br /> <span className="italic font-serif">inner circle.</span>
          </h2>
        </div>
      </div>

      {/* Right Side: Minimalist Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16">
        <div className="max-w-sm w-full">
          <header className="mb-12">
            <h1 className="text-3xl font-black tracking-tighter text-gray-900 uppercase">Welcome back</h1>
            <p className="text-gray-400 mt-2 text-sm font-light">Enter your credentials to continue.</p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="group relative">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 group-focus-within:text-black transition-colors">
                Email Address
              </label>
              <input
                type="email"
                className="w-full py-3 bg-transparent border-b border-gray-200 focus:border-black focus:outline-none transition-all text-sm tracking-wide"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="group relative">
              <div className="flex justify-between items-center mb-0">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 group-focus-within:text-black transition-colors">
                  Password
                </label>
                <Link to="#" className="text-[10px] uppercase tracking-widest text-gray-300 hover:text-black transition-colors">Forgot?</Link>
              </div>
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
                Identify
              </span>
              {isSubmitting && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                </div>
              )}
            </button>
          </form>

          <footer className="mt-12 pt-8 border-t border-gray-50 flex justify-between items-center">
            <p className="text-xs text-gray-400">New here?</p>
            <Link 
              to="/register" 
              className="text-xs font-bold uppercase tracking-widest text-black hover:underline underline-offset-4"
            >
              Create Account
            </Link>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Login;
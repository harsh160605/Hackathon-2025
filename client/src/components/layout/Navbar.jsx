import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiBell, FiLogOut, FiUser, FiHome, FiActivity } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'admin': return '/admin';
      case 'ngo': return '/ngo';
      default: return '/volunteer';
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-indigo-900/10 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group text-decoration-none">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 shadow-[0_0_15px_rgba(99,102,241,0.5)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] transition-shadow">
            <FiActivity className="text-white text-xl animate-pulse" />
          </div>
          <span className="text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 group-hover:to-white transition-colors">
            VolunteerAI
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6 text-sm font-semibold">
          {user ? (
            <>
              <Link to={getDashboardLink()} className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${location.pathname.includes('dashboard') || location.pathname === getDashboardLink() ? 'bg-white/10 text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}>
                <FiHome className="text-lg" /> Dashboard
              </Link>
              
              <Link to="/notifications" className="relative p-2 text-slate-300 hover:text-white transition-colors">
                <FiBell className="text-xl" />
                <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
                <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-rose-500"></span>
              </Link>
              
              <div className="flex items-center gap-3 pl-6 border-l border-white/10">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/80 border border-slate-700 rounded-lg text-slate-200">
                  <FiUser className="text-indigo-400" />
                  <span>{user.name}</span>
                  <span className={`text-[0.65rem] uppercase tracking-wider px-2 py-0.5 rounded-full ${user.role === 'ngo' ? 'bg-cyan-500/20 text-cyan-300' : user.role === 'admin' ? 'bg-rose-500/20 text-rose-300' : 'bg-indigo-500/20 text-indigo-300'}`}>
                    {user.role}
                  </span>
                </div>
                
                <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all" title="Logout">
                  <FiLogOut className="text-xl" />
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="text-slate-300 hover:text-white px-4 py-2 transition-colors">Sign In</Link>
              <Link to="/signup" className="px-6 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-indigo-50 shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] transition-all transform hover:-translate-y-0.5">
                Join Now
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-slate-300 hover:text-white" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-950/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-4 shadow-2xl animate-slide-up">
          {user ? (
            <>
              <div className="flex items-center gap-3 p-4 bg-slate-900 rounded-xl mb-2 border border-slate-800">
                <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <FiUser className="text-xl" />
                </div>
                <div>
                  <div className="font-bold text-white">{user.name}</div>
                  <div className="text-xs text-indigo-400 uppercase tracking-widest">{user.role}</div>
                </div>
              </div>
              <Link to={getDashboardLink()} onClick={() => setMenuOpen(false)} className="flex items-center gap-3 p-3 text-slate-200 hover:bg-slate-800 rounded-lg">
                <FiHome className="text-xl" /> Dashboard
              </Link>
              <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="flex items-center gap-3 p-3 text-rose-400 hover:bg-rose-500/10 rounded-lg mt-2 text-left w-full">
                <FiLogOut className="text-xl" /> Logout
              </button>
            </>
          ) : (
            <div className="flex flex-col gap-3 mt-2">
              <Link to="/login" onClick={() => setMenuOpen(false)} className="w-full py-3 text-center rounded-xl bg-slate-800 text-white font-bold border border-slate-700">
                Sign In
              </Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)} className="w-full py-3 text-center rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold">
                Join Now
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

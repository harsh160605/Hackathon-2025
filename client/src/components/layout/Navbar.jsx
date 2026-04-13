import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import { FiMenu, FiX, FiBell, FiLogOut, FiUser, FiHome } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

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
    <nav style={{
      background: 'rgba(15, 23, 42, 0.95)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(99, 102, 241, 0.15)',
      padding: '0 2rem',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      {/* Logo */}
      <Link to="/" style={{
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <span style={{
          fontSize: '1.5rem',
          fontWeight: 900,
          background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          ⚡ VolunteerAI
        </span>
      </Link>

      {/* Desktop Nav */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem'
      }}>
        {user ? (
          <>
            <Link to={getDashboardLink()} className="btn btn-sm btn-outline">
              <FiHome /> Dashboard
            </Link>
            <Link to="/notifications" style={{
              position: 'relative',
              color: 'var(--text-secondary)',
              fontSize: '1.25rem',
              textDecoration: 'none'
            }}>
              <FiBell />
            </Link>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.375rem 0.75rem',
              background: 'var(--bg-card)',
              borderRadius: '10px',
              border: '1px solid var(--border)'
            }}>
              <FiUser />
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.name}</span>
              <span className={`badge badge-${user.role === 'ngo' ? 'open' : user.role === 'admin' ? 'high' : 'assigned'}`}>
                {user.role}
              </span>
            </div>
            <button onClick={handleLogout} className="btn btn-sm btn-danger">
              <FiLogOut /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-sm btn-outline">Login</Link>
            <Link to="/signup" className="btn btn-sm btn-primary">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

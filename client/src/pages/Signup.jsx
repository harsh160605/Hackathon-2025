import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { signup } from '../services/api';
import { FiUser, FiMail, FiLock, FiMapPin, FiUserPlus } from 'react-icons/fi';

const SKILL_OPTIONS = ['medical', 'teaching', 'logistics', 'cooking', 'counseling', 'driving', 'construction', 'tech', 'translation', 'first-aid'];
const CITIES = ['Pune', 'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Nagpur', 'Hyderabad', 'Kolkata'];

const Signup = () => {
  const [form, setForm] = useState({
    name: '', email: '', password: '',
    role: 'volunteer', skills: [],
    city: 'Pune', availability: 'part-time'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const toggleSkill = (skill) => {
    setForm(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const cityCoords = {
        Pune: { lat: 18.5204, lng: 73.8567 },
        Mumbai: { lat: 19.0760, lng: 72.8777 },
        Delhi: { lat: 28.7041, lng: 77.1025 },
        Bangalore: { lat: 12.9716, lng: 77.5946 },
        Chennai: { lat: 13.0827, lng: 80.2707 },
        Nagpur: { lat: 21.1458, lng: 79.0882 },
        Hyderabad: { lat: 17.3850, lng: 78.4867 },
        Kolkata: { lat: 22.5726, lng: 88.3639 }
      };

      const data = {
        ...form,
        location: { ...cityCoords[form.city], city: form.city }
      };
      delete data.city;

      const res = await signup(data);
      loginUser(res.data.token, res.data.user);
      const role = res.data.user.role;
      navigate(role === 'admin' ? '/admin' : role === 'ngo' ? '/ngo' : '/volunteer');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div className="glass-card animate-slide-up" style={{ width: '100%', maxWidth: '520px' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem', textAlign: 'center' }}>
          Create Account
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
          Join the volunteer revolution
        </p>

        {error && (
          <div style={{
            background: 'rgba(239,68,68,0.1)',
            border: '1px solid rgba(239,68,68,0.3)',
            borderRadius: '10px',
            padding: '0.75rem 1rem',
            color: '#f87171',
            fontSize: '0.85rem',
            marginBottom: '1rem'
          }}>{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label><FiUser style={{ marginRight: '0.375rem' }} />Full Name</label>
              <input className="input-field" placeholder="John Doe" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div>
              <label><FiMail style={{ marginRight: '0.375rem' }} />Email</label>
              <input type="email" className="input-field" placeholder="john@example.com" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label><FiLock style={{ marginRight: '0.375rem' }} />Password</label>
              <input type="password" className="input-field" placeholder="••••••••" value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} />
            </div>
            <div>
              <label>Role</label>
              <select className="input-field" value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}>
                <option value="volunteer">Volunteer</option>
                <option value="ngo">NGO Admin</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label><FiMapPin style={{ marginRight: '0.375rem' }} />City</label>
              <select className="input-field" value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label>Availability</label>
              <select className="input-field" value={form.availability}
                onChange={(e) => setForm({ ...form, availability: e.target.value })}>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="weekends">Weekends</option>
              </select>
            </div>
          </div>

          {form.role === 'volunteer' && (
            <div style={{ marginBottom: '1.5rem' }}>
              <label>Skills (select all that apply)</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                {SKILL_OPTIONS.map(skill => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    style={{
                      padding: '0.375rem 0.75rem',
                      borderRadius: '999px',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      border: form.skills.includes(skill) ? '1.5px solid var(--primary)' : '1.5px solid var(--border)',
                      background: form.skills.includes(skill) ? 'rgba(99,102,241,0.15)' : 'transparent',
                      color: form.skills.includes(skill) ? 'var(--primary-light)' : 'var(--text-muted)',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
            <FiUserPlus /> {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary-light)', textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;

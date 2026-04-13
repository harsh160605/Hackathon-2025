import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiZap, FiMap, FiUsers, FiBarChart2, FiMessageCircle, FiShield } from 'react-icons/fi';

const features = [
  { icon: <FiZap />, title: 'Intelligent Matching', desc: 'AI-powered volunteer-task matching using skill analysis, proximity, and availability' },
  { icon: <FiMap />, title: 'Map Visualization', desc: 'Interactive maps showing real-time task locations and volunteer distribution' },
  { icon: <FiUsers />, title: 'Multi-NGO Support', desc: 'Manage multiple NGOs, their members, and cross-organization collaboration' },
  { icon: <FiBarChart2 />, title: 'Analytics Dashboard', desc: 'Data-driven insights with urgency tracking, skill demand, and performance metrics' },
  { icon: <FiMessageCircle />, title: 'Smart Chatbot', desc: 'AI assistant to guide volunteers, recommend tasks, and answer queries' },
  { icon: <FiShield />, title: 'Priority Detection', desc: 'Automatic urgency scoring based on deadlines, task age, and community needs' }
];

const Home = () => {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated background gradient */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          left: '-25%',
          width: '150%',
          height: '200%',
          background: 'radial-gradient(circle at 30% 40%, rgba(99, 102, 241, 0.15) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)',
          zIndex: 0
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px' }}>
          <div className="animate-slide-up">
            <span className="badge badge-open" style={{ fontSize: '0.8rem', padding: '0.375rem 1rem', marginBottom: '1.5rem', display: 'inline-block' }}>
              🚀 Next-Gen Volunteer Platform
            </span>
          </div>

          <h1 className="animate-slide-up" style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: '1.5rem',
            background: 'linear-gradient(135deg, #f1f5f9, #6366f1, #06b6d4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Smart Resource Allocation for Volunteer Coordination
          </h1>

          <p className="animate-slide-up" style={{
            fontSize: '1.15rem',
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            margin: '0 auto 2rem',
            lineHeight: 1.6
          }}>
            Intelligently connect volunteers with community needs using skill-based matching, 
            urgency prioritization, and real-time data analysis.
          </p>

          <div className="animate-slide-up" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {user ? (
              <Link to={user.role === 'admin' ? '/admin' : user.role === 'ngo' ? '/ngo' : '/volunteer'} className="btn btn-lg btn-primary">
                Go to Dashboard →
              </Link>
            ) : (
              <>
                <Link to="/signup" className="btn btn-lg btn-primary">Get Started →</Link>
                <Link to="/login" className="btn btn-lg btn-outline">Login</Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          Key Features
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem' }}>
          Everything you need to coordinate volunteers efficiently
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem'
        }}>
          {features.map((f, i) => (
            <div key={i} className="glass-card animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(6,182,212,0.2))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.25rem',
                color: 'var(--primary-light)',
                marginBottom: '1rem'
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{f.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section style={{
        padding: '3rem 2rem',
        background: 'linear-gradient(135deg, rgba(99,102,241,0.05), rgba(6,182,212,0.05))',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)'
      }}>
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '2rem',
          textAlign: 'center'
        }}>
          {[
            { val: '500+', label: 'Volunteers' },
            { val: '50+', label: 'NGOs' },
            { val: '1000+', label: 'Tasks Completed' },
            { val: '95%', label: 'Match Accuracy' }
          ].map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--primary-light)' }}>{s.val}</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        <p>Built with ❤️ for Hackathon 2k26 | Smart Resource Allocation System</p>
      </footer>
    </div>
  );
};

export default Home;

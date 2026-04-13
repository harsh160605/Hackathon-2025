import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getTasks, getNotifications } from '../services/api';
import { FiClipboard, FiCheckCircle, FiClock, FiStar, FiMapPin, FiAlertTriangle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const VolunteerDashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [tasksRes, notiRes] = await Promise.all([
        getTasks(),
        getNotifications()
      ]);
      setTasks(tasksRes.data);
      setNotifications(notiRes.data.notifications || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const myTasks = tasks.filter(t => t.assignedVolunteer?._id === user?._id || t.assignedVolunteer === user?._id);
  const recommendedTasks = tasks.filter(t =>
    t.status === 'open' &&
    t.requiredSkills?.some(s => user?.skills?.includes(s))
  );
  const openTasks = tasks.filter(t => t.status === 'open');

  const displayTasks = filter === 'my' ? myTasks : filter === 'recommended' ? recommendedTasks : openTasks;

  const urgencyColor = (u) => ({ low: '#34d399', medium: '#fbbf24', high: '#fb923c', critical: '#f87171' }[u] || '#94a3b8');

  if (loading) return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading...</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div className="animate-fade-in">
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>
          Welcome back, {user?.name} 👋
        </h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Here's your volunteer overview</p>
      </div>

      {/* Stats Row */}
      <div className="dashboard-grid" style={{ marginBottom: '2rem' }}>
        <div className="stat-card animate-fade-in">
          <div className="icon" style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}><FiClipboard /></div>
          <div>
            <div className="value">{myTasks.length}</div>
            <div className="label">Assigned Tasks</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in">
          <div className="icon" style={{ background: 'rgba(16,185,129,0.15)', color: '#34d399' }}><FiCheckCircle /></div>
          <div>
            <div className="value">{user?.completedTasks || 0}</div>
            <div className="label">Completed</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in">
          <div className="icon" style={{ background: 'rgba(245,158,11,0.15)', color: '#fbbf24' }}><FiStar /></div>
          <div>
            <div className="value">{user?.rating?.toFixed(1) || '0.0'}</div>
            <div className="label">Rating</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in">
          <div className="icon" style={{ background: 'rgba(6,182,212,0.15)', color: '#22d3ee' }}><FiAlertTriangle /></div>
          <div>
            <div className="value">{recommendedTasks.length}</div>
            <div className="label">Recommended</div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      {notifications.filter(n => !n.read).length > 0 && (
        <div className="glass-card animate-fade-in" style={{ marginBottom: '2rem', borderColor: 'rgba(245,158,11,0.3)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem' }}>🔔 Recent Notifications</h3>
          {notifications.filter(n => !n.read).slice(0, 3).map(n => (
            <div key={n._id} style={{
              padding: '0.5rem 0',
              borderBottom: '1px solid var(--border)',
              fontSize: '0.875rem',
              color: 'var(--text-secondary)'
            }}>
              {n.message}
            </div>
          ))}
        </div>
      )}

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {[
          { key: 'all', label: `All Open (${openTasks.length})` },
          { key: 'recommended', label: `Recommended (${recommendedTasks.length})` },
          { key: 'my', label: `My Tasks (${myTasks.length})` }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`btn btn-sm ${filter === tab.key ? 'btn-primary' : 'btn-outline'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Skills Display */}
      <div style={{ marginBottom: '1.5rem' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginRight: '0.5rem' }}>Your skills:</span>
        {user?.skills?.map(s => (
          <span key={s} className="badge badge-assigned" style={{ marginRight: '0.375rem' }}>{s}</span>
        ))}
      </div>

      {/* Tasks Grid */}
      <div className="tasks-grid">
        {displayTasks.map(task => (
          <div key={task._id} className="glass-card animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, flex: 1 }}>{task.title}</h3>
              <span className={`badge badge-${task.urgency}`}>{task.urgency}</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', lineHeight: 1.5 }}>
              {task.description?.slice(0, 120)}...
            </p>
            <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
              {task.requiredSkills?.map(s => (
                <span key={s} style={{
                  padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 600,
                  background: user?.skills?.includes(s) ? 'rgba(16,185,129,0.15)' : 'rgba(100,116,139,0.15)',
                  color: user?.skills?.includes(s) ? '#34d399' : '#94a3b8'
                }}>
                  {user?.skills?.includes(s) ? '✓ ' : ''}{s}
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <span><FiMapPin style={{ marginRight: '0.25rem' }} />{task.location?.city || 'N/A'}</span>
              <span><FiClock style={{ marginRight: '0.25rem' }} />{task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No deadline'}</span>
            </div>
            {task.ngoId?.name && (
              <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                By: <span style={{ color: 'var(--primary-light)' }}>{task.ngoId.name}</span>
              </div>
            )}
          </div>
        ))}
        {displayTasks.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            No tasks found in this category
          </div>
        )}
      </div>
    </div>
  );
};

export default VolunteerDashboard;

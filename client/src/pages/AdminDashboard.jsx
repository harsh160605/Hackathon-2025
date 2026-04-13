import { useState, useEffect } from 'react';
import { getDashboardStats } from '../services/api';
import { FiUsers, FiTarget, FiCheckCircle, FiAlertTriangle, FiTrendingUp, FiAward } from 'react-icons/fi';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then(res => setStats(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading...</div>;
  if (!stats) return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No data available</div>;

  const { overview, urgencyDistribution, statusDistribution, skillsDemand, recentTasks } = stats;

  const pieData = (urgencyDistribution || []).map(d => ({ name: d._id, value: d.count }));
  const statusData = (statusDistribution || []).map(d => ({ name: d._id, value: d.count }));
  const skillsData = (skillsDemand || []).map(d => ({ name: d._id, count: d.count }));

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div className="animate-fade-in">
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>Admin Dashboard</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>System-wide analytics and overview</p>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {[
          { icon: <FiUsers />, value: overview.totalVolunteers, label: 'Volunteers', color: '#818cf8', bg: 'rgba(99,102,241,0.15)' },
          { icon: <FiAward />, value: overview.totalNGOs, label: 'NGOs', color: '#22d3ee', bg: 'rgba(6,182,212,0.15)' },
          { icon: <FiTarget />, value: overview.totalTasks, label: 'Total Tasks', color: '#fbbf24', bg: 'rgba(245,158,11,0.15)' },
          { icon: <FiTrendingUp />, value: overview.openTasks, label: 'Open Tasks', color: '#fb923c', bg: 'rgba(249,115,22,0.15)' },
          { icon: <FiCheckCircle />, value: overview.completedTasks, label: 'Completed', color: '#34d399', bg: 'rgba(16,185,129,0.15)' },
          { icon: <FiAlertTriangle />, value: overview.criticalTasks, label: 'Critical', color: '#f87171', bg: 'rgba(239,68,68,0.15)' }
        ].map((s, i) => (
          <div key={i} className="stat-card animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="icon" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
            <div>
              <div className="value" style={{ fontSize: '1.5rem' }}>{s.value}</div>
              <div className="label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {/* Urgency Distribution */}
        <div className="glass-card animate-fade-in">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>📊 Task Urgency Distribution</h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#f1f5f9' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : <p style={{ color: 'var(--text-muted)' }}>No data</p>}
        </div>

        {/* Skills Demand */}
        <div className="glass-card animate-fade-in">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>🔥 Top Skills in Demand</h3>
          {skillsData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={skillsData} layout="vertical" margin={{ left: 60 }}>
                <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis type="category" dataKey="name" tick={{ fill: '#f1f5f9', fontSize: 12 }} width={80} />
                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#f1f5f9' }} />
                <Bar dataKey="count" fill="#6366f1" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <p style={{ color: 'var(--text-muted)' }}>No data</p>}
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="glass-card animate-fade-in">
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>📋 Recent Tasks</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <th style={{ textAlign: 'left', padding: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Task</th>
                <th style={{ textAlign: 'left', padding: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>NGO</th>
                <th style={{ textAlign: 'left', padding: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Urgency</th>
                <th style={{ textAlign: 'left', padding: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {(recentTasks || []).map(t => (
                <tr key={t._id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '0.75rem', fontWeight: 600 }}>{t.title}</td>
                  <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>{t.ngoId?.name || 'N/A'}</td>
                  <td style={{ padding: '0.75rem' }}><span className={`badge badge-${t.urgency}`}>{t.urgency}</span></td>
                  <td style={{ padding: '0.75rem' }}><span className={`badge badge-${t.status}`}>{t.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

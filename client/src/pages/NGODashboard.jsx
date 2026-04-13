import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getTasks, createTask, createNGO, getNGOs, matchTask, assignTask, getNGODashboard } from '../services/api';
import { FiPlus, FiUsers, FiTarget, FiTrendingUp, FiCheck, FiZap } from 'react-icons/fi';

const SKILL_OPTIONS = ['medical', 'teaching', 'logistics', 'cooking', 'counseling', 'driving', 'construction', 'tech', 'translation', 'first-aid'];

const NGODashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [ngo, setNgo] = useState(null);
  const [stats, setStats] = useState(null);
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [showCreateNGO, setShowCreateNGO] = useState(false);
  const [matches, setMatches] = useState(null);
  const [matchingTaskId, setMatchingTaskId] = useState(null);
  const [loading, setLoading] = useState(true);

  const [taskForm, setTaskForm] = useState({
    title: '', description: '', requiredSkills: [],
    urgency: 'medium', city: 'Pune', deadline: ''
  });
  const [ngoForm, setNgoForm] = useState({
    name: '', description: '', category: 'community', city: 'Pune'
  });

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const ngosRes = await getNGOs();
      const userNgo = ngosRes.data.find(n => n.adminUser?._id === user?._id || n.adminUser === user?._id);
      if (userNgo) {
        setNgo(userNgo);
        const [tasksRes, dashRes] = await Promise.all([
          getTasks(),
          getNGODashboard(userNgo._id)
        ]);
        setTasks(tasksRes.data.filter(t => t.ngoId?._id === userNgo._id || t.ngoId === userNgo._id));
        setStats(dashRes.data);
      } else {
        setShowCreateNGO(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const cityCoords = {
    Pune: { lat: 18.5204, lng: 73.8567 }, Mumbai: { lat: 19.0760, lng: 72.8777 },
    Delhi: { lat: 28.7041, lng: 77.1025 }, Bangalore: { lat: 12.9716, lng: 77.5946 },
    Chennai: { lat: 13.0827, lng: 80.2707 }, Nagpur: { lat: 21.1458, lng: 79.0882 }
  };

  const handleCreateNGO = async (e) => {
    e.preventDefault();
    try {
      await createNGO({
        ...ngoForm,
        location: { ...cityCoords[ngoForm.city], city: ngoForm.city }
      });
      setShowCreateNGO(false);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed');
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await createTask({
        ...taskForm,
        location: { ...cityCoords[taskForm.city], city: taskForm.city },
        deadline: taskForm.deadline || undefined
      });
      setShowCreateTask(false);
      setTaskForm({ title: '', description: '', requiredSkills: [], urgency: 'medium', city: 'Pune', deadline: '' });
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed');
    }
  };

  const handleMatch = async (taskId) => {
    try {
      setMatchingTaskId(taskId);
      const res = await matchTask(taskId);
      setMatches(res.data);
    } catch (err) {
      alert('Matching failed');
    }
  };

  const handleAssign = async (taskId, volunteerId) => {
    try {
      await assignTask(taskId, volunteerId);
      setMatches(null);
      setMatchingTaskId(null);
      loadData();
    } catch (err) {
      alert('Assignment failed');
    }
  };

  if (loading) return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading...</div>;

  // NGO Creation Form
  if (showCreateNGO) {
    return (
      <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
        <div className="glass-card animate-slide-up">
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>🏢 Create Your NGO</h2>
          <form onSubmit={handleCreateNGO}>
            <div style={{ marginBottom: '1rem' }}>
              <label>NGO Name</label>
              <input className="input-field" value={ngoForm.name}
                onChange={(e) => setNgoForm({ ...ngoForm, name: e.target.value })} required />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label>Description</label>
              <textarea className="input-field" rows={3} value={ngoForm.description}
                onChange={(e) => setNgoForm({ ...ngoForm, description: e.target.value })} required />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <label>Category</label>
                <select className="input-field" value={ngoForm.category}
                  onChange={(e) => setNgoForm({ ...ngoForm, category: e.target.value })}>
                  {['education', 'healthcare', 'disaster-relief', 'environment', 'community', 'other'].map(c =>
                    <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label>City</label>
                <select className="input-field" value={ngoForm.city}
                  onChange={(e) => setNgoForm({ ...ngoForm, city: e.target.value })}>
                  {Object.keys(cityCoords).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
              Create NGO
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div className="animate-fade-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>
            {ngo?.name} Dashboard
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage tasks and volunteers</p>
        </div>
        <button onClick={() => setShowCreateTask(!showCreateTask)} className="btn btn-primary">
          <FiPlus /> Create Task
        </button>
      </div>

      {/* Stats */}
      <div className="dashboard-grid" style={{ marginBottom: '2rem' }}>
        <div className="stat-card animate-fade-in">
          <div className="icon" style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}><FiTarget /></div>
          <div>
            <div className="value">{stats?.totalTasks || 0}</div>
            <div className="label">Total Tasks</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in">
          <div className="icon" style={{ background: 'rgba(6,182,212,0.15)', color: '#22d3ee' }}><FiTrendingUp /></div>
          <div>
            <div className="value">{stats?.openTasks || 0}</div>
            <div className="label">Open Tasks</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in">
          <div className="icon" style={{ background: 'rgba(16,185,129,0.15)', color: '#34d399' }}><FiCheck /></div>
          <div>
            <div className="value">{stats?.completedTasks || 0}</div>
            <div className="label">Completed</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in">
          <div className="icon" style={{ background: 'rgba(245,158,11,0.15)', color: '#fbbf24' }}><FiUsers /></div>
          <div>
            <div className="value">{stats?.memberCount || 0}</div>
            <div className="label">Members</div>
          </div>
        </div>
      </div>

      {/* Create Task Form */}
      {showCreateTask && (
        <div className="glass-card animate-slide-up" style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>📋 New Task</h3>
          <form onSubmit={handleCreateTask}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label>Title</label>
                <input className="input-field" value={taskForm.title}
                  onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })} required />
              </div>
              <div>
                <label>Urgency</label>
                <select className="input-field" value={taskForm.urgency}
                  onChange={(e) => setTaskForm({ ...taskForm, urgency: e.target.value })}>
                  {['low', 'medium', 'high', 'critical'].map(u =>
                    <option key={u} value={u}>{u.charAt(0).toUpperCase() + u.slice(1)}</option>)}
                </select>
              </div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label>Description</label>
              <textarea className="input-field" rows={2} value={taskForm.description}
                onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })} required />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label>City</label>
                <select className="input-field" value={taskForm.city}
                  onChange={(e) => setTaskForm({ ...taskForm, city: e.target.value })}>
                  {Object.keys(cityCoords).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label>Deadline</label>
                <input type="date" className="input-field" value={taskForm.deadline}
                  onChange={(e) => setTaskForm({ ...taskForm, deadline: e.target.value })} />
              </div>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label>Required Skills</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                {SKILL_OPTIONS.map(skill => (
                  <button key={skill} type="button"
                    onClick={() => setTaskForm(prev => ({
                      ...prev,
                      requiredSkills: prev.requiredSkills.includes(skill)
                        ? prev.requiredSkills.filter(s => s !== skill)
                        : [...prev.requiredSkills, skill]
                    }))}
                    style={{
                      padding: '0.375rem 0.75rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
                      border: taskForm.requiredSkills.includes(skill) ? '1.5px solid var(--primary)' : '1.5px solid var(--border)',
                      background: taskForm.requiredSkills.includes(skill) ? 'rgba(99,102,241,0.15)' : 'transparent',
                      color: taskForm.requiredSkills.includes(skill) ? 'var(--primary-light)' : 'var(--text-muted)'
                    }}>{skill}</button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button type="submit" className="btn btn-primary">Create Task</button>
              <button type="button" className="btn btn-outline" onClick={() => setShowCreateTask(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Matching Results */}
      {matches && (
        <div className="glass-card animate-slide-up" style={{ marginBottom: '2rem', borderColor: 'rgba(16,185,129,0.3)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>
            <FiZap style={{ color: '#34d399', marginRight: '0.5rem' }} />
            Top Matches for "{matches.task}" ({matches.matchCount} found)
          </h3>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {matches.matches.map((m, i) => (
              <div key={m.volunteerId} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '0.75rem 1rem', background: 'var(--bg-dark)', borderRadius: '10px',
                border: i === 0 ? '1px solid rgba(16,185,129,0.3)' : '1px solid var(--border)'
              }}>
                <div>
                  <span style={{ fontWeight: 700, marginRight: '0.5rem' }}>#{i + 1}</span>
                  <span style={{ fontWeight: 600 }}>{m.name}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginLeft: '0.5rem' }}>
                    {m.location?.city} • {m.availability}
                  </span>
                  <div style={{ marginTop: '0.25rem', display: 'flex', gap: '0.25rem' }}>
                    {m.skills?.map(s => <span key={s} className="badge badge-assigned" style={{ fontSize: '0.65rem' }}>{s}</span>)}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#34d399' }}>{(m.score * 100).toFixed(0)}%</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      S:{m.breakdown.skill} L:{m.breakdown.location} A:{m.breakdown.availability}
                    </div>
                  </div>
                  <button onClick={() => handleAssign(matchingTaskId, m.volunteerId)} className="btn btn-sm btn-success">
                    Assign
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => { setMatches(null); setMatchingTaskId(null); }} className="btn btn-sm btn-outline" style={{ marginTop: '1rem' }}>
            Close
          </button>
        </div>
      )}

      {/* Tasks List */}
      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Your Tasks</h3>
      <div className="tasks-grid">
        {tasks.map(task => (
          <div key={task._id} className="glass-card animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <h4 style={{ fontWeight: 700, fontSize: '0.95rem' }}>{task.title}</h4>
              <span className={`badge badge-${task.urgency}`}>{task.urgency}</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              {task.description?.slice(0, 100)}...
            </p>
            <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
              {task.requiredSkills?.map(s => <span key={s} className="badge badge-assigned" style={{ fontSize: '0.65rem' }}>{s}</span>)}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className={`badge badge-${task.status}`}>{task.status}</span>
              {task.status === 'open' && (
                <button onClick={() => handleMatch(task._id)} className="btn btn-sm btn-accent">
                  <FiZap /> Find Match
                </button>
              )}
              {task.assignedVolunteer && (
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  → {task.assignedVolunteer.name || 'Assigned'}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NGODashboard;

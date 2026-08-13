import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Sidebar } from '../components/Sidebar';
import { BookOpen, Clock, CheckCircle, MessageSquare, ArrowRight, UserCheck, Search } from 'lucide-react';

export const StudentDashboard = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [mentors, setMentors] = useState([]);
  const [connectedMentors, setConnectedMentors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const [reqRes, mentorRes, connectedRes] = await Promise.all([
        API.get(`/requests/student/${user.id}`),
        API.get('/mentors'),
        API.get(`/requests/connected/${user.id}`)
      ]);
      setRequests(reqRes.data);
      setMentors(mentorRes.data);
      setConnectedMentors(connectedRes.data);
    } catch (err) {
      console.error('Error loading dashboard data', err);
    } finally {
      setLoading(false);
    }
  };

  const pendingCount = requests.filter(r => r.status === 'PENDING').length;
  const acceptedCount = requests.filter(r => r.status === 'ACCEPTED').length;

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a' }}>
            Welcome back, {user?.name}! 👋
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
            Student Dashboard — Connect with industry mentors and track your mentorship applications.
          </p>
        </div>

        {/* Dashboard Stats */}
        <div className="grid-stats">
          <div className="stat-card">
            <div>
              <div className="stat-value">{requests.length}</div>
              <div className="stat-label">Total Requests</div>
            </div>
            <div className="stat-icon-wrapper blue">
              <Clock size={24} />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <div className="stat-value">{acceptedCount}</div>
              <div className="stat-label">Connected Mentors</div>
            </div>
            <div className="stat-icon-wrapper emerald">
              <CheckCircle size={24} />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <div className="stat-value">{pendingCount}</div>
              <div className="stat-label">Pending Requests</div>
            </div>
            <div className="stat-icon-wrapper amber">
              <Clock size={24} />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <div className="stat-value">{mentors.length}</div>
              <div className="stat-label">Available Mentors</div>
            </div>
            <div className="stat-icon-wrapper indigo">
              <BookOpen size={24} />
            </div>
          </div>
        </div>

        {/* Main Grid Section */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
          
          {/* Connected Mentors List */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">
                <UserCheck size={20} color="var(--primary)" />
                <span>My Connected Mentors</span>
              </h3>
              <Link to="/messages" className="btn btn-outline btn-sm">
                <MessageSquare size={14} />
                <span>Open Chat</span>
              </Link>
            </div>

            {connectedMentors.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem', color: '#64748b' }}>
                <p>No connected mentors yet.</p>
                <Link to="/mentors" className="btn btn-primary btn-sm" style={{ marginTop: '0.75rem' }}>
                  Browse Mentors
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {connectedMentors.map(m => (
                  <div key={m.id} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.85rem 1rem',
                    background: '#f8fafc',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div className="user-avatar">{m.name.charAt(0)}</div>
                      <div>
                        <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>{m.name}</div>
                        <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{m.email}</div>
                      </div>
                    </div>
                    <Link to="/messages" className="btn btn-primary btn-sm">
                      <MessageSquare size={14} />
                      <span>Chat</span>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recommended Mentors Quick Preview */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">
                <BookOpen size={20} color="var(--primary)" />
                <span>Top Recommended Mentors</span>
              </h3>
              <Link to="/mentors" className="btn btn-outline btn-sm">
                <span>View All</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {mentors.slice(0, 3).map(m => (
                <div key={m.id} style={{
                  padding: '1rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>{m.user?.name}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: '600' }}>
                      {m.jobTitle} @ {m.company}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.2rem' }}>
                      Experience: {m.yearsOfExperience} yrs
                    </div>
                  </div>
                  <Link to={`/mentors/${m.user?.id}`} className="btn btn-outline btn-sm">
                    View
                  </Link>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

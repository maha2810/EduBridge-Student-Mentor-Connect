import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Sidebar } from '../components/Sidebar';
import { Users, Clock, CheckCircle, XCircle, MessageSquare, UserCheck } from 'lucide-react';

export const MentorDashboard = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [connectedStudents, setConnectedStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionMsg, setActionMsg] = useState('');

  useEffect(() => {
    fetchMentorData();
  }, [user]);

  const fetchMentorData = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const [reqRes, connectedRes] = await Promise.all([
        API.get(`/requests/mentor/${user.id}`),
        API.get(`/requests/connected/${user.id}`)
      ]);
      setRequests(reqRes.data);
      setConnectedStudents(connectedRes.data);
    } catch (err) {
      console.error('Error fetching mentor dashboard data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (requestId, newStatus) => {
    try {
      await API.put(`/requests/${requestId}/status`, { status: newStatus });
      setActionMsg(`Request marked as ${newStatus}`);
      fetchMentorData();
      setTimeout(() => setActionMsg(''), 3000);
    } catch (err) {
      alert('Failed to update request status');
    }
  };

  const pendingRequests = requests.filter(r => r.status === 'PENDING');

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a' }}>
            Mentor Dashboard 👋
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
            Welcome, {user?.name}. Review student mentorship requests and interact with connected mentees.
          </p>
        </div>

        {actionMsg && (
          <div style={{
            background: 'var(--success-bg)',
            color: 'var(--success)',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-sm)',
            fontWeight: '600',
            marginBottom: '1.5rem'
          }}>
            {actionMsg}
          </div>
        )}

        {/* Dashboard Stats */}
        <div className="grid-stats">
          <div className="stat-card">
            <div>
              <div className="stat-value">{pendingRequests.length}</div>
              <div className="stat-label">Pending Requests</div>
            </div>
            <div className="stat-icon-wrapper amber">
              <Clock size={24} />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <div className="stat-value">{connectedStudents.length}</div>
              <div className="stat-label">Connected Students</div>
            </div>
            <div className="stat-icon-wrapper emerald">
              <UserCheck size={24} />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <div className="stat-value">{requests.length}</div>
              <div className="stat-label">Total Applications</div>
            </div>
            <div className="stat-icon-wrapper blue">
              <Users size={24} />
            </div>
          </div>
        </div>

        {/* Pending Requests Review */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-header">
            <h3 className="card-title">
              <Clock size={20} color="var(--warning)" />
              <span>Incoming Mentorship Requests ({pendingRequests.length})</span>
            </h3>
            <Link to="/requests" className="btn btn-outline btn-sm">View All Requests</Link>
          </div>

          {pendingRequests.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
              <p>No pending mentorship requests at the moment.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {pendingRequests.map(req => (
                <div key={req.id} style={{
                  padding: '1.25rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: 'var(--radius-sm)',
                  background: '#f8fafc',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '1rem' }}>{req.student?.name}</div>
                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{req.student?.email}</div>
                    {req.note && (
                      <p style={{
                        marginTop: '0.5rem',
                        fontSize: '0.9rem',
                        color: '#334155',
                        background: '#ffffff',
                        padding: '0.6rem 0.85rem',
                        borderRadius: '6px',
                        borderLeft: '3px solid var(--primary)'
                      }}>
                        "{req.note}"
                      </p>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => handleUpdateStatus(req.id, 'ACCEPTED')}
                      className="btn btn-success btn-sm"
                    >
                      <CheckCircle size={16} />
                      <span>Accept</span>
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(req.id, 'REJECTED')}
                      className="btn btn-danger btn-sm"
                    >
                      <XCircle size={16} />
                      <span>Reject</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Connected Mentees */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <UserCheck size={20} color="var(--primary)" />
              <span>Active Mentees ({connectedStudents.length})</span>
            </h3>
            <Link to="/messages" className="btn btn-primary btn-sm">
              <MessageSquare size={16} />
              <span>Open Student Chat</span>
            </Link>
          </div>

          {connectedStudents.length === 0 ? (
            <p style={{ color: '#64748b', textAlign: 'center', padding: '1.5rem' }}>
              No active connected students yet. Accept pending requests to start mentorship!
            </p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
              {connectedStudents.map(student => (
                <div key={student.id} style={{
                  padding: '1rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: '#ffffff'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="user-avatar">{student.name.charAt(0)}</div>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>{student.name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{student.email}</div>
                    </div>
                  </div>
                  <Link to="/messages" className="btn btn-outline btn-sm">
                    <MessageSquare size={14} />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

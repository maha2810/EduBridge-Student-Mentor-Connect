import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Sidebar } from '../components/Sidebar';
import { Clock, CheckCircle, XCircle, ShieldCheck, User, MessageSquare, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RequestsPage = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [activeTab, setActiveTab] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetchRequests();
  }, [user]);

  const fetchRequests = async () => {
    if (!user) return;
    try {
      setLoading(true);
      let endpoint = '';
      if (user.role === 'STUDENT') endpoint = `/requests/student/${user.id}`;
      else if (user.role === 'MENTOR') endpoint = `/requests/mentor/${user.id}`;
      else if (user.role === 'ADMIN') endpoint = '/requests/all';

      const res = await API.get(endpoint);
      setRequests(res.data);
    } catch (err) {
      console.error('Error fetching requests', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (requestId, status) => {
    try {
      await API.put(`/requests/${requestId}/status`, { status });
      setMsg(`Request marked as ${status}`);
      fetchRequests();
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      alert('Failed to update request status.');
    }
  };

  const filteredRequests = requests.filter(r => {
    if (activeTab === 'ALL') return true;
    return r.status === activeTab;
  });

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a' }}>
            Mentorship Applications & Requests 📋
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
            {user?.role === 'STUDENT'
              ? 'Track the real-time status of your outgoing mentorship requests.'
              : user?.role === 'MENTOR'
              ? 'Manage incoming mentorship applications from aspiring students.'
              : 'All platform mentorship requests log.'}
          </p>
        </div>

        {msg && (
          <div style={{
            background: 'var(--success-bg)',
            color: 'var(--success)',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-sm)',
            fontWeight: '600',
            marginBottom: '1.5rem'
          }}>
            {msg}
          </div>
        )}

        {/* Status Filter Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {['ALL', 'PENDING', 'ACCEPTED', 'REJECTED'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`btn btn-sm ${activeTab === tab ? 'btn-primary' : 'btn-outline'}`}
            >
              {tab === 'ALL' ? 'All Requests' : tab}
            </button>
          ))}
        </div>

        {/* Requests List */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
            Loading mentorship requests...
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <Clock size={40} color="#94a3b8" style={{ marginBottom: '1rem' }} />
            <h3>No requests found under "{activeTab}".</h3>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {filteredRequests.map(req => (
              <div key={req.id} className="card" style={{ marginBottom: 0, padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                      <span className={`badge-status ${req.status.toLowerCase()}`}>
                        {req.status}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                        Requested on: {new Date(req.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0f172a' }}>
                      {user?.role === 'STUDENT' ? (
                        <span>Mentor: <strong style={{ color: 'var(--primary)' }}>{req.mentor?.name}</strong></span>
                      ) : (
                        <span>Student: <strong style={{ color: '#0f172a' }}>{req.student?.name}</strong></span>
                      )}
                    </div>

                    {req.note && (
                      <p style={{
                        marginTop: '0.75rem',
                        fontSize: '0.92rem',
                        color: '#334155',
                        background: '#f8fafc',
                        padding: '0.75rem 1rem',
                        borderRadius: 'var(--radius-sm)',
                        borderLeft: '4px solid var(--primary)'
                      }}>
                        "{req.note}"
                      </p>
                    )}
                  </div>

                  {/* Quick Action Buttons */}
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {user?.role === 'MENTOR' && req.status === 'PENDING' && (
                      <>
                        <button
                          onClick={() => handleUpdateStatus(req.id, 'ACCEPTED')}
                          className="btn btn-success btn-sm"
                        >
                          <CheckCircle size={16} />
                          <span>Accept Request</span>
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(req.id, 'REJECTED')}
                          className="btn btn-danger btn-sm"
                        >
                          <XCircle size={16} />
                          <span>Reject</span>
                        </button>
                      </>
                    )}

                    {req.status === 'ACCEPTED' && (
                      <Link to="/messages" className="btn btn-primary btn-sm">
                        <MessageSquare size={16} />
                        <span>Send Message</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
};

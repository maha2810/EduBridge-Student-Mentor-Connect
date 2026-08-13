import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Sidebar } from '../components/Sidebar';
import {
  BookOpen, FileText, Film, Lock, Unlock,
  Clock, CheckCircle, XCircle, ExternalLink, RefreshCw, AlertCircle
} from 'lucide-react';

const isVideo = (fileType, fileName) => {
  if (fileType && fileType.startsWith('video/')) return true;
  if (fileName) {
    const ext = fileName.split('.').pop().toLowerCase();
    return ['mp4', 'webm', 'avi', 'mov', 'mkv'].includes(ext);
  }
  return false;
};

const StatusBadge = ({ status }) => {
  const map = {
    LOCKED:   { icon: <Lock size={13} />,         label: 'Locked',      cls: 'badge-status rejected' },
    PENDING:  { icon: <Clock size={13} />,         label: 'Access Pending', cls: 'badge-status pending' },
    APPROVED: { icon: <Unlock size={13} />,        label: 'Unlocked',    cls: 'badge-status accepted' },
    REJECTED: { icon: <XCircle size={13} />,       label: 'Rejected',    cls: 'badge-status rejected' },
  };
  const b = map[status] || map.LOCKED;
  return (
    <span className={b.cls} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
      {b.icon} {b.label}
    </span>
  );
};

export const LearningMaterialsPage = () => {
  const { user } = useAuth();
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionFeedback, setActionFeedback] = useState({ id: null, type: '', message: '' });

  useEffect(() => {
    if (user) fetchMaterials();
  }, [user]);

  const fetchMaterials = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/materials/student/${user.id}`);
      setMaterials(res.data);
    } catch (err) {
      console.error('Error fetching materials', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRequestAccess = async (materialId) => {
    setActionFeedback({ id: materialId, type: '', message: '' });
    try {
      await API.post('/materials/access/request', {
        studentId: user.id,
        materialId: materialId
      });
      setActionFeedback({ id: materialId, type: 'success', message: 'Access requested! Wait for mentor approval.' });
      fetchMaterials();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to request access.';
      setActionFeedback({ id: materialId, type: 'error', message: msg });
    }
  };

  const handleOpen = (materialId) => {
    window.open(`http://localhost:8080/api/materials/${materialId}/download?userId=${user.id}`, '_blank');
  };

  // Group by mentor for a cleaner view
  const groupedByMentor = materials.reduce((acc, m) => {
    const mentorName = m.mentor?.name || 'Unknown Mentor';
    if (!acc[mentorName]) acc[mentorName] = [];
    acc[mentorName].push(m);
    return acc;
  }, {});

  const approvedCount = materials.filter(m => m.accessStatus === 'APPROVED').length;
  const pendingCount = materials.filter(m => m.accessStatus === 'PENDING').length;

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a' }}>
              📖 Learning Materials
            </h1>
            <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
              Browse notes and videos from your mentors. Request access to locked materials.
            </p>
          </div>
          <button onClick={fetchMaterials} className="btn btn-outline btn-sm">
            <RefreshCw size={14} /> <span>Refresh</span>
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid-stats" style={{ marginBottom: '2rem' }}>
          <div className="stat-card">
            <div>
              <div className="stat-value">{materials.length}</div>
              <div className="stat-label">Total Materials</div>
            </div>
            <div className="stat-icon-wrapper blue"><BookOpen size={24} /></div>
          </div>
          <div className="stat-card">
            <div>
              <div className="stat-value">{approvedCount}</div>
              <div className="stat-label">Unlocked & Available</div>
            </div>
            <div className="stat-icon-wrapper emerald"><Unlock size={24} /></div>
          </div>
          <div className="stat-card">
            <div>
              <div className="stat-value">{pendingCount}</div>
              <div className="stat-label">Awaiting Approval</div>
            </div>
            <div className="stat-icon-wrapper amber"><Clock size={24} /></div>
          </div>
        </div>

        {/* Legend */}
        <div style={{
          background: '#f8fafc', border: '1px solid #e2e8f0',
          borderRadius: 'var(--radius-sm)', padding: '0.85rem 1.25rem',
          marginBottom: '1.75rem', fontSize: '0.85rem', color: '#475569',
          display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center'
        }}>
          <span style={{ fontWeight: '700', color: '#0f172a' }}>Access Guide:</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Lock size={14} color="#ef4444" /> <strong>Locked</strong> — Click "Request Access"</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Clock size={14} color="#f59e0b" /> <strong>Pending</strong> — Waiting for mentor approval</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Unlock size={14} color="#10b981" /> <strong>Unlocked</strong> — You can open/download</span>
        </div>

        {loading ? (
          <p style={{ color: '#64748b' }}>Loading available materials...</p>
        ) : materials.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <BookOpen size={40} color="#94a3b8" style={{ marginBottom: '1rem' }} />
            <h3 style={{ color: '#64748b' }}>No materials available yet.</h3>
            <p style={{ color: '#94a3b8', marginTop: '0.5rem' }}>
              Mentors will upload notes and videos here. Check back soon!
            </p>
          </div>
        ) : (
          // Grouped by Mentor
          Object.entries(groupedByMentor).map(([mentorName, mats]) => (
            <div key={mentorName} className="card" style={{ marginBottom: '1.5rem' }}>
              <div className="card-header">
                <h3 className="card-title">
                  <BookOpen size={18} color="var(--primary)" />
                  <span>Materials by {mentorName}</span>
                </h3>
                <span style={{ fontSize: '0.82rem', color: '#64748b' }}>
                  {mats.length} material{mats.length !== 1 ? 's' : ''}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {mats.map(m => (
                  <div key={m.id} style={{
                    padding: '1.1rem 1.25rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: 'var(--radius-sm)',
                    background: m.accessStatus === 'APPROVED' ? '#f0fdf4' : '#f8fafc',
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem'
                  }}>
                    {/* Left: file icon + details */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', flex: 1 }}>
                      <div style={{
                        width: '42px', height: '42px', borderRadius: '8px', flexShrink: 0,
                        background: isVideo(m.fileType, m.fileName) ? '#e0f2fe' : '#e0e7ff',
                        color: isVideo(m.fileType, m.fileName) ? '#0284c7' : '#4f46e5',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        {isVideo(m.fileType, m.fileName) ? <Film size={20} /> : <FileText size={20} />}
                      </div>

                      <div>
                        <div style={{ fontWeight: '700', fontSize: '1rem', color: '#0f172a' }}>
                          {m.title}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '0.15rem' }}>
                          {m.fileName} &nbsp;·&nbsp; {new Date(m.uploadedAt).toLocaleDateString()}
                        </div>
                        {m.description && (
                          <p style={{ fontSize: '0.87rem', color: '#475569', marginTop: '0.3rem', maxWidth: '500px' }}>
                            {m.description}
                          </p>
                        )}

                        {/* Inline feedback for this material */}
                        {actionFeedback.id === m.id && actionFeedback.message && (
                          <div style={{
                            marginTop: '0.5rem',
                            fontSize: '0.82rem', fontWeight: '600',
                            color: actionFeedback.type === 'success' ? 'var(--success)' : 'var(--danger)',
                            display: 'flex', alignItems: 'center', gap: '4px'
                          }}>
                            {actionFeedback.type === 'success'
                              ? <CheckCircle size={14} />
                              : <AlertCircle size={14} />}
                            {actionFeedback.message}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right: status badge + action button */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem', flexShrink: 0 }}>
                      <StatusBadge status={m.accessStatus} />

                      {m.accessStatus === 'LOCKED' && (
                        <button
                          onClick={() => handleRequestAccess(m.id)}
                          className="btn btn-primary btn-sm"
                        >
                          <Lock size={14} />
                          <span>Request Access</span>
                        </button>
                      )}

                      {m.accessStatus === 'PENDING' && (
                        <button className="btn btn-outline btn-sm" disabled>
                          <Clock size={14} />
                          <span>Pending Approval</span>
                        </button>
                      )}

                      {m.accessStatus === 'APPROVED' && (
                        <button
                          onClick={() => handleOpen(m.id)}
                          className="btn btn-success btn-sm"
                        >
                          <ExternalLink size={14} />
                          <span>Open / Download</span>
                        </button>
                      )}

                      {m.accessStatus === 'REJECTED' && (
                        <span style={{ fontSize: '0.8rem', color: '#ef4444', fontStyle: 'italic' }}>
                          Access rejected by mentor
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
};

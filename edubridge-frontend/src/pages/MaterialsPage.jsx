import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Sidebar } from '../components/Sidebar';
import {
  Upload, Trash2, FileText, Film, CheckCircle, XCircle,
  Clock, FolderOpen, AlertCircle, RefreshCw, Eye
} from 'lucide-react';

// Helper: detect if file is video by MIME type or extension
const isVideo = (fileType, fileName) => {
  if (fileType && fileType.startsWith('video/')) return true;
  if (fileName) {
    const ext = fileName.split('.').pop().toLowerCase();
    return ['mp4', 'webm', 'avi', 'mov', 'mkv'].includes(ext);
  }
  return false;
};

export const MaterialsPage = () => {
  const { user } = useAuth();

  // ── Mentor's materials ──────────────────────────────────────────────────────
  const [materials, setMaterials] = useState([]);
  const [loadingMaterials, setLoadingMaterials] = useState(true);

  // ── Upload form state ───────────────────────────────────────────────────────
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadFeedback, setUploadFeedback] = useState({ type: '', message: '' });

  // ── Access requests ─────────────────────────────────────────────────────────
  const [accessRequests, setAccessRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [activeTab, setActiveTab] = useState('MATERIALS'); // MATERIALS | REQUESTS

  useEffect(() => {
    if (user) {
      fetchMaterials();
      fetchAccessRequests();
    }
  }, [user]);

  const fetchMaterials = async () => {
    try {
      setLoadingMaterials(true);
      const res = await API.get(`/materials/mentor/${user.id}`);
      setMaterials(res.data);
    } catch (err) {
      console.error('Error fetching materials', err);
    } finally {
      setLoadingMaterials(false);
    }
  };

  const fetchAccessRequests = async () => {
    try {
      setLoadingRequests(true);
      const res = await API.get(`/materials/access/mentor/${user.id}`);
      setAccessRequests(res.data);
    } catch (err) {
      console.error('Error fetching access requests', err);
    } finally {
      setLoadingRequests(false);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setUploadFeedback({ type: 'error', message: 'Please select a file to upload.' });
      return;
    }

    setUploading(true);
    setUploadFeedback({ type: '', message: '' });

    const formData = new FormData();
    formData.append('mentorId', user.id);
    formData.append('title', title);
    formData.append('description', description);
    formData.append('file', selectedFile);

    try {
      await API.post('/materials/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setUploadFeedback({ type: 'success', message: 'Material uploaded successfully!' });
      setTitle('');
      setDescription('');
      setSelectedFile(null);
      document.getElementById('material-file-input').value = '';
      fetchMaterials();
    } catch (err) {
      const msg = err.response?.data?.message || 'Upload failed. Please try again.';
      setUploadFeedback({ type: 'error', message: msg });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (materialId) => {
    if (!window.confirm('Delete this material? This will also remove all student access requests for it.')) return;
    try {
      await API.delete(`/materials/${materialId}?mentorId=${user.id}`);
      fetchMaterials();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete material.');
    }
  };

  const handleApprove = async (requestId) => {
    try {
      await API.put(`/materials/access/${requestId}/approve?mentorId=${user.id}`);
      fetchAccessRequests();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to approve.');
    }
  };

  const handleReject = async (requestId) => {
    try {
      await API.put(`/materials/access/${requestId}/reject?mentorId=${user.id}`);
      fetchAccessRequests();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to reject.');
    }
  };

  const handleDownload = (materialId) => {
    window.open(`http://localhost:8080/api/materials/${materialId}/download?userId=${user.id}`, '_blank');
  };

  const pendingRequests = accessRequests.filter(r => r.status === 'PENDING');

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a' }}>
            📚 Learning Materials
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
            Upload notes and videos for your students. Manage access requests here.
          </p>
        </div>

        {/* Upload Form */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-header">
            <h3 className="card-title">
              <Upload size={20} color="var(--primary)" />
              <span>Upload New Material</span>
            </h3>
          </div>

          {uploadFeedback.message && (
            <div style={{
              background: uploadFeedback.type === 'success' ? 'var(--success-bg)' : 'var(--danger-bg)',
              color: uploadFeedback.type === 'success' ? 'var(--success)' : 'var(--danger)',
              padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)',
              fontSize: '0.88rem', fontWeight: '600',
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              marginBottom: '1.25rem'
            }}>
              {uploadFeedback.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
              <span>{uploadFeedback.message}</span>
            </div>
          )}

          <form onSubmit={handleUpload}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Material Title *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Introduction to Machine Learning"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">File (PDF, DOCX, Video, PPT) *</label>
                <input
                  id="material-file-input"
                  type="file"
                  className="form-control"
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.mp4,.webm,.avi,.mov,.mkv,.txt"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Short Description</label>
              <textarea
                className="form-control"
                placeholder="Brief description of what this material covers..."
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={uploading}>
              <Upload size={16} />
              <span>{uploading ? 'Uploading...' : 'Upload Material'}</span>
            </button>
          </form>
        </div>

        {/* Tab Switch: Materials | Access Requests */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <button
            onClick={() => setActiveTab('MATERIALS')}
            className={`btn btn-sm ${activeTab === 'MATERIALS' ? 'btn-primary' : 'btn-outline'}`}
          >
            <FolderOpen size={16} />
            <span>My Materials ({materials.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('REQUESTS')}
            className={`btn btn-sm ${activeTab === 'REQUESTS' ? 'btn-primary' : 'btn-outline'}`}
          >
            <Clock size={16} />
            <span>
              Access Requests
              {pendingRequests.length > 0 && (
                <span style={{
                  background: '#ef4444', color: 'white',
                  borderRadius: '50%', padding: '0 5px',
                  fontSize: '0.72rem', marginLeft: '6px', fontWeight: '700'
                }}>
                  {pendingRequests.length}
                </span>
              )}
            </span>
          </button>
        </div>

        {/* ── Tab: My Materials ─────────────────────────────────────────── */}
        {activeTab === 'MATERIALS' && (
          <div>
            {loadingMaterials ? (
              <p style={{ color: '#64748b' }}>Loading materials...</p>
            ) : materials.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                <FolderOpen size={40} color="#94a3b8" style={{ marginBottom: '1rem' }} />
                <h3 style={{ color: '#64748b' }}>No materials uploaded yet.</h3>
                <p style={{ color: '#94a3b8', marginTop: '0.5rem' }}>
                  Upload notes or video files above to share with your students.
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {materials.map(m => (
                  <div key={m.id} className="card" style={{ marginBottom: 0, padding: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                          width: '46px', height: '46px', borderRadius: '10px',
                          background: isVideo(m.fileType, m.fileName) ? '#e0f2fe' : '#e0e7ff',
                          color: isVideo(m.fileType, m.fileName) ? '#0284c7' : '#4f46e5',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          {isVideo(m.fileType, m.fileName) ? <Film size={22} /> : <FileText size={22} />}
                        </div>
                        <div>
                          <div style={{ fontWeight: '700', fontSize: '1.05rem', color: '#0f172a' }}>
                            {m.title}
                          </div>
                          <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '0.15rem' }}>
                            {m.fileName} &nbsp;·&nbsp; Uploaded {new Date(m.uploadedAt).toLocaleDateString()}
                          </div>
                          {m.description && (
                            <p style={{ fontSize: '0.88rem', color: '#475569', marginTop: '0.3rem' }}>
                              {m.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexShrink: 0 }}>
                        <button
                          onClick={() => handleDownload(m.id)}
                          className="btn btn-outline btn-sm"
                        >
                          <Eye size={15} />
                          <span>Preview</span>
                        </button>
                        <button
                          onClick={() => handleDelete(m.id)}
                          className="btn btn-danger btn-sm"
                        >
                          <Trash2 size={15} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Tab: Access Requests ──────────────────────────────────────── */}
        {activeTab === 'REQUESTS' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                Students requesting access to your materials. Only you can Approve or Reject.
              </p>
              <button onClick={fetchAccessRequests} className="btn btn-outline btn-sm">
                <RefreshCw size={14} /> <span>Refresh</span>
              </button>
            </div>

            {loadingRequests ? (
              <p style={{ color: '#64748b' }}>Loading requests...</p>
            ) : accessRequests.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
                <p style={{ color: '#94a3b8' }}>No access requests yet for your materials.</p>
              </div>
            ) : (
              <div className="table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Material</th>
                      <th>Requested</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {accessRequests.map(req => (
                      <tr key={req.id}>
                        <td>
                          <div style={{ fontWeight: '700' }}>{req.student?.name}</div>
                          <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{req.student?.email}</div>
                        </td>
                        <td style={{ fontWeight: '600', color: 'var(--primary)' }}>
                          {req.material?.title}
                        </td>
                        <td style={{ fontSize: '0.85rem', color: '#64748b' }}>
                          {new Date(req.requestedAt).toLocaleDateString()}
                        </td>
                        <td>
                          <span className={`badge-status ${req.status.toLowerCase()}`}>
                            {req.status}
                          </span>
                        </td>
                        <td>
                          {req.status === 'PENDING' ? (
                            <div style={{ display: 'flex', gap: '0.4rem' }}>
                              <button
                                onClick={() => handleApprove(req.id)}
                                className="btn btn-success btn-sm"
                              >
                                <CheckCircle size={14} /> Approve
                              </button>
                              <button
                                onClick={() => handleReject(req.id)}
                                className="btn btn-danger btn-sm"
                              >
                                <XCircle size={14} /> Reject
                              </button>
                            </div>
                          ) : (
                            <span style={{ fontSize: '0.82rem', color: '#94a3b8', fontStyle: 'italic' }}>
                              {req.status === 'APPROVED' ? '✓ Unlocked' : '✗ Rejected'}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

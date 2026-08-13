import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Sidebar } from '../components/Sidebar';
import { Search, BookOpen, Briefcase, Award, Clock, Send, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

export const MentorList = () => {
  const { user } = useAuth();
  const [mentors, setMentors] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // Send request modal state
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [requestNote, setRequestNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  useEffect(() => {
    fetchMentors();
  }, []);

  const fetchMentors = async (keyword = '') => {
    try {
      setLoading(true);
      const res = await API.get(`/mentors${keyword ? `?keyword=${encodeURIComponent(keyword)}` : ''}`);
      setMentors(res.data);
    } catch (err) {
      console.error('Error fetching mentors', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchMentors(search);
  };

  const handleSendRequestSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMentor) return;

    setSubmitting(true);
    setFeedback({ type: '', message: '' });

    try {
      await API.post('/requests', {
        studentId: user.id,
        mentorId: selectedMentor.user.id,
        note: requestNote
      });

      setFeedback({ type: 'success', message: 'Mentorship request sent successfully!' });
      setTimeout(() => {
        setSelectedMentor(null);
        setRequestNote('');
        setFeedback({ type: '', message: '' });
      }, 2000);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to send mentorship request.';
      setFeedback({ type: 'error', message: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="dashboard-layout">
      {user && <Sidebar />}
      <main className="main-content">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a' }}>
            Find Industry Mentors 🚀
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
            Browse domain experts and tech leaders. Send a request to connect 1-on-1 for guidance.
          </p>
        </div>

        {/* Search Bar */}
        <div style={{ marginBottom: '2rem' }}>
          <form onSubmit={handleSearchSubmit} className="search-bar" style={{ maxWidth: '600px' }}>
            <Search size={20} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search by expertise (e.g. Java, React, AI), company, or mentor name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>
        </div>

        {/* Mentor Cards Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
            Loading available mentors...
          </div>
        ) : mentors.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <BookOpen size={40} color="#94a3b8" style={{ marginBottom: '1rem' }} />
            <h3>No mentors found matching your search.</h3>
            <p style={{ color: '#64748b', marginTop: '0.5rem' }}>Try searching with different keywords like "Java", "Python", or "Google".</p>
            <button onClick={() => { setSearch(''); fetchMentors(''); }} className="btn btn-outline btn-sm" style={{ marginTop: '1rem' }}>
              Clear Search
            </button>
          </div>
        ) : (
          <div className="mentor-grid">
            {mentors.map(m => (
              <div key={m.id} className="mentor-card">
                <div className="mentor-card-header">
                  <div className="mentor-avatar">
                    {m.user?.name ? m.user.name.charAt(0).toUpperCase() : 'M'}
                  </div>
                  <div>
                    <div className="mentor-title">{m.user?.name}</div>
                    <div className="mentor-subtitle" style={{ color: 'var(--primary)', fontWeight: '600' }}>
                      {m.jobTitle} @ {m.company}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.82rem', color: '#64748b' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Award size={14} color="var(--primary)" />
                    <span>{m.yearsOfExperience} Years Exp</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Clock size={14} color="var(--primary)" />
                    <span>{m.availableSlots || 'Flexible'}</span>
                  </div>
                </div>

                {m.bio && (
                  <p style={{ fontSize: '0.88rem', color: '#475569', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {m.bio}
                  </p>
                )}

                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: '700', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '0.4rem' }}>
                    Expertise
                  </div>
                  <div>
                    {m.expertise?.split(',').map((skill, idx) => (
                      <span key={idx} className="badge-tag">
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                {user && user.role === 'STUDENT' && (
                  <button
                    onClick={() => { setSelectedMentor(m); setRequestNote(''); setFeedback({ type: '', message: '' }); }}
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: 'auto' }}
                  >
                    <Send size={16} />
                    <span>Connect & Request</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Mentorship Request Modal Popup */}
        {selectedMentor && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>
                  Request Mentorship
                </h3>
                <button
                  onClick={() => setSelectedMentor(null)}
                  style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#94a3b8' }}
                >
                  &times;
                </button>
              </div>

              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.25rem', border: '1px solid #e2e8f0' }}>
                <div style={{ fontWeight: '700', color: '#0f172a' }}>Mentor: {selectedMentor.user?.name}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600' }}>
                  {selectedMentor.jobTitle} at {selectedMentor.company}
                </div>
              </div>

              {feedback.message && (
                <div style={{
                  background: feedback.type === 'success' ? 'var(--success-bg)' : 'var(--danger-bg)',
                  color: feedback.type === 'success' ? 'var(--success)' : 'var(--danger)',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.88rem',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '1rem'
                }}>
                  {feedback.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                  <span>{feedback.message}</span>
                </div>
              )}

              <form onSubmit={handleSendRequestSubmit}>
                <div className="form-group">
                  <label className="form-label">Introduce Yourself & Your Request Note</label>
                  <textarea
                    className="form-control"
                    placeholder="Hi! I am looking for mentorship regarding software placement prep, Spring Boot, or career roadmap..."
                    rows={4}
                    value={requestNote}
                    onChange={(e) => setRequestNote(e.target.value)}
                    required
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
                  <button
                    type="button"
                    onClick={() => setSelectedMentor(null)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    <Send size={16} />
                    <span>{submitting ? 'Sending...' : 'Send Request'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

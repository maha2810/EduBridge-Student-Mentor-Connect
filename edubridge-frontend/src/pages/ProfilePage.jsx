import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Sidebar } from '../components/Sidebar';
import { UserCheck, Save, CheckCircle, AlertCircle, User, Briefcase, GraduationCap } from 'lucide-react';

export const ProfilePage = () => {
  const { user, refreshUser } = useAuth();
  const [name, setName] = useState('');

  // Student profile fields
  const [department, setDepartment] = useState('');
  const [yearOfStudy, setYearOfStudy] = useState('');
  const [interests, setInterests] = useState('');

  // Mentor profile fields
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState(0);
  const [expertise, setExpertise] = useState('');
  const [availableSlots, setAvailableSlots] = useState('');

  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  useEffect(() => {
    fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    if (!user) return;
    try {
      setLoading(true);
      setName(user.name);

      if (user.role === 'STUDENT') {
        const res = await API.get(`/students/${user.id}/profile`);
        setDepartment(res.data.department || 'Computer Science');
        setYearOfStudy(res.data.yearOfStudy || '3rd Year');
        setInterests(res.data.interests || '');
        setBio(res.data.bio || '');
      } else if (user.role === 'MENTOR') {
        const res = await API.get(`/mentors/${user.id}`);
        setJobTitle(res.data.jobTitle || '');
        setCompany(res.data.company || '');
        setYearsOfExperience(res.data.yearsOfExperience || 0);
        setExpertise(res.data.expertise || '');
        setAvailableSlots(res.data.availableSlots || '');
        setBio(res.data.bio || '');
      }
    } catch (err) {
      console.error('Error fetching profile', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: '', message: '' });

    try {
      if (user.role === 'STUDENT') {
        await API.put(`/students/${user.id}/profile`, {
          user: { name },
          department,
          yearOfStudy,
          interests,
          bio
        });
      } else if (user.role === 'MENTOR') {
        await API.put(`/mentors/${user.id}/profile`, {
          user: { name },
          jobTitle,
          company,
          yearsOfExperience: parseInt(yearsOfExperience),
          expertise,
          availableSlots,
          bio
        });
      }

      await refreshUser();
      setFeedback({ type: 'success', message: 'Profile updated successfully!' });
    } catch (err) {
      setFeedback({ type: 'error', message: 'Failed to update profile.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a' }}>
            Edit Profile 👤
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
            Update your public profile details, bio, and expertise.
          </p>
        </div>

        <div style={{ maxWidth: '680px' }}>
          <div className="card">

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
                marginBottom: '1.25rem'
              }}>
                {feedback.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                <span>{feedback.message}</span>
              </div>
            )}

            {loading ? (
              <p>Loading profile...</p>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address (Read-only)</label>
                  <input
                    type="email"
                    className="form-control"
                    value={user.email}
                    disabled
                    style={{ background: '#f1f5f9' }}
                  />
                </div>

                {user.role === 'STUDENT' ? (
                  <>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">Department</label>
                        <input
                          type="text"
                          className="form-control"
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Year of Study</label>
                        <select
                          className="form-control"
                          value={yearOfStudy}
                          onChange={(e) => setYearOfStudy(e.target.value)}
                        >
                          <option value="1st Year">1st Year</option>
                          <option value="2nd Year">2nd Year</option>
                          <option value="3rd Year">3rd Year</option>
                          <option value="Final Year">Final Year</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Interests / Focus Areas</label>
                      <input
                        type="text"
                        className="form-control"
                        value={interests}
                        onChange={(e) => setInterests(e.target.value)}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">Job Title</label>
                        <input
                          type="text"
                          className="form-control"
                          value={jobTitle}
                          onChange={(e) => setJobTitle(e.target.value)}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Company</label>
                        <input
                          type="text"
                          className="form-control"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">Years of Experience</label>
                        <input
                          type="number"
                          className="form-control"
                          value={yearsOfExperience}
                          onChange={(e) => setYearsOfExperience(e.target.value)}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Available Slots</label>
                        <input
                          type="text"
                          className="form-control"
                          value={availableSlots}
                          onChange={(e) => setAvailableSlots(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Key Expertise (Comma separated)</label>
                      <input
                        type="text"
                        className="form-control"
                        value={expertise}
                        onChange={(e) => setExpertise(e.target.value)}
                        required
                      />
                    </div>
                  </>
                )}

                <div className="form-group">
                  <label className="form-label">Bio / Overview</label>
                  <textarea
                    className="form-control"
                    rows={4}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-primary" disabled={saving} style={{ padding: '0.75rem 1.5rem' }}>
                  <Save size={18} />
                  <span>{saving ? 'Saving Profile...' : 'Save Profile Changes'}</span>
                </button>
              </form>
            )}

          </div>
        </div>

      </main>
    </div>
  );
};

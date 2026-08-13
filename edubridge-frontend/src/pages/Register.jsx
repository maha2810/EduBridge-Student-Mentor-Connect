import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, GraduationCap, Briefcase, Mail, Lock, User, AlertCircle, Building, BookOpen } from 'lucide-react';

export const Register = () => {
  const [role, setRole] = useState('STUDENT');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Student specific
  const [department, setDepartment] = useState('Computer Science');
  const [yearOfStudy, setYearOfStudy] = useState('3rd Year');
  const [interests, setInterests] = useState('');

  // Mentor specific
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState(3);
  const [expertise, setExpertise] = useState('');
  const [availableSlots, setAvailableSlots] = useState('Weekends 10 AM - 12 PM');

  const [bio, setBio] = useState('');
  const [error, setError] = useState('');

  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const payload = {
      name,
      email,
      password,
      role,
      bio,
      ...(role === 'STUDENT' ? {
        department,
        yearOfStudy,
        interests
      } : {
        jobTitle,
        company,
        yearsOfExperience: parseInt(yearsOfExperience),
        expertise,
        availableSlots
      })
    };

    const res = await register(payload);
    if (res.success) {
      if (role === 'STUDENT') navigate('/student-dashboard');
      else navigate('/mentor-dashboard');
    } else {
      setError(res.message);
    }
  };

  return (
    <div style={{
      minHeight: '90vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2.5rem 1rem',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)'
    }}>
      <div style={{ width: '100%', maxWidth: '540px' }}>
        <div className="card" style={{ padding: '2.5rem 2rem', boxShadow: 'var(--shadow-lg)' }}>

          <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a' }}>Create EduBridge Account</h2>
            <p style={{ color: '#64748b', fontSize: '0.92rem', marginTop: '0.2rem' }}>Join as a Student or Industry Mentor</p>
          </div>

          {/* Role Toggle Selector */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.5rem',
            background: '#f1f5f9',
            padding: '0.3rem',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '1.5rem'
          }}>
            <button
              type="button"
              onClick={() => setRole('STUDENT')}
              style={{
                padding: '0.65rem',
                borderRadius: 'var(--radius-sm)',
                fontWeight: '700',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                background: role === 'STUDENT' ? '#ffffff' : 'transparent',
                color: role === 'STUDENT' ? 'var(--primary)' : 'var(--text-muted)',
                boxShadow: role === 'STUDENT' ? 'var(--shadow-sm)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              <GraduationCap size={18} />
              <span>I'm a Student</span>
            </button>

            <button
              type="button"
              onClick={() => setRole('MENTOR')}
              style={{
                padding: '0.65rem',
                borderRadius: 'var(--radius-sm)',
                fontWeight: '700',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                background: role === 'MENTOR' ? '#ffffff' : 'transparent',
                color: role === 'MENTOR' ? 'var(--primary)' : 'var(--text-muted)',
                boxShadow: role === 'MENTOR' ? 'var(--shadow-sm)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              <Briefcase size={18} />
              <span>I'm a Mentor</span>
            </button>
          </div>

          {error && (
            <div style={{
              background: 'var(--danger-bg)',
              color: 'var(--danger)',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.88rem',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '1.25rem'
            }}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. John Smith"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Dynamic Role Fields */}
            {role === 'STUDENT' ? (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Department</label>
                    <select
                      className="form-control"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                    >
                      <option value="Computer Science">Computer Science</option>
                      <option value="Information Technology">Information Technology</option>
                      <option value="Electronics & Communication">Electronics & Comm</option>
                      <option value="Data Science & AI">Data Science & AI</option>
                      <option value="Mechanical Engineering">Mechanical Engineering</option>
                    </select>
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
                    placeholder="e.g. Web Development, Java, AI/ML, Cloud"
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
                      placeholder="e.g. Senior Software Engineer"
                      value={jobTitle}
                      onChange={(e) => setJobTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Company / Org</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Google, Microsoft, TechCorp"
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
                      min="1"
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
                      placeholder="e.g. Weekends 10 AM - 12 PM"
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
                    placeholder="e.g. Java, Spring Boot, React, System Design"
                    value={expertise}
                    onChange={(e) => setExpertise(e.target.value)}
                    required
                  />
                </div>
              </>
            )}

            <div className="form-group">
              <label className="form-label">Short Bio / Overview</label>
              <textarea
                className="form-control"
                placeholder="Tell us a little bit about yourself..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.8rem', marginTop: '0.5rem' }} disabled={loading}>
              <UserPlus size={18} />
              <span>{loading ? 'Creating Account...' : `Register as ${role === 'STUDENT' ? 'Student' : 'Mentor'}`}</span>
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: '#64748b' }}>
            Already registered?{' '}
            <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '700' }}>
              Sign in here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

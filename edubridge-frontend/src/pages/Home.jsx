import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Users, BookOpen, MessageSquare, ShieldCheck, ArrowRight, Star, Award } from 'lucide-react';

export const Home = () => {
  return (
    <div style={{ background: '#ffffff', minHeight: '90vh' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4f46e5 100%)',
        color: 'white',
        padding: '5rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(8px)',
            padding: '0.4rem 1.2rem',
            borderRadius: '999px',
            fontSize: '0.88rem',
            fontWeight: '600',
            marginBottom: '1.5rem'
          }}>
            <Star size={16} fill="#f59e0b" color="#f59e0b" />
            <span>Empowering Next Generation Tech Talent</span>
          </div>

          <h1 style={{ fontSize: '3.2rem', fontWeight: '800', lineHeight: 1.15, marginBottom: '1.25rem', letterSpacing: '-0.02em' }}>
            Bridge the Gap Between <br /> <span style={{ color: '#93c5fd' }}>Students & Industry Mentors</span>
          </h1>

          <p style={{ fontSize: '1.15rem', color: '#e0e7ff', marginBottom: '2.5rem', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
            EduBridge empowers students with 1-on-1 industry mentorship, technical guidance, capstone project advice, and placement preparation directly from senior engineers and domain experts.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary" style={{ padding: '0.85rem 1.8rem', fontSize: '1.05rem', background: '#3b82f6' }}>
              <span>Join as Student</span>
              <ArrowRight size={20} />
            </Link>
            <Link to="/register" className="btn btn-outline" style={{ padding: '0.85rem 1.8rem', fontSize: '1.05rem', color: 'white', borderColor: 'rgba(255,255,255,0.4)' }}>
              <span>Register as Mentor</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a' }}>Why EduBridge?</h2>
          <p style={{ color: '#64748b', fontSize: '1.05rem' }}>Simple, direct, and structured mentorship for academic and career growth.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: '#e0e7ff', color: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
              <BookOpen size={30} />
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.5rem' }}>Expert Mentor Profiles</h3>
            <p style={{ color: '#64748b', fontSize: '0.92rem' }}>Search verified industry mentors by skills, company, years of experience, and availability.</p>
          </div>

          <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
              <ShieldCheck size={30} />
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.5rem' }}>1-on-1 Request System</h3>
            <p style={{ color: '#64748b', fontSize: '0.92rem' }}>Send direct mentorship requests with customized notes. Track pending and accepted status in real-time.</p>
          </div>

          <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: '#dcfce7', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
              <MessageSquare size={30} />
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.5rem' }}>Direct Messaging</h3>
            <p style={{ color: '#64748b', fontSize: '0.92rem' }}>Communicate directly with connected mentors/students to ask questions, share project links, and schedule sessions.</p>
          </div>
        </div>
      </section>

      {/* Quick Stat Counter Footer Banner */}
      <section style={{ background: '#f8fafc', padding: '3.5rem 2rem', borderTop: '1px solid #e2e8f0', textAlign: 'center' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#4f46e5' }}>500+</div>
            <div style={{ color: '#64748b', fontWeight: '600', fontSize: '0.95rem' }}>Active Students</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#0284c7' }}>120+</div>
            <div style={{ color: '#64748b', fontWeight: '600', fontSize: '0.95rem' }}>Verified Mentors</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#10b981' }}>98%</div>
            <div style={{ color: '#64748b', fontWeight: '600', fontSize: '0.95rem' }}>Placement Guidance</div>
          </div>
        </div>
      </section>
    </div>
  );
};

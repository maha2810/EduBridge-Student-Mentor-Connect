import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, LogOut, User, MessageSquare, BookOpen, ShieldCheck, Home } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardPath = () => {
    if (!user) return '/';
    if (user.role === 'STUDENT') return '/student-dashboard';
    if (user.role === 'MENTOR') return '/mentor-dashboard';
    if (user.role === 'ADMIN') return '/admin-dashboard';
    return '/';
  };

  return (
    <nav className="navbar">
      <Link to={getDashboardPath()} className="navbar-brand">
        <GraduationCap size={28} />
        <span>EduBridge</span>
      </Link>

      <div className="navbar-links">
        {user ? (
          <>
            <Link 
              to={getDashboardPath()} 
              className={`nav-link ${location.pathname.includes('dashboard') ? 'active' : ''}`}
            >
              <Home size={18} />
              <span>Dashboard</span>
            </Link>

            {user.role === 'STUDENT' && (
              <Link 
                to="/mentors" 
                className={`nav-link ${location.pathname === '/mentors' ? 'active' : ''}`}
              >
                <BookOpen size={18} />
                <span>Find Mentors</span>
              </Link>
            )}

            <Link 
              to="/requests" 
              className={`nav-link ${location.pathname === '/requests' ? 'active' : ''}`}
            >
              <ShieldCheck size={18} />
              <span>Requests</span>
            </Link>

            {user.role !== 'ADMIN' && (
              <Link 
                to="/messages" 
                className={`nav-link ${location.pathname === '/messages' ? 'active' : ''}`}
              >
                <MessageSquare size={18} />
                <span>Messages</span>
              </Link>
            )}

            <div className="user-profile-badge">
              <div className="user-avatar">
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: '700', lineHeight: 1.2 }}>{user.name}</span>
                <span className={`role-pill ${user.role.toLowerCase()}`}>{user.role}</span>
              </div>
            </div>

            {user.role !== 'ADMIN' && (
              <Link to="/profile" className="btn btn-outline btn-sm">
                <User size={16} />
                <span>Profile</span>
              </Link>
            )}

            <button onClick={handleLogout} className="btn-logout">
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline">Login</Link>
            <Link to="/register" className="btn btn-primary">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
};

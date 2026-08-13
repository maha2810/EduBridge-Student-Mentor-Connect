import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, BookOpen, MessageSquare, Clock, UserCheck, Shield, FolderOpen } from 'lucide-react';

export const Sidebar = () => {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <aside className="sidebar">
      <div className="sidebar-title">Navigation</div>

      {user.role === 'STUDENT' && (
        <>
          <NavLink to="/student-dashboard" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/mentors" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <BookOpen size={18} />
            <span>Explore Mentors</span>
          </NavLink>
          <NavLink to="/requests" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Clock size={18} />
            <span>My Requests</span>
          </NavLink>
          <NavLink to="/messages" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <MessageSquare size={18} />
            <span>Chat & Messages</span>
          </NavLink>
          <NavLink to="/learning-materials" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <FolderOpen size={18} />
            <span>Learning Materials</span>
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <UserCheck size={18} />
            <span>Edit Profile</span>
          </NavLink>
        </>
      )}

      {user.role === 'MENTOR' && (
        <>
          <NavLink to="/mentor-dashboard" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/requests" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Clock size={18} />
            <span>Mentorship Requests</span>
          </NavLink>
          <NavLink to="/messages" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <MessageSquare size={18} />
            <span>Student Chats</span>
          </NavLink>
          <NavLink to="/materials" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <FolderOpen size={18} />
            <span>Materials</span>
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <UserCheck size={18} />
            <span>Mentor Profile</span>
          </NavLink>
        </>
      )}

      {user.role === 'ADMIN' && (
        <>
          <NavLink to="/admin-dashboard" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            <span>Admin Dashboard</span>
          </NavLink>
          <NavLink to="/admin/users" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Users size={18} />
            <span>User Management</span>
          </NavLink>
          <NavLink to="/requests" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Shield size={18} />
            <span>All Requests</span>
          </NavLink>
        </>
      )}
    </aside>
  );
};

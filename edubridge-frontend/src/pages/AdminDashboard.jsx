import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import { Sidebar } from '../components/Sidebar';
import { Users, GraduationCap, Briefcase, ShieldCheck, Clock, CheckCircle, UserCheck, UserX, RefreshCw } from 'lucide-react';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalMentors: 0,
    totalRequests: 0,
    pendingRequests: 0,
    acceptedRequests: 0
  });

  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterRole, setFilterRole] = useState('ALL');

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, reqRes] = await Promise.all([
        API.get('/admin/stats'),
        API.get('/admin/users'),
        API.get('/admin/requests')
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setRequests(reqRes.data);
    } catch (err) {
      console.error('Error fetching admin data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleUserStatus = async (userId, currentStatus) => {
    const nextStatus = currentStatus === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    try {
      await API.put(`/admin/users/${userId}/status?status=${nextStatus}`);
      fetchAdminData();
    } catch (err) {
      alert('Failed to update user status');
    }
  };

  const filteredUsers = users.filter(u => {
    if (filterRole === 'ALL') return true;
    return u.role === filterRole;
  });

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a' }}>
              Admin Management Console 🛡️
            </h1>
            <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
              System metrics, platform user governance, and mentorship activity log.
            </p>
          </div>
          <button onClick={fetchAdminData} className="btn btn-outline btn-sm">
            <RefreshCw size={16} />
            <span>Refresh</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid-stats">
          <div className="stat-card">
            <div>
              <div className="stat-value">{stats.totalStudents}</div>
              <div className="stat-label">Registered Students</div>
            </div>
            <div className="stat-icon-wrapper blue">
              <GraduationCap size={24} />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <div className="stat-value">{stats.totalMentors}</div>
              <div className="stat-label">Verified Mentors</div>
            </div>
            <div className="stat-icon-wrapper indigo">
              <Briefcase size={24} />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <div className="stat-value">{stats.totalRequests}</div>
              <div className="stat-label">Total Requests</div>
            </div>
            <div className="stat-icon-wrapper amber">
              <Clock size={24} />
            </div>
          </div>

          <div className="stat-card">
            <div>
              <div className="stat-value">{stats.acceptedRequests}</div>
              <div className="stat-label">Accepted Connections</div>
            </div>
            <div className="stat-icon-wrapper emerald">
              <CheckCircle size={24} />
            </div>
          </div>
        </div>

        {/* User Management Section */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <Users size={20} color="var(--primary)" />
              <span>Platform Users ({filteredUsers.length})</span>
            </h3>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {['ALL', 'STUDENT', 'MENTOR', 'ADMIN'].map(role => (
                <button
                  key={role}
                  onClick={() => setFilterRole(role)}
                  className={`btn btn-sm ${filterRole === role ? 'btn-primary' : 'btn-outline'}`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>User ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(user => (
                  <tr key={user.id}>
                    <td style={{ fontWeight: '700', color: '#64748b' }}>#{user.id}</td>
                    <td>
                      <div style={{ fontWeight: '700' }}>{user.name}</div>
                    </td>
                    <td style={{ color: '#475569' }}>{user.email}</td>
                    <td>
                      <span className={`role-pill ${user.role.toLowerCase()}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span className={`badge-status ${user.status.toLowerCase()}`}>
                        {user.status}
                      </span>
                    </td>
                    <td>
                      {user.role !== 'ADMIN' ? (
                        <button
                          onClick={() => handleToggleUserStatus(user.id, user.status)}
                          className={`btn btn-sm ${user.status === 'ACTIVE' ? 'btn-danger' : 'btn-success'}`}
                        >
                          {user.status === 'ACTIVE' ? (
                            <>
                              <UserX size={14} />
                              <span>Deactivate</span>
                            </>
                          ) : (
                            <>
                              <UserCheck size={14} />
                              <span>Activate</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontStyle: 'italic' }}>System Core</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mentorship Requests System Log */}
        <div className="card" style={{ marginTop: '2rem' }}>
          <div className="card-header">
            <h3 className="card-title">
              <ShieldCheck size={20} color="var(--primary)" />
              <span>Mentorship Applications Log ({requests.length})</span>
            </h3>
          </div>

          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Req ID</th>
                  <th>Student Name</th>
                  <th>Mentor Name</th>
                  <th>Note</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {requests.map(req => (
                  <tr key={req.id}>
                    <td style={{ fontWeight: '700', color: '#64748b' }}>#{req.id}</td>
                    <td style={{ fontWeight: '600' }}>{req.student?.name}</td>
                    <td style={{ fontWeight: '600', color: 'var(--primary)' }}>{req.mentor?.name}</td>
                    <td style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {req.note || 'No note attached'}
                    </td>
                    <td>
                      <span className={`badge-status ${req.status.toLowerCase()}`}>
                        {req.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
};

import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Admin.css';

function AdminDashboard() {
  const navigate = useNavigate();
  const [enrollments, setEnrollments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [activeTab, setActiveTab] = useState('enrollments');
  const [currentRole, setCurrentRole] = useState('');
  const [currentEmail, setCurrentEmail] = useState('');
  const [selectedMessage, setSelectedMessage] = useState(null);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (!isLoggedIn) {
      navigate('/admin');
      return;
    }
    setEnrollments(JSON.parse(localStorage.getItem('enrollments') || '[]'));
    setMessages(JSON.parse(localStorage.getItem('contactMessages') || '[]'));
    setAdmins(JSON.parse(localStorage.getItem('adminAccounts') || '[]'));

    setCurrentRole(localStorage.getItem('currentAdminRole') || 'admin');
    setCurrentEmail(localStorage.getItem('currentAdminEmail') || '');
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    localStorage.removeItem('currentAdminRole');
    localStorage.removeItem('currentAdminEmail');
    navigate('/admin');
  };

  const handleDelete = (index, type) => {
    if (type === 'enrollment') {
      const updated = enrollments.filter((_, i) => i !== index);
      setEnrollments(updated);
      localStorage.setItem('enrollments', JSON.stringify(updated));
    } else if (type === 'message') {
      const updated = messages.filter((_, i) => i !== index);
      setMessages(updated);
      localStorage.setItem('contactMessages', JSON.stringify(updated));
    }
  };

  const downloadCSV = (headers, rows, filename) => {
    const escapeCSV = (val) => {
      if (val === undefined || val === null) return '';
      const stringVal = String(val);
      return `"${stringVal.replace(/"/g, '""')}"`;
    };

    const csvContent = [
      headers.map(escapeCSV).join(','),
      ...rows.map(row => row.map(escapeCSV).join(','))
    ].join('\r\n');

    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadEnrollments = () => {
    const headers = ['#', 'Name', 'Email', 'Phone', 'Course/Class', 'Date'];
    const rows = enrollments.map((e, index) => [
      index + 1,
      e.name,
      e.email,
      e.phone || '-',
      e.course,
      e.date
    ]);
    downloadCSV(headers, rows, 'enrollments_export.csv');
  };

  const handleDownloadMessages = () => {
    const headers = ['#', 'Name', 'Email', 'Subject', 'Message', 'Date'];
    const rows = messages.map((m, index) => [
      index + 1,
      m.name,
      m.email,
      m.subject,
      m.message,
      m.date
    ]);
    downloadCSV(headers, rows, 'messages_export.csv');
  };

  const handleAdminStatus = (email, newStatus) => {
    const updatedAdmins = admins.map(admin => {
      if (admin.email === email && admin.role !== 'superadmin') {
        return { ...admin, status: newStatus };
      }
      return admin;
    });
    setAdmins(updatedAdmins);
    localStorage.setItem('adminAccounts', JSON.stringify(updatedAdmins));
  };

  const handleDeleteAdmin = (email) => {
    const updatedAdmins = admins.filter(admin => admin.email !== email || admin.role === 'superadmin');
    setAdmins(updatedAdmins);
    localStorage.setItem('adminAccounts', JSON.stringify(updatedAdmins));
  };

  const pendingAdmins = admins.filter(a => a.status === 'pending');
  const activeAdmins = admins.filter(a => a.status === 'approved');

  return (
    <div className="admin-dashboard-page">
      <div className="dashboard-container">
        <header className="dashboard-header">
          <div>
            <h1>📊 Admin Dashboard</h1>
            <p>Logged in as: <strong>{currentEmail}</strong> {currentRole === 'superadmin' && <span className="superadmin-badge">Main Admin</span>}</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <Link to="/" className="btn btn-outline" style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}>
              ← Back to Website
            </Link>
            <button className="btn btn-outline" onClick={handleLogout} id="admin-logout-btn" style={{ color: '#ef4444', borderColor: '#ef4444' }}>
              🔓 Logout
            </button>
          </div>
        </header>

        <div className="dashboard-stats">
          <div className="dash-stat">
            <span className="dash-stat-number">{enrollments.length}</span>
            <span className="dash-stat-label">Total Enrollments</span>
          </div>
          <div className="dash-stat">
            <span className="dash-stat-number">{messages.length}</span>
            <span className="dash-stat-label">Contact Messages</span>
          </div>
          {currentRole === 'superadmin' && (
            <div className="dash-stat">
              <span className="dash-stat-number">{pendingAdmins.length}</span>
              <span className="dash-stat-label">Pending Admin Requests</span>
            </div>
          )}
        </div>

        <div className="dashboard-tabs">
          <button
            className={`tab-btn ${activeTab === 'enrollments' ? 'active' : ''}`}
            onClick={() => setActiveTab('enrollments')}
          >
            📋 Enrollments ({enrollments.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'messages' ? 'active' : ''}`}
            onClick={() => setActiveTab('messages')}
          >
            ✉️ Messages ({messages.length})
          </button>
          {currentRole === 'superadmin' && (
            <button
              className={`tab-btn ${activeTab === 'admins' ? 'active' : ''}`}
              onClick={() => setActiveTab('admins')}
            >
              👥 Manage Admins {pendingAdmins.length > 0 && <span className="notification-dot"></span>}
            </button>
          )}
        </div>

        {/* Enrollments Tab */}
        {activeTab === 'enrollments' && (
          <div className="tab-content-container">
            <div className="tab-header-actions">
              <h2 className="admin-section-title" style={{ margin: 0, border: 'none' }}>Enrollment List</h2>
              {enrollments.length > 0 && (
                <button className="btn btn-primary download-btn" onClick={handleDownloadEnrollments}>
                  📥 Download Data (Excel)
                </button>
              )}
            </div>
            <div className="dashboard-table-wrap">
              {enrollments.length === 0 ? (
                <div className="empty-state">
                  <span>📭</span>
                  <h3>No enrollments yet</h3>
                  <p>Enrollments from the Courses page will appear here</p>
                </div>
              ) : (
                <table className="dashboard-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Course/Class</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enrollments.map((e, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>{e.name}</td>
                        <td>{e.email}</td>
                        <td>{e.phone || '-'}</td>
                        <td><span className="course-badge">{e.course}</span></td>
                        <td>{e.date}</td>
                        <td>
                          <button className="delete-btn" onClick={() => handleDelete(i, 'enrollment')}>🗑️</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* Messages Tab */}
        {activeTab === 'messages' && (
          <div className="tab-content-container">
            <div className="tab-header-actions">
              <h2 className="admin-section-title" style={{ margin: 0, border: 'none' }}>Contact Messages</h2>
              {messages.length > 0 && (
                <button className="btn btn-primary download-btn" onClick={handleDownloadMessages}>
                  📥 Download Data (Excel)
                </button>
              )}
            </div>
            <div className="dashboard-table-wrap">
              {messages.length === 0 ? (
                <div className="empty-state">
                  <span>📭</span>
                  <h3>No messages yet</h3>
                  <p>Contact form submissions will appear here</p>
                </div>
              ) : (
                <table className="dashboard-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Subject</th>
                      <th>Message</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {messages.map((m, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>{m.name}</td>
                        <td>{m.email}</td>
                        <td>{m.subject}</td>
                        <td className="msg-cell">
                          <div className="msg-preview" onClick={() => setSelectedMessage(m)} title="Click to view full message">
                            {m.message}
                          </div>
                        </td>
                        <td>{m.date}</td>
                        <td>
                          <div style={{ display: 'flex', gap: '0.4rem' }}>
                            <button className="view-btn" onClick={() => setSelectedMessage(m)} title="View full message">👁️</button>
                            <button className="delete-btn" onClick={() => handleDelete(i, 'message')} title="Delete message">🗑️</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* Admins Tab (Superadmin Only) */}
        {activeTab === 'admins' && currentRole === 'superadmin' && (
          <div className="admin-management">

            {/* Pending Requests */}
            <h2 className="admin-section-title">Pending Admin Requests ({pendingAdmins.length})</h2>
            <div className="dashboard-table-wrap" style={{ marginBottom: '2rem' }}>
              {pendingAdmins.length === 0 ? (
                <div className="empty-state" style={{ padding: '2rem' }}>
                  <p>No pending admin requests.</p>
                </div>
              ) : (
                <table className="dashboard-table">
                  <thead>
                    <tr>
                      <th>Email</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingAdmins.map((admin, i) => (
                      <tr key={i}>
                        <td>{admin.email}</td>
                        <td><span className="status-badge pending">Pending</span></td>
                        <td>
                          <div className="action-buttons">
                            <button className="approve-btn" onClick={() => handleAdminStatus(admin.email, 'approved')}>✅ Approve</button>
                            <button className="reject-btn" onClick={() => handleAdminStatus(admin.email, 'rejected')}>❌ Reject</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {/* Active Admins */}
            <h2 className="admin-section-title">Active Admins ({activeAdmins.length})</h2>
            <div className="dashboard-table-wrap">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {activeAdmins.map((admin, i) => (
                    <tr key={i}>
                      <td>{admin.email}</td>
                      <td>
                        {admin.role === 'superadmin' ?
                          <span className="superadmin-badge">Main Admin</span> :
                          <span className="admin-role-badge">Admin</span>
                        }
                      </td>
                      <td><span className="status-badge approved">Approved</span></td>
                      <td>
                        {admin.role !== 'superadmin' && (
                          <button className="reject-btn" onClick={() => handleDeleteAdmin(admin.email)}>Remove Admin</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* Message Details Modal */}
        {selectedMessage && (
          <div className="modal-overlay" onClick={() => setSelectedMessage(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>✉️ Contact Message Details</h2>
                <button className="close-btn" onClick={() => setSelectedMessage(null)}>&times;</button>
              </div>
              <div className="modal-body">
                <div className="detail-group">
                  <strong>Sender Name:</strong>
                  <span>{selectedMessage.name}</span>
                </div>
                <div className="detail-group">
                  <strong>Email Address:</strong>
                  <span><a href={`mailto:${selectedMessage.email}`}>{selectedMessage.email}</a></span>
                </div>
                <div className="detail-group">
                  <strong>Subject:</strong>
                  <span>{selectedMessage.subject || '(No Subject)'}</span>
                </div>
                <div className="detail-group">
                  <strong>Date Received:</strong>
                  <span>{selectedMessage.date}</span>
                </div>
                <div className="detail-group message-text-group">
                  <strong>Message:</strong>
                  <div className="message-text-box">
                    {selectedMessage.message}
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-outline" onClick={() => setSelectedMessage(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;

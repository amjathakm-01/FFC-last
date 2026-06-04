import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

function AdminLogin() {
  const [isLogin, setIsLogin] = useState(true);
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  // Auto-redirect to dashboard if already logged in
  useEffect(() => {
    if (localStorage.getItem('adminLoggedIn') === 'true') {
      navigate('/admin/dashboard', { replace: true });
      return;
    }

    // Initialize the first default Superadmin
    let existingAdmins = JSON.parse(localStorage.getItem('adminAccounts') || '[]');
    const mainAdminIndex = existingAdmins.findIndex(a => a.email === 'amjathakm99@gmail.com');
    if (mainAdminIndex !== -1) {
      existingAdmins[mainAdminIndex].role = 'superadmin';
      existingAdmins[mainAdminIndex].status = 'approved';
      existingAdmins[mainAdminIndex].password = 'Amjath.ayra1';
    } else {
      existingAdmins = existingAdmins.filter(a => a.email !== 'admin@ffc.edu');
      existingAdmins.push({ 
        email: 'amjathakm99@gmail.com', 
        password: 'Amjath.ayra1', 
        role: 'superadmin', 
        status: 'approved' 
      });
    }
    localStorage.setItem('adminAccounts', JSON.stringify(existingAdmins));
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const admins = JSON.parse(localStorage.getItem('adminAccounts') || '[]');

    if (isLogin) {
      // Login Logic
      const foundAdmin = admins.find(a => a.email === credentials.email && a.password === credentials.password);
      
      if (!foundAdmin) {
        setError('Invalid email or password');
        setTimeout(() => setError(''), 3000);
      } else if (foundAdmin.status === 'pending') {
        setError('Your account is pending approval from the main admin.');
        setTimeout(() => setError(''), 4000);
      } else if (foundAdmin.status === 'rejected') {
        setError('Your request for admin access was rejected.');
        setTimeout(() => setError(''), 4000);
      } else {
        // Success
        localStorage.setItem('adminLoggedIn', 'true');
        localStorage.setItem('currentAdminRole', foundAdmin.role);
        localStorage.setItem('currentAdminEmail', foundAdmin.email);
        navigate('/admin/dashboard');
      }
    } else {
      // Sign Up Logic
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const userExists = admins.find(a => a.email === credentials.email);
      
      if (!emailRegex.test(credentials.email)) {
        setError('Please enter a valid email address');
        setTimeout(() => setError(''), 3000);
      } else if (userExists) {
        setError('An account with this email already exists');
        setTimeout(() => setError(''), 3000);
      } else if (credentials.password.length < 6) {
        setError('Password must be at least 6 characters');
        setTimeout(() => setError(''), 3000);
      } else {
        // Create new pending admin
        admins.push({ 
          email: credentials.email, 
          password: credentials.password, 
          role: 'admin', 
          status: 'pending' 
        });
        localStorage.setItem('adminAccounts', JSON.stringify(admins));
        setSuccess('Account created! Please wait for the Main Admin to approve you.');
        setCredentials({ email: '', password: '' });
        setIsLogin(true);
        setTimeout(() => setSuccess(''), 5000);
      }
    }
  };

  return (
    <div className="admin-login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <span className="login-icon">{isLogin ? '🔐' : '📝'}</span>
            <h1>{isLogin ? 'Admin Login' : 'Request Admin Access'}</h1>
            <p>{isLogin ? 'Sign in with your Email' : 'Register for an admin account'}</p>
          </div>

          <div className="dashboard-tabs" style={{ justifyContent: 'center', marginBottom: '1.5rem' }}>
            <button 
              className={`tab-btn ${isLogin ? 'active' : ''}`} 
              onClick={() => { setIsLogin(true); setError(''); setSuccess(''); }}
            >
              Sign In
            </button>
            <button 
              className={`tab-btn ${!isLogin ? 'active' : ''}`} 
              onClick={() => { setIsLogin(false); setError(''); setSuccess(''); }}
            >
              Sign Up
            </button>
          </div>

          {error && <div className="login-error">❌ {error}</div>}
          {success && <div className="success-msg" style={{marginBottom: '1rem'}}>✅ {success}</div>}

          <form onSubmit={handleSubmit} id="admin-login-form">
            <div className="form-group">
              <label htmlFor="admin-email">Email Address</label>
              <input
                type="email"
                id="admin-email"
                placeholder="Enter your email (e.g. name@gmail.com)"
                required
                value={credentials.email}
                onChange={(e) => setCredentials({...credentials, email: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label htmlFor="admin-password">Password</label>
              <input
                type="password"
                id="admin-password"
                placeholder="Enter password"
                required
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              />
            </div>
            <button type="submit" className="btn btn-primary" id="admin-login-btn" style={{width: '100%', justifyContent: 'center'}}>
              {isLogin ? 'Sign In →' : 'Request Access ✨'}
            </button>
          </form>

       
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;

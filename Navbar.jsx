import React from 'react';
import { LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <h1 className="navbar-title">Category Manager</h1>

        <div className="navbar-user">
          <div className="navbar-user-info" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="user-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ fontWeight: 600, color: '#1f2937' }}>{user?.name}</div>
              <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>{user?.email}</div>
            </div>
          </div>

          <button onClick={logout} className="btn btn-secondary">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
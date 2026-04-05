import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Moon, Sun, User, Settings, Bell } from 'lucide-react';
import './Header.css';

export default function Header() {
  const { theme, toggleTheme, role, setRole } = useDashboard();

  return (
    <header className="header glass-panel flex-between">
      <div className="header-brand">
        <h2>Overview</h2>
      </div>

      <div className="header-actions flex-center">
        {/* Role Switcher */}
        <div className="role-switcher">
          <select 
            value={role} 
            onChange={(e) => setRole(e.target.value)}
            className="input role-select"
          >
            <option value="viewer">Viewer Mode</option>
            <option value="admin">Admin Mode</option>
          </select>
        </div>

        {/* Theme Toggle */}
        <button onClick={toggleTheme} className="btn btn-ghost theme-btn" aria-label="Toggle Theme">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        {/* Actions Placeholder */}
        <button className="btn btn-ghost"><Bell size={20} /></button>
        <button className="btn btn-ghost"><Settings size={20} /></button>

        {/* Profile */}
        <div className="profile flex-center">
          <div className="avatar flex-center">
            <User size={20} />
          </div>
          <div className="profile-info">
            <span className="profile-name">Alex M.</span>
            <span className="profile-role">{role === 'admin' ? 'Administrator' : 'Read-Only'}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

import React from 'react';
import { LayoutDashboard, CreditCard, PieChart, Wallet, Settings } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import './Sidebar.css';

export default function Sidebar() {
  const { currentView, setCurrentView } = useDashboard();
  return (
    <aside className="sidebar">
      <div className="sidebar-logo flex-center">
        <Wallet className="logo-icon" size={28} />
        <h1>FinFlow</h1>
      </div>

      <nav className="sidebar-nav">
        <ul>
          <li className={currentView === 'dashboard' ? 'active' : ''}>
            <a href="#" className="flex-center nav-link" onClick={(e) => { e.preventDefault(); setCurrentView('dashboard'); }}>
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </a>
          </li>
          <li className={currentView === 'transactions' ? 'active' : ''}>
            <a href="#" className="flex-center nav-link" onClick={(e) => { e.preventDefault(); setCurrentView('transactions'); }}>
              <CreditCard size={20} />
              <span>Transactions</span>
            </a>
          </li>
          <li className={currentView === 'insights' ? 'active' : ''}>
            <a href="#" className="flex-center nav-link" onClick={(e) => { e.preventDefault(); setCurrentView('insights'); }}>
              <PieChart size={20} />
              <span>Insights</span>
            </a>
          </li>
        </ul>
      </nav>

      <div className="sidebar-bottom">
        <a href="#" className="flex-center nav-link">
          <Settings size={20} />
          <span>Settings</span>
        </a>
      </div>
    </aside>
  );
}

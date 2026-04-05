import React from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import { DashboardProvider } from './context/DashboardContext';

function App() {
  return (
    <DashboardProvider>
      <div className="app-container">
        <Sidebar />
        <Dashboard />
      </div>
    </DashboardProvider>
  );
}

export default App;

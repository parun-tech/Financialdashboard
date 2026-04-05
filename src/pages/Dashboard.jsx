import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import Header from '../components/Header';
import SummaryCards from '../components/SummaryCards';
import BalanceTrend from '../components/charts/BalanceTrend';
import SpendingBreakdown from '../components/charts/SpendingBreakdown';
import Insights from '../components/Insights';
import TransactionList from '../components/TransactionList';

export default function Dashboard() {
  const { currentView } = useDashboard();
  return (
    <div className="main-content">
      <Header />
      <div className="dashboard">
        {currentView === 'dashboard' && (
          <>
            <div className="dashboard-header">
              <h2>Financial Overview</h2>
              <p>Track your spending, income, and overall progress.</p>
            </div>
            <SummaryCards />
            <div className="charts-grid">
              <BalanceTrend />
              <SpendingBreakdown />
            </div>
          </>
        )}

        {currentView === 'transactions' && (
          <>
            <div className="dashboard-header">
              <h2>Transactions</h2>
              <p>Manage and track all your financial activities.</p>
            </div>
            <TransactionList />
          </>
        )}

        {currentView === 'insights' && (
          <>
            <div className="dashboard-header">
              <h2>Data Insights</h2>
              <p>Understand your spending habits and financial trends.</p>
            </div>
            <Insights />
          </>
        )}
      </div>
    </div>
  );
}

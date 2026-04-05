import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import './Dashboard.css'; // Will hold generic dashboard component styles

export default function SummaryCards() {
  const { summary } = useDashboard();

  const formatCurrency = (amt) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amt);
  };

  return (
    <div className="summary-cards">
      <div className="card glass-panel flex-between">
        <div className="card-info">
          <p className="card-label">Total Balance</p>
          <h3 className="card-value">{formatCurrency(summary.balance)}</h3>
        </div>
        <div className="icon-wrapper bg-primary">
          <DollarSign size={24} color="white" />
        </div>
      </div>

      <div className="card glass-panel flex-between">
        <div className="card-info">
          <p className="card-label">Total Income</p>
          <h3 className="card-value text-success">{formatCurrency(summary.income)}</h3>
        </div>
        <div className="icon-wrapper bg-success">
          <TrendingUp size={24} color="white" />
        </div>
      </div>

      <div className="card glass-panel flex-between">
        <div className="card-info">
          <p className="card-label">Total Expenses</p>
          <h3 className="card-value text-danger">{formatCurrency(summary.expenses)}</h3>
        </div>
        <div className="icon-wrapper bg-danger">
          <TrendingDown size={24} color="white" />
        </div>
      </div>
    </div>
  );
}

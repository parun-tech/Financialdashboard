import React, { useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

export default function SpendingBreakdown() {
  const { filteredTransactions, theme } = useDashboard();

  const data = useMemo(() => {
    const expenses = filteredTransactions.filter(t => t.type === 'expense');
    
    const aggregated = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});

    return Object.keys(aggregated)
      .map(key => ({ name: key, value: aggregated[key] }))
      .sort((a, b) => b.value - a.value);
  }, [filteredTransactions]);

  const textColor = theme === 'dark' ? '#f8fafc' : '#1e293b';

  return (
    <div className="glass-panel chart-container">
      <h3 className="chart-title">Spending Breakdown</h3>
      <div className="chart-wrapper">
        {data.length === 0 ? (
          <div className="flex-center" style={{height: '100%'}}>
            <p>No expenses found.</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="45%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => `$${value.toFixed(2)}`}
                contentStyle={{ 
                  backgroundColor: theme === 'dark' ? '#1e293b' : '#ffffff',
                  borderColor: theme === 'dark' ? '#334155' : '#e2e8f0',
                  color: theme === 'dark' ? '#f8fafc' : '#1e293b',
                  borderRadius: '8px'
                }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36} 
                wrapperStyle={{ fontSize: '12px', color: textColor, paddingBottom: 10 }}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

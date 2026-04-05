import React, { useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, parseISO, isValid } from 'date-fns';

export default function BalanceTrend() {
  const { filteredTransactions, theme } = useDashboard();

  // Aggregate data by date
  const chartData = useMemo(() => {
    // Basic aggregation: group by date
    // Sort transactions by date ascending for the chart
    const sorted = [...filteredTransactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    // Grouping logic (simplified)
    const grouped = {};
    let rollingBalance = 0; // We assume starting at 0 for simplicity or use real logic

    sorted.forEach(t => {
      if (!grouped[t.date]) {
        grouped[t.date] = 0;
      }
      // Assuming initial balance logic goes here. Here we just plot net flow or rolling
      grouped[t.date] += t.type === 'income' ? t.amount : -t.amount;
    });

    const data = [];
    Object.keys(grouped).forEach(date => {
      rollingBalance += grouped[date];
      data.push({
        date,
        balance: rollingBalance,
        rawDate: parseISO(date)
      });
    });
    
    return data;
  }, [filteredTransactions]);

  const yAxisStyle = { fill: theme === 'dark' ? '#cbd5e1' : '#64748b', fontSize: 12 };

  return (
    <div className="glass-panel chart-container">
      <h3 className="chart-title">Balance Trend</h3>
      <div className="chart-wrapper">
        {chartData.length === 0 ? (
          <div className="flex-center" style={{height: '100%'}}>
            <p>No data to display</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={theme === 'dark' ? '#818cf8' : '#4f46e5'} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={theme === 'dark' ? '#818cf8' : '#4f46e5'} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#334155' : '#e2e8f0'} />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={yAxisStyle}
                tickFormatter={(val) => {
                  const d = parseISO(val);
                  return isValid(d) ? format(d, 'MMM dd') : val;
                }}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={yAxisStyle} 
                tickFormatter={(val) => `$${val}`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: theme === 'dark' ? '#1e293b' : '#ffffff',
                  borderColor: theme === 'dark' ? '#334155' : '#e2e8f0',
                  color: theme === 'dark' ? '#f8fafc' : '#1e293b',
                  borderRadius: '8px'
                }}
              />
              <Area type="monotone" dataKey="balance" stroke={theme === 'dark' ? '#818cf8' : '#4f46e5'} fillOpacity={1} fill="url(#colorBalance)" />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

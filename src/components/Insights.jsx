import React, { useMemo } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Lightbulb, AlertCircle } from 'lucide-react';
import { format, parseISO, subMonths, isSameMonth } from 'date-fns';

export default function Insights() {
  const { transactions } = useDashboard();

  const insights = useMemo(() => {
    const list = [];
    if (transactions.length === 0) return list;

    // 1. Highest Spending Category
    const expenses = transactions.filter(t => t.type === 'expense');
    if (expenses.length > 0) {
      const categoryTotals = expenses.reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {});
      
      const highestCategory = Object.keys(categoryTotals).reduce((a, b) => categoryTotals[a] > categoryTotals[b] ? a : b);
      list.push({
        type: 'warning',
        icon: <AlertCircle size={20} className="text-warning" />,
        title: 'Highest Expense Category',
        desc: `You spent the most on ${highestCategory} ($${categoryTotals[highestCategory].toFixed(2)}) overall.`
      });
    }

    // 2. Month over Month Quick Check (Simplistic)
    // Assume current month from most recent transaction
    const sorted = [...transactions].sort((a,b) => new Date(b.date) - new Date(a.date));
    const latestDate = parseISO(sorted[0].date);
    const lastMonthDate = subMonths(latestDate, 1);

    const thisMonthExpenses = expenses.filter(t => isSameMonth(parseISO(t.date), latestDate)).reduce((sum, t) => sum + t.amount, 0);
    const lastMonthExpenses = expenses.filter(t => isSameMonth(parseISO(t.date), lastMonthDate)).reduce((sum, t) => sum + t.amount, 0);

    if (lastMonthExpenses > 0) {
      const diff = thisMonthExpenses - lastMonthExpenses;
      const trend = diff > 0 ? 'more' : 'less';
      list.push({
        type: 'info',
        icon: <Lightbulb size={20} className="text-primary" />,
        title: 'Monthly Comparison',
        desc: `You spent $${Math.abs(diff).toFixed(2)} ${trend} this month compared to last month.`
      });
    } else {
      list.push({
        type: 'info',
        icon: <Lightbulb size={20} className="text-primary" />,
        title: 'Stable Tracking',
        desc: `You have expenses well-tracked for ${format(latestDate, 'MMMM yyyy')}.`
      });
    }

    return list;
  }, [transactions]);

  return (
    <div className="insights-container" style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
      {insights.map((insight, idx) => (
        <div key={idx} className="glass-panel" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="insight-icon" style={{ padding: '8px', background: 'var(--bg-main)', borderRadius: '50%' }}>
            {insight.icon}
          </div>
          <div>
            <h4 style={{ margin: 0, fontSize: '0.95rem' }}>{insight.title}</h4>
            <p style={{ margin: 0, fontSize: '0.85rem' }}>{insight.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

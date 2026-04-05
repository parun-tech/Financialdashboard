import React, { createContext, useContext, useState, useMemo } from 'react';
import { mockTransactions } from '../utils/mockData';

const DashboardContext = createContext();

export function DashboardProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [role, setRole] = useState('viewer'); // 'viewer' or 'admin'
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard', 'transactions', 'insights'
  const [transactions, setTransactions] = useState(mockTransactions);
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All'); // 'All', 'income', 'expense'

  // Actions
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const addTransaction = (transaction) => {
    setTransactions([ { id: Date.now().toString(), ...transaction }, ...transactions ]);
  };
  
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };
  
  const updateTransaction = (id, updatedData) => {
    setTransactions(transactions.map(t => t.id === id ? { ...t, ...updatedData } : t));
  };

  // Derived filtered data
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategory = categoryFilter === 'All' || t.category === categoryFilter;
      const matchType = typeFilter === 'All' || t.type === typeFilter;
      return matchSearch && matchCategory && matchType;
    }).sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by date descending
  }, [transactions, searchTerm, categoryFilter, typeFilter]);

  // Derived summaries
  const summary = useMemo(() => {
    let income = 0;
    let expenses = 0;
    transactions.forEach(t => {
      if (t.type === 'income') income += t.amount;
      if (t.type === 'expense') expenses += t.amount;
    });
    return { income, expenses, balance: income - expenses };
  }, [transactions]);

  const value = {
    theme, toggleTheme,
    role, setRole,
    transactions, addTransaction, deleteTransaction, updateTransaction,
    filteredTransactions,
    searchTerm, setSearchTerm,
    categoryFilter, setCategoryFilter,
    typeFilter, setTypeFilter,
    summary,
    currentView, setCurrentView
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export const useDashboard = () => useContext(DashboardContext);

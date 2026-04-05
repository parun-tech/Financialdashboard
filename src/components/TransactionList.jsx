import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { CATEGORIES } from '../utils/mockData';
import { Search, Plus, Filter, Trash2, Edit2 } from 'lucide-react';
import TransactionFormModal from './TransactionFormModal';

export default function TransactionList() {
  const { 
    filteredTransactions, 
    searchTerm, setSearchTerm, 
    categoryFilter, setCategoryFilter,
    typeFilter, setTypeFilter,
    role, deleteTransaction
  } = useDashboard();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const handleEdit = (t) => {
    setEditingTransaction(t);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  return (
    <div className="glass-panel transactions-container">
      <div className="transactions-header flex-between">
        <h3>Recent Transactions</h3>
        
        {role === 'admin' && (
          <button className="btn btn-primary" onClick={handleAdd}>
            <Plus size={18} /> Add New
          </button>
        )}
      </div>

      <div className="filters-group" style={{ marginBottom: '1.5rem' }}>
        <div className="flex-center" style={{ position: 'relative', flex: '1', minWidth: '200px' }}>
          <Search size={18} style={{ position: 'absolute', left: '10px', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search descriptions or categories..." 
            className="input"
            style={{ paddingLeft: '35px' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <select 
          className="input" 
          style={{ width: 'auto' }}
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>

        <select 
          className="input" 
          style={{ width: 'auto' }}
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="All">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div className="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
              {role === 'admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={role === 'admin' ? 6 : 5} style={{ textAlign: 'center', padding: '2rem' }}>
                  No transactions found.
                </td>
              </tr>
            ) : (
              filteredTransactions.map(t => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td style={{ fontWeight: 500 }}>{t.description}</td>
                  <td>{t.category}</td>
                  <td>
                    <span className={`badge badge-${t.type}`}>{t.type}</span>
                  </td>
                  <td className={t.type === 'income' ? 'text-success' : ''} style={{ fontWeight: 600 }}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                  </td>
                  {role === 'admin' && (
                    <td>
                      <div className="flex-center" style={{ gap: '0.5rem', justifyContent: 'flex-start' }}>
                        <button className="btn btn-ghost" style={{ padding: '0.25rem' }} onClick={() => handleEdit(t)}>
                          <Edit2 size={16} />
                        </button>
                        <button className="btn btn-ghost text-danger" style={{ padding: '0.25rem' }} onClick={() => deleteTransaction(t.id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <TransactionFormModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          transaction={editingTransaction} 
        />
      )}
    </div>
  );
}

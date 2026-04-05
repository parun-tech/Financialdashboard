import React, { useState, useEffect } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { CATEGORIES } from '../utils/mockData';
import { X } from 'lucide-react';
import './Modal.css';

export default function TransactionFormModal({ isOpen, onClose, transaction }) {
  const { addTransaction, updateTransaction } = useDashboard();
  
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    amount: '',
    category: CATEGORIES[0],
    type: 'expense'
  });

  useEffect(() => {
    if (transaction) {
      setFormData({
        date: transaction.date,
        description: transaction.description,
        amount: transaction.amount,
        category: transaction.category,
        type: transaction.type
      });
    }
  }, [transaction]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      ...formData,
      amount: parseFloat(formData.amount)
    };

    if (transaction) {
      updateTransaction(transaction.id, data);
    } else {
      addTransaction(data);
    }
    onClose();
  };

  return (
    <div className="modal-overlay flex-center">
      <div className="modal-content glass-panel">
        <div className="modal-header flex-between">
          <h3>{transaction ? 'Edit Transaction' : 'Add New Transaction'}</h3>
          <button className="btn btn-ghost" style={{ padding: '0.25rem' }} onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label>Type</label>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input 
                  type="radio" 
                  name="type" 
                  value="expense" 
                  checked={formData.type === 'expense'} 
                  onChange={(e) => setFormData({...formData, type: e.target.value})} 
                /> Expense
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input 
                  type="radio" 
                  name="type" 
                  value="income" 
                  checked={formData.type === 'income'} 
                  onChange={(e) => setFormData({...formData, type: e.target.value})} 
                /> Income
              </label>
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label>Amount ($)</label>
            <input 
              type="number" 
              step="0.01" 
              required 
              className="input" 
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
              style={{ marginTop: '0.5rem' }}
            />
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label>Description</label>
            <input 
              type="text" 
              required 
              className="input" 
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              style={{ marginTop: '0.5rem' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Date</label>
              <input 
                type="date" 
                required 
                className="input" 
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                style={{ marginTop: '0.5rem' }}
              />
            </div>
            
            <div className="form-group" style={{ flex: 1 }}>
              <label>Category</label>
              <select 
                className="input" 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                style={{ marginTop: '0.5rem' }}
              >
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>

          <div className="modal-footer flex-center" style={{ marginTop: '2rem', gap: '1rem', justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">{transaction ? 'Save Changes' : 'Add Transaction'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

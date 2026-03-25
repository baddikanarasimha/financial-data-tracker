import React, { useState } from 'react';
import { X } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { Transaction, Category, TransactionType } from '../types';
import { useTransactions } from '../context/TransactionContext';

const CATEGORIES: Category[] = [
  'Salary','Freelance','Investment','Food','Transport',
  'Housing','Healthcare','Entertainment','Shopping','Utilities','Other'
];

interface Props {
  onClose: () => void;
}

export function AddTransactionModal({ onClose }: Props) {
  const { dispatch } = useTransactions();
  const [form, setForm] = useState({
    title: '',
    amount: '',
    type: 'expense' as TransactionType,
    category: 'Food' as Category,
    date: new Date().toISOString().split('T')[0],
    note: '',
  });
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim()) { setError('Title is required'); return; }
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) {
      setError('Enter a valid amount'); return;
    }
    const transaction: Transaction = {
      id: uuidv4(),
      title: form.title.trim(),
      amount: Number(form.amount),
      type: form.type,
      category: form.category,
      date: form.date,
      note: form.note.trim() || undefined,
    };
    dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add Transaction</h2>
          <button className="icon-btn" onClick={onClose}><X size={18} /></button>
        </div>
        {error && <p className="form-error">{error}</p>}
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            <label>Type</label>
            <div className="type-toggle">
              {(['income','expense'] as TransactionType[]).map(t => (
                <button type="button" key={t}
                  className={`toggle-btn ${form.type === t ? 'active' : ''} ${t}`}
                  onClick={() => setForm(f => ({ ...f, type: t }))}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="form-row">
            <label>Title</label>
            <input className="form-input" placeholder="e.g. Monthly Salary"
              value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
          </div>
          <div className="form-row">
            <label>Amount (₹)</label>
            <input className="form-input" type="number" placeholder="0"
              value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} />
          </div>
          <div className="form-row">
            <label>Category</label>
            <select className="form-input" value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value as Category }))}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-row">
            <label>Date</label>
            <input className="form-input" type="date" value={form.date}
              onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
          </div>
          <div className="form-row">
            <label>Note (optional)</label>
            <input className="form-input" placeholder="Any additional note..."
              value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))} />
          </div>
          <button type="submit" className="submit-btn">Add Transaction</button>
        </form>
      </div>
    </div>
  );
}

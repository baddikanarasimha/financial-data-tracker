import React from 'react';
import { Trash2 } from 'lucide-react';
import { Transaction } from '../types';
import { useTransactions } from '../context/TransactionContext';
import { CATEGORY_COLORS } from '../data/mockData';
import { format, parseISO } from 'date-fns';

interface Props {
  transactions: Transaction[];
}

export function TransactionTable({ transactions }: Props) {
  const { dispatch } = useTransactions();

  return (
    <div className="table-card">
      <div className="table-wrapper">
        <table className="txn-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Title</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr><td colSpan={6} className="empty-state">No transactions found</td></tr>
            ) : (
              transactions.map(txn => (
                <tr key={txn.id} className="txn-row">
                  <td className="txn-date">{format(parseISO(txn.date), 'dd MMM yyyy')}</td>
                  <td className="txn-title">
                    <span>{txn.title}</span>
                    {txn.note && <span className="txn-note">{txn.note}</span>}
                  </td>
                  <td>
                    <span className="category-badge" style={{
                      color: CATEGORY_COLORS[txn.category] || '#8B8B8B',
                      background: `${CATEGORY_COLORS[txn.category]}18` || 'rgba(139,139,139,0.1)',
                    }}>
                      {txn.category}
                    </span>
                  </td>
                  <td>
                    <span className={`type-badge ${txn.type}`}>
                      {txn.type === 'income' ? '▲ Income' : '▼ Expense'}
                    </span>
                  </td>
                  <td className={`txn-amount ${txn.type}`}>
                    {txn.type === 'income' ? '+' : '-'}₹{txn.amount.toLocaleString('en-IN')}
                  </td>
                  <td>
                    <button className="delete-btn"
                      onClick={() => dispatch({ type: 'DELETE_TRANSACTION', payload: txn.id })}>
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

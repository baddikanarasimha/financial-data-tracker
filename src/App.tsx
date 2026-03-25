import React, { useState } from 'react';
import { Plus, Search, TrendingUp, LayoutDashboard } from 'lucide-react';
import { TransactionProvider, useTransactions } from './context/TransactionContext';
import { useFinancialStats } from './hooks/useFinancialStats';
import { SummaryCards } from './components/SummaryCards';
import { TrendChart } from './components/Charts/TrendChart';
import { CategoryChart } from './components/Charts/CategoryChart';
import { TransactionTable } from './components/TransactionTable';
import { AddTransactionModal } from './components/AddTransactionModal';
import './index.css';

function Dashboard() {
  const { state, dispatch } = useTransactions();
  const { summary, monthlyData, categoryData, filteredTransactions } = useFinancialStats();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <TrendingUp size={22} color="#D4AF37" />
          <span>FinTrack</span>
        </div>
        <nav className="sidebar-nav">
          <a href="#" className="nav-item active">
            <LayoutDashboard size={16} /> Dashboard
          </a>
        </nav>
        <div className="sidebar-footer">
          <span>v1.0.0</span>
        </div>
      </aside>

      {/* Main */}
      <main className="main-content">
        <header className="topbar">
          <div>
            <h1 className="page-title">Dashboard</h1>
            <p className="page-sub">Track your financial health</p>
          </div>
          <button className="add-btn" onClick={() => setShowModal(true)}>
            <Plus size={16} /> Add Transaction
          </button>
        </header>

        <SummaryCards stats={summary} />

        <div className="charts-grid">
          <TrendChart data={monthlyData} />
          <CategoryChart data={categoryData} />
        </div>

        {/* Transactions Section */}
        <div className="section-header">
          <h2 className="section-title">Transactions</h2>
          <div className="filters">
            <div className="search-wrap">
              <Search size={14} />
              <input
                className="search-input"
                placeholder="Search..."
                value={state.searchQuery}
                onChange={e => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
              />
            </div>
            <div className="filter-tabs">
              {(['all', 'income', 'expense'] as const).map(f => (
                <button key={f}
                  className={`filter-tab ${state.filter === f ? 'active' : ''}`}
                  onClick={() => dispatch({ type: 'SET_FILTER', payload: f })}>
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <TransactionTable transactions={filteredTransactions} />
      </main>

      {showModal && <AddTransactionModal onClose={() => setShowModal(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <TransactionProvider>
      <Dashboard />
    </TransactionProvider>
  );
}

import React from 'react';
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';
import { SummaryStats } from '../types';

interface Props {
  stats: SummaryStats;
}

function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function SummaryCards({ stats }: Props) {
  const cards = [
    {
      label: 'Total Balance',
      value: formatINR(stats.totalBalance),
      icon: Wallet,
      color: '#D4AF37',
      bg: 'rgba(212,175,55,0.08)',
      trend: stats.totalBalance >= 0 ? 'positive' : 'negative',
    },
    {
      label: 'Total Income',
      value: formatINR(stats.totalIncome),
      icon: TrendingUp,
      color: '#82CA9D',
      bg: 'rgba(130,202,157,0.08)',
      trend: 'positive',
    },
    {
      label: 'Total Expenses',
      value: formatINR(stats.totalExpenses),
      icon: TrendingDown,
      color: '#E07B7B',
      bg: 'rgba(224,123,123,0.08)',
      trend: 'negative',
    },
    {
      label: 'Savings Rate',
      value: `${stats.savingsRate.toFixed(1)}%`,
      icon: PiggyBank,
      color: '#A8C5DA',
      bg: 'rgba(168,197,218,0.08)',
      trend: stats.savingsRate >= 20 ? 'positive' : 'neutral',
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map(card => (
        <div key={card.label} className="summary-card" style={{ '--card-accent': card.color, '--card-bg': card.bg } as React.CSSProperties}>
          <div className="card-icon-wrap">
            <card.icon size={20} color={card.color} />
          </div>
          <div className="card-content">
            <span className="card-label">{card.label}</span>
            <span className="card-value" style={{ color: card.color }}>{card.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

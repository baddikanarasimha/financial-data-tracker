import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { MonthlyData } from '../types';

interface Props {
  data: MonthlyData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="tooltip-label">{label}</p>
        {payload.map((entry: any) => (
          <p key={entry.name} style={{ color: entry.color }} className="tooltip-value">
            {entry.name}: ₹{entry.value.toLocaleString('en-IN')}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function TrendChart({ data }: Props) {
  return (
    <div className="chart-card">
      <h3 className="chart-title">Monthly Cash Flow</h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#82CA9D" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#82CA9D" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#E07B7B" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#E07B7B" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="month" tick={{ fill: '#8B8B8B', fontSize: 11, fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#8B8B8B', fontSize: 11, fontFamily: 'IBM Plex Mono' }} axisLine={false} tickLine={false}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontFamily: 'DM Sans', fontSize: 12, color: '#8B8B8B' }} />
          <Area type="monotone" dataKey="income" name="Income" stroke="#82CA9D" strokeWidth={2} fill="url(#incomeGrad)" dot={{ fill: '#82CA9D', r: 3 }} />
          <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#E07B7B" strokeWidth={2} fill="url(#expenseGrad)" dot={{ fill: '#E07B7B', r: 3 }} />
          <Area type="monotone" dataKey="savings" name="Savings" stroke="#D4AF37" strokeWidth={2} fill="url(#savingsGrad)" dot={{ fill: '#D4AF37', r: 3 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

import { useMemo } from 'react';
import { useTransactions } from '../context/TransactionContext';
import { MonthlyData, CategoryData, SummaryStats } from '../types';
import { CATEGORY_COLORS } from '../data/mockData';
import { format, parseISO } from 'date-fns';

export function useFinancialStats() {
  const { state } = useTransactions();
  const { transactions } = state;

  const summary: SummaryStats = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalBalance = totalIncome - totalExpenses;
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;
    return { totalBalance, totalIncome, totalExpenses, savingsRate };
  }, [transactions]);

  const monthlyData: MonthlyData[] = useMemo(() => {
    const map: Record<string, { income: number; expenses: number }> = {};
    transactions.forEach(t => {
      const key = format(parseISO(t.date), 'MMM yyyy');
      if (!map[key]) map[key] = { income: 0, expenses: 0 };
      if (t.type === 'income') map[key].income += t.amount;
      else map[key].expenses += t.amount;
    });
    return Object.entries(map)
      .map(([month, data]) => ({
        month,
        income: data.income,
        expenses: data.expenses,
        savings: data.income - data.expenses,
      }))
      .reverse();
  }, [transactions]);

  const categoryData: CategoryData[] = useMemo(() => {
    const map: Record<string, number> = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    return Object.entries(map).map(([name, value]) => ({
      name,
      value,
      color: CATEGORY_COLORS[name] || '#8B8B8B',
    }));
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t => state.filter === 'all' || t.type === state.filter)
      .filter(t =>
        t.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(state.searchQuery.toLowerCase())
      );
  }, [transactions, state.filter, state.searchQuery]);

  return { summary, monthlyData, categoryData, filteredTransactions };
}

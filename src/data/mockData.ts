import { Transaction } from '../types';

export const mockTransactions: Transaction[] = [
  { id: '1', title: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary', date: '2025-03-01', note: 'March salary credit' },
  { id: '2', title: 'Freelance Project', amount: 15000, type: 'income', category: 'Freelance', date: '2025-03-05' },
  { id: '3', title: 'Apartment Rent', amount: 22000, type: 'expense', category: 'Housing', date: '2025-03-02' },
  { id: '4', title: 'Grocery Shopping', amount: 3200, type: 'expense', category: 'Food', date: '2025-03-07' },
  { id: '5', title: 'Mutual Fund SIP', amount: 10000, type: 'expense', category: 'Investment', date: '2025-03-05' },
  { id: '6', title: 'Metro Card Recharge', amount: 500, type: 'expense', category: 'Transport', date: '2025-03-08' },
  { id: '7', title: 'Netflix + Spotify', amount: 949, type: 'expense', category: 'Entertainment', date: '2025-03-10' },
  { id: '8', title: 'Electricity Bill', amount: 1800, type: 'expense', category: 'Utilities', date: '2025-03-12' },
  { id: '9', title: 'Dividend Income', amount: 4200, type: 'income', category: 'Investment', date: '2025-03-15' },
  { id: '10', title: 'Restaurant Dinner', amount: 1400, type: 'expense', category: 'Food', date: '2025-03-17' },
  { id: '11', title: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary', date: '2025-02-01' },
  { id: '12', title: 'Apartment Rent', amount: 22000, type: 'expense', category: 'Housing', date: '2025-02-02' },
  { id: '13', title: 'Grocery Shopping', amount: 2900, type: 'expense', category: 'Food', date: '2025-02-06' },
  { id: '14', title: 'Freelance Project', amount: 20000, type: 'income', category: 'Freelance', date: '2025-02-10' },
  { id: '15', title: 'Medical Checkup', amount: 2500, type: 'expense', category: 'Healthcare', date: '2025-02-14' },
  { id: '16', title: 'Monthly Salary', amount: 85000, type: 'income', category: 'Salary', date: '2025-01-01' },
  { id: '17', title: 'Apartment Rent', amount: 22000, type: 'expense', category: 'Housing', date: '2025-01-02' },
  { id: '18', title: 'New Shoes', amount: 3500, type: 'expense', category: 'Shopping', date: '2025-01-20' },
  { id: '19', title: 'Mutual Fund SIP', amount: 10000, type: 'expense', category: 'Investment', date: '2025-01-05' },
  { id: '20', title: 'Bonus', amount: 25000, type: 'income', category: 'Salary', date: '2025-01-31' },
];

export const CATEGORY_COLORS: Record<string, string> = {
  Salary: '#D4AF37',
  Freelance: '#A8C5DA',
  Investment: '#82CA9D',
  Food: '#E07B7B',
  Transport: '#9B8EAF',
  Housing: '#E8956D',
  Healthcare: '#7BBFE8',
  Entertainment: '#E8C97B',
  Shopping: '#B8E8C9',
  Utilities: '#C9B8E8',
  Other: '#8B8B8B',
};

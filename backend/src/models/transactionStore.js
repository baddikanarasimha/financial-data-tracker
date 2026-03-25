const { v4: uuidv4 } = require('uuid');

// In-memory store (replace with MongoDB/PostgreSQL in production)
let transactions = [
  { id: uuidv4(), title: 'Monthly Salary',      amount: 85000, type: 'income',  category: 'Salary',        date: '2025-03-01', note: 'March salary credit' },
  { id: uuidv4(), title: 'Freelance Project',   amount: 15000, type: 'income',  category: 'Freelance',     date: '2025-03-05', note: null },
  { id: uuidv4(), title: 'Apartment Rent',       amount: 22000, type: 'expense', category: 'Housing',       date: '2025-03-02', note: null },
  { id: uuidv4(), title: 'Grocery Shopping',     amount: 3200,  type: 'expense', category: 'Food',          date: '2025-03-07', note: null },
  { id: uuidv4(), title: 'Mutual Fund SIP',      amount: 10000, type: 'expense', category: 'Investment',    date: '2025-03-05', note: 'Monthly SIP' },
  { id: uuidv4(), title: 'Metro Card Recharge',  amount: 500,   type: 'expense', category: 'Transport',     date: '2025-03-08', note: null },
  { id: uuidv4(), title: 'Netflix + Spotify',    amount: 949,   type: 'expense', category: 'Entertainment', date: '2025-03-10', note: null },
  { id: uuidv4(), title: 'Electricity Bill',     amount: 1800,  type: 'expense', category: 'Utilities',     date: '2025-03-12', note: null },
  { id: uuidv4(), title: 'Dividend Income',      amount: 4200,  type: 'income',  category: 'Investment',    date: '2025-03-15', note: null },
  { id: uuidv4(), title: 'Restaurant Dinner',    amount: 1400,  type: 'expense', category: 'Food',          date: '2025-03-17', note: null },
  { id: uuidv4(), title: 'Monthly Salary',       amount: 85000, type: 'income',  category: 'Salary',        date: '2025-02-01', note: null },
  { id: uuidv4(), title: 'Apartment Rent',       amount: 22000, type: 'expense', category: 'Housing',       date: '2025-02-02', note: null },
  { id: uuidv4(), title: 'Freelance Project',    amount: 20000, type: 'income',  category: 'Freelance',     date: '2025-02-10', note: null },
  { id: uuidv4(), title: 'Medical Checkup',      amount: 2500,  type: 'expense', category: 'Healthcare',    date: '2025-02-14', note: null },
  { id: uuidv4(), title: 'Monthly Salary',       amount: 85000, type: 'income',  category: 'Salary',        date: '2025-01-01', note: null },
  { id: uuidv4(), title: 'Apartment Rent',       amount: 22000, type: 'expense', category: 'Housing',       date: '2025-01-02', note: null },
  { id: uuidv4(), title: 'New Shoes',            amount: 3500,  type: 'expense', category: 'Shopping',      date: '2025-01-20', note: null },
  { id: uuidv4(), title: 'Bonus',                amount: 25000, type: 'income',  category: 'Salary',        date: '2025-01-31', note: 'Year-end bonus' },
];

module.exports = {
  getAll: () => transactions,
  getById: (id) => transactions.find(t => t.id === id),
  create: (data) => {
    const txn = { id: uuidv4(), ...data };
    transactions.unshift(txn);
    return txn;
  },
  delete: (id) => {
    const exists = transactions.find(t => t.id === id);
    if (!exists) return false;
    transactions = transactions.filter(t => t.id !== id);
    return true;
  },
};

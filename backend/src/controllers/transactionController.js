const store = require('../models/transactionStore');

/**
 * GET /api/transactions
 * Query params: type (income|expense), category, search
 */
const getAllTransactions = (req, res) => {
  try {
    let data = store.getAll();

    const { type, category, search } = req.query;

    if (type && ['income', 'expense'].includes(type)) {
      data = data.filter(t => t.type === type);
    }
    if (category) {
      data = data.filter(t => t.category.toLowerCase() === category.toLowerCase());
    }
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    }

    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

/**
 * GET /api/transactions/:id
 */
const getTransactionById = (req, res) => {
  const txn = store.getById(req.params.id);
  if (!txn) return res.status(404).json({ success: false, message: 'Transaction not found' });
  res.json({ success: true, data: txn });
};

/**
 * POST /api/transactions
 */
const createTransaction = (req, res) => {
  try {
    const { title, amount, type, category, date, note } = req.body;
    const txn = store.create({ title, amount: Number(amount), type, category, date, note: note || null });
    res.status(201).json({ success: true, data: txn });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to create transaction', error: err.message });
  }
};

/**
 * DELETE /api/transactions/:id
 */
const deleteTransaction = (req, res) => {
  const deleted = store.delete(req.params.id);
  if (!deleted) return res.status(404).json({ success: false, message: 'Transaction not found' });
  res.json({ success: true, message: 'Transaction deleted' });
};

/**
 * GET /api/transactions/summary
 */
const getSummary = (req, res) => {
  try {
    const all = store.getAll();
    const totalIncome   = all.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpenses = all.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const totalBalance  = totalIncome - totalExpenses;
    const savingsRate   = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

    res.json({
      success: true,
      data: { totalBalance, totalIncome, totalExpenses, savingsRate: parseFloat(savingsRate.toFixed(2)) }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to compute summary', error: err.message });
  }
};

module.exports = { getAllTransactions, getTransactionById, createTransaction, deleteTransaction, getSummary };

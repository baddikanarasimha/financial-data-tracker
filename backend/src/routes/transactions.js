const express = require('express');
const router = express.Router();
const {
  getAllTransactions,
  getTransactionById,
  createTransaction,
  deleteTransaction,
  getSummary,
} = require('../controllers/transactionController');
const { validateTransaction } = require('../middleware/validator');

// GET  /api/transactions/summary  — must be before /:id route
router.get('/summary', getSummary);

// GET  /api/transactions
router.get('/', getAllTransactions);

// GET  /api/transactions/:id
router.get('/:id', getTransactionById);

// POST /api/transactions
router.post('/', validateTransaction, createTransaction);

// DELETE /api/transactions/:id
router.delete('/:id', deleteTransaction);

module.exports = router;

const request = require('supertest');
const app = require('../src/server');

describe('FinTrack API', () => {

  describe('GET /api/health', () => {
    it('should return 200 with status OK', async () => {
      const res = await request(app).get('/api/health');
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('OK');
    });
  });

  describe('GET /api/transactions', () => {
    it('should return all transactions', async () => {
      const res = await request(app).get('/api/transactions');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
    });

    it('should filter by type=income', async () => {
      const res = await request(app).get('/api/transactions?type=income');
      expect(res.statusCode).toBe(200);
      res.body.data.forEach(t => expect(t.type).toBe('income'));
    });

    it('should filter by type=expense', async () => {
      const res = await request(app).get('/api/transactions?type=expense');
      expect(res.statusCode).toBe(200);
      res.body.data.forEach(t => expect(t.type).toBe('expense'));
    });

    it('should search by title keyword', async () => {
      const res = await request(app).get('/api/transactions?search=salary');
      expect(res.statusCode).toBe(200);
      res.body.data.forEach(t =>
        expect(t.title.toLowerCase()).toContain('salary')
      );
    });
  });

  describe('GET /api/transactions/summary', () => {
    it('should return financial summary', async () => {
      const res = await request(app).get('/api/transactions/summary');
      expect(res.statusCode).toBe(200);
      expect(res.body.data).toHaveProperty('totalBalance');
      expect(res.body.data).toHaveProperty('totalIncome');
      expect(res.body.data).toHaveProperty('totalExpenses');
      expect(res.body.data).toHaveProperty('savingsRate');
    });
  });

  describe('POST /api/transactions', () => {
    it('should create a valid transaction', async () => {
      const payload = {
        title: 'Test Income',
        amount: 5000,
        type: 'income',
        category: 'Freelance',
        date: '2025-03-20',
      };
      const res = await request(app).post('/api/transactions').send(payload);
      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('Test Income');
      expect(res.body.data.id).toBeDefined();
    });

    it('should reject a transaction with missing fields', async () => {
      const res = await request(app).post('/api/transactions').send({ title: 'Bad' });
      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should reject negative amount', async () => {
      const res = await request(app).post('/api/transactions').send({
        title: 'Bad Transaction', amount: -100, type: 'expense', category: 'Food', date: '2025-03-01'
      });
      expect(res.statusCode).toBe(400);
    });
  });

  describe('DELETE /api/transactions/:id', () => {
    it('should delete an existing transaction', async () => {
      // first create one
      const created = await request(app).post('/api/transactions').send({
        title: 'To Delete', amount: 100, type: 'expense', category: 'Food', date: '2025-03-01'
      });
      const id = created.body.data.id;
      const res = await request(app).delete(`/api/transactions/${id}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });

    it('should return 404 for non-existent id', async () => {
      const res = await request(app).delete('/api/transactions/nonexistent-id-000');
      expect(res.statusCode).toBe(404);
    });
  });

});

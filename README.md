# 💰 FinTrack — Financial Data Tracker

A full-stack personal finance tracking application built with **React + TypeScript** (frontend) and **Node.js + Express** (backend). Designed for tracking income, expenses, and financial trends with interactive visualizations.

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Containerized-2496ED?logo=docker&logoColor=white)
![CI](https://img.shields.io/badge/CI-GitHub_Actions-2088FF?logo=github-actions&logoColor=white)

---

## ✨ Features

- **Dashboard Overview** — summary cards for total balance, income, expenses, and savings rate
- **Interactive Charts** — monthly cash flow area chart and expense category pie/donut chart
- **Transaction Management** — add, delete, filter, and search transactions in real time
- **Category Breakdown** — 11 financial categories with color-coded badges
- **REST API** — full CRUD backend with Express, input validation, and error handling
- **Dockerized** — frontend (Nginx) + backend containers via Docker Compose
- **CI/CD** — automated build and lint pipeline with GitHub Actions

---

## 🛠 Tech Stack

| Layer          | Technology                              |
|----------------|-----------------------------------------|
| Frontend       | React 18, TypeScript, Vite              |
| State Mgmt     | React Context API + useReducer          |
| Charts         | Recharts                                |
| Styling        | Custom CSS (design system with variables) |
| Backend        | Node.js, Express.js                     |
| Validation     | express-validator                       |
| Containerization | Docker, Docker Compose, Nginx         |
| CI/CD          | GitHub Actions                          |
| Testing        | Jest + Supertest (backend)              |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- Docker (optional, for containerized run)

---

### Run Frontend Locally

```bash
# Install dependencies
npm install

# Start dev server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build
```

---

### Run Backend Locally

```bash
cd backend

# Install dependencies
npm install

# Copy environment config
cp .env.example .env

# Start dev server with hot reload (runs on http://localhost:5000)
npm run dev

# Run tests
npm test
```

---

### Run with Docker (Full Stack)

```bash
# Build and start both frontend + backend
docker-compose up --build

# App → http://localhost
# API → http://localhost:5000
```

---

## 📡 API Reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint                      | Description              |
|--------|-------------------------------|--------------------------|
| GET    | `/transactions`               | Get all transactions     |
| GET    | `/transactions?type=income`   | Filter by type           |
| GET    | `/transactions?search=salary` | Search by keyword        |
| GET    | `/transactions/summary`       | Get financial summary    |
| GET    | `/transactions/:id`           | Get transaction by ID    |
| POST   | `/transactions`               | Create new transaction   |
| DELETE | `/transactions/:id`           | Delete a transaction     |
| GET    | `/health`                     | Health check             |

#### POST `/transactions` — Request Body

```json
{
  "title": "Monthly Salary",
  "amount": 85000,
  "type": "income",
  "category": "Salary",
  "date": "2025-03-01",
  "note": "March salary credit"
}
```

#### Valid Categories
`Salary` · `Freelance` · `Investment` · `Food` · `Transport` · `Housing` · `Healthcare` · `Entertainment` · `Shopping` · `Utilities` · `Other`

---

## 📁 Project Structure

```
financial-data-tracker/
├── src/
│   ├── components/
│   │   ├── Charts/
│   │   │   ├── TrendChart.tsx       # Monthly cash flow area chart
│   │   │   └── CategoryChart.tsx    # Expense breakdown donut chart
│   │   ├── SummaryCards.tsx         # KPI cards
│   │   ├── TransactionTable.tsx     # Filterable transaction list
│   │   └── AddTransactionModal.tsx  # Add transaction form
│   ├── context/
│   │   └── TransactionContext.tsx   # Global state (Context + useReducer)
│   ├── hooks/
│   │   └── useFinancialStats.ts     # Derived stats + memoized computations
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces
│   ├── data/
│   │   └── mockData.ts              # Seed data + category color map
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── transactionController.js
│   │   ├── middleware/
│   │   │   └── validator.js
│   │   ├── models/
│   │   │   └── transactionStore.js
│   │   ├── routes/
│   │   │   └── transactions.js
│   │   └── server.js
│   └── tests/
│       └── transactions.test.js
├── .github/
│   └── workflows/
│       └── ci.yml                   # GitHub Actions pipeline
├── Dockerfile                       # Frontend (Nginx)
├── backend/Dockerfile               # Backend (Node.js)
├── docker-compose.yml
└── nginx.conf
```

---

## 🧪 Running Tests

```bash
# Backend tests
cd backend
npm test
```

---

## 📸 Screenshots

> Dashboard with summary cards, monthly cash flow chart, expense breakdown, and transaction table.

---

## 🔮 Future Improvements

- [ ] Integrate PostgreSQL / MongoDB for persistent storage
- [ ] JWT-based authentication
- [ ] Export transactions as CSV
- [ ] Budget planning and alerts
- [ ] Mobile-responsive improvements

---

## 👤 Author

**Narasimha Rao Baddika**  
[GitHub](https://github.com/baddikanarasimha) · [LinkedIn](https://linkedin.com/in/your-profile)

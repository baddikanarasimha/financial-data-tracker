import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Transaction } from '../types';
import { mockTransactions } from '../data/mockData';

// ─── State ────────────────────────────────────────────────────────────────────

interface State {
  transactions: Transaction[];
  filter: 'all' | 'income' | 'expense';
  searchQuery: string;
}

const initialState: State = {
  transactions: mockTransactions,
  filter: 'all',
  searchQuery: '',
};

// ─── Actions ──────────────────────────────────────────────────────────────────

type Action =
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'DELETE_TRANSACTION'; payload: string }
  | { type: 'SET_FILTER'; payload: 'all' | 'income' | 'expense' }
  | { type: 'SET_SEARCH'; payload: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'DELETE_TRANSACTION':
      return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload };
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface ContextValue {
  state: State;
  dispatch: React.Dispatch<Action>;
}

const TransactionContext = createContext<ContextValue | undefined>(undefined);

export function TransactionProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <TransactionContext.Provider value={{ state, dispatch }}>
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const context = useContext(TransactionContext);
  if (!context) throw new Error('useTransactions must be used within TransactionProvider');
  return context;
}

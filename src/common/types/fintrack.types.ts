export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
  created_at: string;
}

export interface Account {
  id: number;
  user_id: number;
  name: string;
  type: 'cash' | 'bank' | 'e-wallet';
  balance: string;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
  type: 'income' | 'expense';
}

export interface Transaction {
  id: number;
  account_id: number;
  category_id: number;
  type: 'income' | 'expense' | 'transfer';
  amount: string;
  description: string;
  transaction_date: string;
  created_at: string;
}

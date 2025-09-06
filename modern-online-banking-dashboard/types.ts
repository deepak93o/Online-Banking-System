
export enum AccountType {
  SAVINGS = 'SAVINGS',
  CURRENT = 'CURRENT',
}

export enum TransactionType {
  DEPOSIT = 'DEPOSIT',
  WITHDRAWAL = 'WITHDRAWAL',
  TRANSFER = 'TRANSFER',
  BILL_PAYMENT = 'BILL_PAYMENT',
}

export enum TransactionStatus {
  SUCCESS = 'SUCCESS',
  PENDING = 'PENDING',
  FAILED = 'FAILED',
}

export interface User {
  user_id: string;
  full_name: string;
  email: string;
}

export interface Account {
  account_id: string;
  user_id: string;
  account_number: string;
  account_type: AccountType;
  balance: number;
  ifsc_code: string;
}

export interface Transaction {
  txn_id: string;
  from_account_id: string;
  to_account_id: string;
  amount: number;
  txn_type: TransactionType;
  status: TransactionStatus;
  description: string;
  timestamp: string;
}

export interface Beneficiary {
  beneficiary_id: string;
  user_id: string;
  beneficiary_name: string;
  beneficiary_account_number: string;
  bank_name: string;
  ifsc_code: string;
}

export type Page = 'dashboard' | 'transactions' | 'transfer' | 'profile';

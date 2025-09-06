
import type { User, Account, Transaction, Beneficiary } from '../types';
import { AccountType, TransactionType, TransactionStatus } from '../types';

export const mockUser: User = {
  user_id: 'user-123',
  full_name: 'Alex Doe',
  email: 'alex.doe@example.com',
};

export const mockAccounts: Account[] = [
  {
    account_id: 'acc-001',
    user_id: 'user-123',
    account_number: 'XXXX-XXXX-XX01-1234',
    account_type: AccountType.SAVINGS,
    balance: 45000.75,
    ifsc_code: 'BANK000001',
  },
  {
    account_id: 'acc-002',
    user_id: 'user-123',
    account_number: 'XXXX-XXXX-XX01-5678',
    account_type: AccountType.CURRENT,
    balance: 125000.50,
    ifsc_code: 'BANK000001',
  },
];

export const mockTransactions: Transaction[] = [
  {
    txn_id: 'txn-001',
    from_account_id: 'external',
    to_account_id: 'acc-001',
    amount: 15000.00,
    txn_type: TransactionType.DEPOSIT,
    status: TransactionStatus.SUCCESS,
    description: 'Monthly Salary',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    txn_id: 'txn-002',
    from_account_id: 'acc-001',
    to_account_id: 'beneficiary-001',
    amount: -500.00,
    txn_type: TransactionType.BILL_PAYMENT,
    status: TransactionStatus.SUCCESS,
    description: 'Electricity Bill',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    txn_id: 'txn-003',
    from_account_id: 'acc-002',
    to_account_id: 'beneficiary-002',
    amount: -2500.00,
    txn_type: TransactionType.TRANSFER,
    status: TransactionStatus.SUCCESS,
    description: 'Sent to Jane Smith',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    txn_id: 'txn-004',
    from_account_id: 'acc-001',
    to_account_id: 'self',
    amount: -1200.00,
    txn_type: TransactionType.WITHDRAWAL,
    status: TransactionStatus.SUCCESS,
    description: 'ATM Withdrawal',
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    txn_id: 'txn-005',
    from_account_id: 'external',
    to_account_id: 'acc-002',
    amount: 50000.00,
    txn_type: TransactionType.DEPOSIT,
    status: TransactionStatus.SUCCESS,
    description: 'Client Payment',
    timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    txn_id: 'txn-006',
    from_account_id: 'acc-001',
    to_account_id: 'beneficiary-003',
    amount: -850.00,
    txn_type: TransactionType.TRANSFER,
    status: TransactionStatus.FAILED,
    description: 'Transfer to John Doe',
    timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
  },
    {
    txn_id: 'txn-007',
    from_account_id: 'acc-002',
    to_account_id: 'beneficiary-004',
    amount: -15000.00,
    txn_type: TransactionType.TRANSFER,
    status: TransactionStatus.PENDING,
    description: 'Vendor Payment',
    timestamp: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const mockBeneficiaries: Beneficiary[] = [
  {
    beneficiary_id: 'beneficiary-001',
    user_id: 'user-123',
    beneficiary_name: 'City Power',
    beneficiary_account_number: '9876543210',
    bank_name: 'Utility Bank',
    ifsc_code: 'UTIL000001',
  },
  {
    beneficiary_id: 'beneficiary-002',
    user_id: 'user-123',
    beneficiary_name: 'Jane Smith',
    beneficiary_account_number: '1122334455',
    bank_name: 'Global Bank',
    ifsc_code: 'GLOB000002',
  },
  {
    beneficiary_id: 'beneficiary-003',
    user_id: 'user-123',
    beneficiary_name: 'John Doe',
    beneficiary_account_number: '5566778899',
    bank_name: 'National Bank',
    ifsc_code: 'NATB000003',
  },
];

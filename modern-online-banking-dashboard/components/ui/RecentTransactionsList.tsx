
import React from 'react';
import type { Transaction } from '../../types';
import { TransactionType, TransactionStatus } from '../../types';
import { ArrowDownLeftIcon, ArrowUpRightIcon, BillIcon, WithdrawalIcon } from './Icons';

interface RecentTransactionsListProps {
  transactions: Transaction[];
}

const TransactionIcon: React.FC<{ type: TransactionType }> = ({ type }) => {
  switch (type) {
    case TransactionType.DEPOSIT:
      return <ArrowDownLeftIcon className="text-brand-green" />;
    case TransactionType.TRANSFER:
      return <ArrowUpRightIcon className="text-brand-red" />;
    case TransactionType.BILL_PAYMENT:
        return <BillIcon className="text-yellow-400" />;
    case TransactionType.WITHDRAWAL:
        return <WithdrawalIcon className="text-brand-red" />;
    default:
      return null;
  }
};

const formatCurrency = (amount: number) => {
    const isNegative = amount < 0;
    const formatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Math.abs(amount));
    return isNegative ? `-${formatted}` : `+${formatted}`;
};

const RecentTransactionsList: React.FC<RecentTransactionsListProps> = ({ transactions }) => {
  return (
    <div className="bg-brand-secondary border border-brand-border rounded-lg shadow-lg">
      <ul className="divide-y divide-brand-border">
        {transactions.map((tx) => (
          <li key={tx.txn_id} className="p-4 flex items-center justify-between hover:bg-brand-border/50 transition-colors">
            <div className="flex items-center">
              <div className="p-3 bg-brand-primary rounded-full border border-brand-border">
                <TransactionIcon type={tx.txn_type} />
              </div>
              <div className="ml-4">
                <p className="font-semibold text-brand-text">{tx.description}</p>
                <p className="text-sm text-brand-text-secondary">{new Date(tx.timestamp).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`font-bold ${tx.amount > 0 ? 'text-brand-green' : 'text-brand-red'}`}>
                {formatCurrency(tx.amount)}
              </p>
               <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                    tx.status === TransactionStatus.SUCCESS ? 'bg-green-900/50 text-green-300' : 
                    tx.status === TransactionStatus.PENDING ? 'bg-yellow-900/50 text-yellow-300' : 'bg-red-900/50 text-red-300'
                }`}>
                    {tx.status}
                </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentTransactionsList;

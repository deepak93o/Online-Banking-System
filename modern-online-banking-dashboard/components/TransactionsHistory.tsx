
import React from 'react';
import { mockTransactions } from '../data/mockData';
import type { Transaction } from '../types';
import { TransactionStatus, TransactionType } from '../types';
import { DownloadIcon, FilterIcon, ArrowDownLeftIcon, ArrowUpRightIcon, BillIcon, WithdrawalIcon } from './ui/Icons';

const TransactionRow: React.FC<{ tx: Transaction }> = ({ tx }) => {
    const formatCurrency = (amount: number) => {
        const isNegative = amount < 0;
        const formatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Math.abs(amount));
        return isNegative ? `${formatted}` : `${formatted}`;
    };

    const TransactionTypeIcon: React.FC<{ type: TransactionType }> = ({ type }) => {
        switch (type) {
          case TransactionType.DEPOSIT:
            return <ArrowDownLeftIcon className="text-brand-green w-5 h-5" />;
          case TransactionType.TRANSFER:
            return <ArrowUpRightIcon className="text-brand-red w-5 h-5" />;
          case TransactionType.BILL_PAYMENT:
              return <BillIcon className="text-yellow-400 w-5 h-5" />;
          case TransactionType.WITHDRAWAL:
              return <WithdrawalIcon className="text-brand-red w-5 h-5" />;
          default:
            return null;
        }
    };

    return (
        <tr className="border-b border-brand-border hover:bg-brand-secondary/50">
            <td className="p-4">
                <div className="flex items-center">
                    <TransactionTypeIcon type={tx.txn_type} />
                    <span className="ml-3 font-medium">{tx.description}</span>
                </div>
            </td>
            <td className="p-4 text-brand-text-secondary">{tx.txn_id.slice(-8)}</td>
            <td className="p-4 text-brand-text-secondary">{tx.txn_type.replace('_', ' ')}</td>
            <td className="p-4 text-right font-mono ${tx.amount > 0 ? 'text-brand-green' : 'text-brand-text'}">
                {tx.amount > 0 ? '+' : '-'} {formatCurrency(tx.amount)}
            </td>
            <td className="p-4 text-center">
                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    tx.status === TransactionStatus.SUCCESS ? 'bg-green-900/50 text-green-300' : 
                    tx.status === TransactionStatus.PENDING ? 'bg-yellow-900/50 text-yellow-300' : 'bg-red-900/50 text-red-300'
                }`}>
                    {tx.status}
                </span>
            </td>
            <td className="p-4 text-brand-text-secondary">{new Date(tx.timestamp).toLocaleDateString()}</td>
        </tr>
    );
};


const TransactionsHistory: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Transaction History</h1>
          <p className="text-brand-text-secondary mt-1">View and filter all your past transactions.</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-brand-secondary border border-brand-border rounded-lg text-brand-text hover:bg-brand-border transition-colors">
            <FilterIcon className="w-4 h-4 mr-2" />
            Filter
          </button>
          <button className="flex items-center px-4 py-2 bg-brand-accent hover:bg-brand-accent-hover rounded-lg text-white transition-colors">
            <DownloadIcon className="w-4 h-4 mr-2" />
            Download PDF
          </button>
        </div>
      </div>

      <div className="bg-brand-secondary border border-brand-border rounded-lg shadow-lg overflow-hidden">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-brand-secondary border-b border-brand-border">
            <tr>
              <th className="p-4 font-semibold">Description</th>
              <th className="p-4 font-semibold">Transaction ID</th>
              <th className="p-4 font-semibold">Type</th>
              <th className="p-4 font-semibold text-right">Amount</th>
              <th className="p-4 font-semibold text-center">Status</th>
              <th className="p-4 font-semibold">Date</th>
            </tr>
          </thead>
          <tbody>
            {mockTransactions.map((tx) => (
              <TransactionRow key={tx.txn_id} tx={tx} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsHistory;

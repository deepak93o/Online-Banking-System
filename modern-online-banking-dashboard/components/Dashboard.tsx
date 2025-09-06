
import React from 'react';
import { mockAccounts, mockTransactions } from '../data/mockData';
import AccountCard from './ui/AccountCard';
import QuickActions from './ui/QuickActions';
import RecentTransactionsList from './ui/RecentTransactionsList';
import type { Page } from '../types';

interface DashboardProps {
    setPage: (page: Page) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setPage }) => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Welcome Back, Alex!</h1>
        <p className="text-brand-text-secondary mt-1">Here's your financial overview for today.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {mockAccounts.map((account, index) => (
          <AccountCard key={account.account_id} account={account} index={index} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <QuickActions setPage={setPage} />
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-white mb-4">Recent Transactions</h2>
        <RecentTransactionsList transactions={mockTransactions.slice(0, 5)} />
      </div>
    </div>
  );
};

export default Dashboard;

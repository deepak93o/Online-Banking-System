
import React, { useState } from 'react';
import type { Account } from '../../types';
import { CopyIcon, EyeIcon, EyeOffIcon } from './Icons';

interface AccountCardProps {
  account: Account;
  index: number;
}

const AccountCard: React.FC<AccountCardProps> = ({ account }) => {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [copied, setCopied] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };
    
  const handleCopy = () => {
    navigator.clipboard.writeText(account.account_number.replace(/X/g, '1'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-brand-secondary rounded-xl p-6 shadow-lg border border-brand-border transform hover:-translate-y-1 transition-transform duration-300">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-brand-text-secondary">{account.account_type.replace('_', ' ')} Account</p>
          <div className="flex items-center mt-1">
            <p className="text-lg font-medium text-brand-text">{account.account_number}</p>
            <button onClick={handleCopy} className="ml-2 text-brand-text-secondary hover:text-brand-accent transition-colors">
              <CopyIcon className="w-4 h-4" />
            </button>
            {copied && <span className="text-xs text-brand-green ml-2">Copied!</span>}
          </div>
        </div>
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${account.account_type === 'SAVINGS' ? 'bg-blue-900/50 text-blue-300' : 'bg-green-900/50 text-green-300'}`}>
          {account.account_type}
        </span>
      </div>
      <div className="mt-6">
        <p className="text-sm text-brand-text-secondary">Total Balance</p>
        <div className="flex items-center mt-1">
           <p className="text-3xl font-bold text-white">
            {balanceVisible ? formatCurrency(account.balance) : '∗∗∗∗∗∗∗∗'}
           </p>
           <button onClick={() => setBalanceVisible(!balanceVisible)} className="ml-4 text-brand-text-secondary hover:text-brand-text transition-colors">
            {balanceVisible ? <EyeOffIcon /> : <EyeIcon />}
           </button>
        </div>
      </div>
    </div>
  );
};

export default AccountCard;


import React, { useState } from 'react';
import { mockAccounts, mockBeneficiaries } from '../data/mockData';
import { ArrowRightIcon } from './ui/Icons';

const Transfer: React.FC = () => {
  const [fromAccount, setFromAccount] = useState(mockAccounts[0].account_id);
  const [toBeneficiary, setToBeneficiary] = useState(mockBeneficiaries[0].beneficiary_id);
  const [amount, setAmount] = useState('');
  const [remarks, setRemarks] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (parseFloat(amount) > 0) {
      setShowConfirmation(true);
    }
  };
    
  const selectedFromAccount = mockAccounts.find(acc => acc.account_id === fromAccount);
  const selectedBeneficiary = mockBeneficiaries.find(ben => ben.beneficiary_id === toBeneficiary);

  if (showConfirmation) {
      return (
        <div className="max-w-2xl mx-auto bg-brand-secondary p-8 rounded-lg border border-brand-border">
            <h1 className="text-3xl font-bold text-white mb-2">Confirm Transfer</h1>
            <p className="text-brand-text-secondary mb-6">Please review the details below before confirming.</p>
            
            <div className="space-y-4 text-brand-text">
                <div className="flex justify-between items-center bg-brand-primary p-3 rounded-lg">
                    <span className="text-brand-text-secondary">From Account</span>
                    <span className="font-semibold">{selectedFromAccount?.account_number}</span>
                </div>
                 <div className="flex justify-between items-center bg-brand-primary p-3 rounded-lg">
                    <span className="text-brand-text-secondary">To Beneficiary</span>
                    <span className="font-semibold">{selectedBeneficiary?.beneficiary_name}</span>
                </div>
                 <div className="flex justify-between items-center bg-brand-primary p-3 rounded-lg">
                    <span className="text-brand-text-secondary">Amount</span>
                    <span className="font-bold text-2xl text-brand-accent">${parseFloat(amount).toFixed(2)}</span>
                </div>
                 <div className="flex justify-between items-center bg-brand-primary p-3 rounded-lg">
                    <span className="text-brand-text-secondary">Remarks</span>
                    <span className="font-semibold">{remarks || 'N/A'}</span>
                </div>
            </div>

            <div className="mt-8 flex justify-end space-x-4">
                <button onClick={() => setShowConfirmation(false)} className="px-6 py-2 bg-brand-secondary border border-brand-border rounded-lg text-brand-text hover:bg-brand-border transition-colors">
                    Back
                </button>
                <button onClick={() => alert('Transfer Confirmed! (This is a demo)')} className="px-6 py-2 bg-brand-accent hover:bg-brand-accent-hover rounded-lg text-white font-semibold transition-colors">
                    Confirm & Send
                </button>
            </div>
        </div>
      );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-white">Transfer Money</h1>
      <p className="text-brand-text-secondary mt-1 mb-8">Securely send money to your beneficiaries.</p>
      
      <form onSubmit={handleTransfer} className="bg-brand-secondary p-8 rounded-lg border border-brand-border space-y-6">
        <div>
          <label htmlFor="fromAccount" className="block text-sm font-medium text-brand-text-secondary mb-2">From Account</label>
          <select id="fromAccount" value={fromAccount} onChange={(e) => setFromAccount(e.target.value)} className="w-full bg-brand-primary border border-brand-border rounded-lg p-3 text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-accent">
            {mockAccounts.map(acc => (
              <option key={acc.account_id} value={acc.account_id}>
                {acc.account_type} - {acc.account_number} (Balance: ${acc.balance.toFixed(2)})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="toBeneficiary" className="block text-sm font-medium text-brand-text-secondary mb-2">To Beneficiary</label>
          <select id="toBeneficiary" value={toBeneficiary} onChange={(e) => setToBeneficiary(e.target.value)} className="w-full bg-brand-primary border border-brand-border rounded-lg p-3 text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-accent">
            {mockBeneficiaries.map(ben => (
              <option key={ben.beneficiary_id} value={ben.beneficiary_id}>
                {ben.beneficiary_name} - {ben.beneficiary_account_number}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-brand-text-secondary mb-2">Amount</label>
          <div className="relative">
             <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-brand-text-secondary">$</span>
             <input type="number" id="amount" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" required className="w-full bg-brand-primary border border-brand-border rounded-lg p-3 pl-7 text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-accent" />
          </div>
        </div>

        <div>
          <label htmlFor="remarks" className="block text-sm font-medium text-brand-text-secondary mb-2">Remarks (Optional)</label>
          <input type="text" id="remarks" value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder="e.g., Monthly rent" className="w-full bg-brand-primary border border-brand-border rounded-lg p-3 text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-accent" />
        </div>
        
        <button type="submit" className="w-full flex items-center justify-center p-3 bg-brand-accent hover:bg-brand-accent-hover rounded-lg text-white font-semibold text-lg transition-colors">
          Proceed to Confirmation <ArrowRightIcon className="ml-2" />
        </button>
      </form>
    </div>
  );
};

export default Transfer;

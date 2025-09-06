
import React from 'react';
import { TransferIcon, BillIcon, StatementIcon, PlusIcon } from './Icons';
import type { Page } from '../../types';

interface QuickActionsProps {
    setPage: (page: Page) => void;
}

const ActionButton: React.FC<{
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}> = ({ icon, label, onClick }) => (
  <button
    onClick={onClick}
    className="flex flex-col items-center justify-center p-4 bg-brand-secondary border border-brand-border rounded-lg text-center text-brand-text hover:bg-brand-border hover:text-white transition-all duration-200"
  >
    <div className="p-3 bg-brand-primary rounded-full mb-3 border border-brand-border">
      {icon}
    </div>
    <span className="font-medium text-sm">{label}</span>
  </button>
);

const QuickActions: React.FC<QuickActionsProps> = ({ setPage }) => {
  return (
    <>
      <ActionButton
        icon={<TransferIcon />}
        label="Transfer Money"
        onClick={() => setPage('transfer')}
      />
      <ActionButton
        icon={<BillIcon />}
        label="Pay Bills"
        onClick={() => { /* Placeholder */ }}
      />
      <ActionButton
        icon={<StatementIcon />}
        label="e-Statement"
        onClick={() => setPage('transactions')}
      />
      <ActionButton
        icon={<PlusIcon />}
        label="Add Account"
        onClick={() => { /* Placeholder */ }}
      />
    </>
  );
};

export default QuickActions;

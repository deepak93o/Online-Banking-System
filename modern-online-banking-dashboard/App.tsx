
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TransactionsHistory from './components/TransactionsHistory';
import Transfer from './components/Transfer';
import { mockUser } from './data/mockData';
import type { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard setPage={setCurrentPage} />;
      case 'transactions':
        return <TransactionsHistory />;
      case 'transfer':
        return <Transfer />;
      default:
        return <Dashboard setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="flex h-screen bg-brand-primary font-sans">
      <Sidebar currentPage={currentPage} setPage={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={mockUser} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-brand-primary p-6 md:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;

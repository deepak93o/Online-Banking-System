
import React from 'react';
import type { Page } from '../types';
import { DashboardIcon, TransactionsIcon, TransferIcon, UserIcon, SettingsIcon, LogoutIcon } from './ui/Icons';

interface SidebarProps {
  currentPage: Page;
  setPage: (page: Page) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <li
    className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-all duration-200 ${
      isActive ? 'bg-brand-accent text-white' : 'text-brand-text-secondary hover:bg-brand-secondary hover:text-brand-text'
    }`}
    onClick={onClick}
  >
    {icon}
    <span className="ml-4 font-medium">{label}</span>
  </li>
);

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setPage }) => {
  return (
    <nav className="w-64 bg-brand-secondary h-full p-4 flex-col justify-between hidden md:flex border-r border-brand-border">
      <div>
        <div className="flex items-center mb-10 p-2">
           <svg className="w-8 h-8 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01"></path></svg>
           <h1 className="text-xl font-bold text-white ml-2">Bank Inc.</h1>
        </div>
        <ul>
          <NavItem
            icon={<DashboardIcon />}
            label="Dashboard"
            isActive={currentPage === 'dashboard'}
            onClick={() => setPage('dashboard')}
          />
          <NavItem
            icon={<TransactionsIcon />}
            label="Transactions"
            isActive={currentPage === 'transactions'}
            onClick={() => setPage('transactions')}
          />
          <NavItem
            icon={<TransferIcon />}
            label="Transfer"
            isActive={currentPage === 'transfer'}
            onClick={() => setPage('transfer')}
          />
        </ul>
      </div>
       <div>
        <ul>
           <NavItem
            icon={<SettingsIcon />}
            label="Settings"
            isActive={currentPage === 'profile'}
            onClick={() => setPage('profile')}
          />
           <NavItem
            icon={<LogoutIcon />}
            label="Logout"
            isActive={false}
            onClick={() => { /* Handle logout */ }}
          />
        </ul>
      </div>
    </nav>
  );
};

export default Sidebar;


import React from 'react';
import type { User } from '../types';
import { BellIcon, SearchIcon, UserCircleIcon } from './ui/Icons';

interface HeaderProps {
  user: User;
}

const Header: React.FC<HeaderProps> = ({ user }) => {
  return (
    <header className="bg-brand-secondary p-4 flex items-center justify-between border-b border-brand-border">
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <SearchIcon />
          </span>
          <input
            type="text"
            placeholder="Search transactions, beneficiaries..."
            className="w-full bg-brand-primary border border-brand-border rounded-lg py-2 pl-10 pr-4 text-brand-text placeholder-brand-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-accent"
          />
        </div>
      </div>
      <div className="flex items-center space-x-6 ml-6">
        <button className="text-brand-text-secondary hover:text-brand-text transition-colors">
          <BellIcon />
        </button>
        <div className="flex items-center">
          <UserCircleIcon className="w-10 h-10 text-brand-text-secondary"/>
          <div className="ml-3 hidden md:block">
            <p className="font-semibold text-brand-text">{user.full_name}</p>
            <p className="text-sm text-brand-text-secondary">{user.email}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

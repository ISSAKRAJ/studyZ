
import React from 'react';
import { SparklesIcon, BookOpenIcon } from './icons/Icons';

interface HeaderProps {
  isPremium: boolean;
  onUpgradeClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isPremium, onUpgradeClick }) => {
  return (
    <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 sticky top-0 z-10">
      <div className="flex items-center space-x-2">
        <BookOpenIcon className="w-8 h-8 text-blue-500" />
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Study Z</h1>
      </div>
      <div>
        {isPremium ? (
          <div className="flex items-center space-x-2 px-3 py-1.5 bg-yellow-400 text-yellow-900 rounded-full font-semibold text-sm">
            <SparklesIcon className="w-4 h-4" />
            <span>Premium</span>
          </div>
        ) : (
          <button
            onClick={onUpgradeClick}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg font-semibold text-sm hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-md"
          >
            <SparklesIcon className="w-4 h-4" />
            <span>Upgrade</span>
          </button>
        )}
      </div>
    </header>
  );
};

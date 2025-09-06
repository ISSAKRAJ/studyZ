
import React from 'react';
import { BrainCircuitIcon } from './icons/Icons';

export const LoadingIndicator: React.FC = () => {
  return (
    <div className="flex items-start gap-4">
      <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center flex-shrink-0">
         <BrainCircuitIcon className="w-5 h-5 text-white" />
      </div>
      <div className="px-4 py-3 rounded-2xl bg-gray-200 dark:bg-gray-700 rounded-bl-none">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};


import React from 'react';
import { SparklesIcon, XMarkIcon, CheckCircleIcon } from './icons/Icons';

interface PremiumModalProps {
  onClose: () => void;
  onUpgrade: () => void;
}

export const PremiumModal: React.FC<PremiumModalProps> = ({ onClose, onUpgrade }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full transform transition-all scale-100 opacity-100">
        <div className="relative p-8 text-center">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
             <XMarkIcon className="w-6 h-6" />
          </button>
          
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-yellow-300 to-amber-500 mb-6 shadow-lg">
             <SparklesIcon className="h-8 w-8 text-white" />
          </div>

          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Unlock Premium Features</h3>
          <p className="mt-4 text-gray-600 dark:text-gray-300">
            Supercharge your learning by uploading images and PDFs of your doubts. Get precise solutions instantly.
          </p>

          <ul className="mt-6 text-left space-y-3 text-gray-700 dark:text-gray-200">
            <li className="flex items-center">
              <CheckCircleIcon className="w-5 h-5 text-green-500 mr-3" />
              Upload Photos of Questions
            </li>
            <li className="flex items-center">
              <CheckCircleIcon className="w-5 h-5 text-green-500 mr-3" />
              Upload PDF Documents
            </li>
             <li className="flex items-center">
              <CheckCircleIcon className="w-5 h-5 text-green-500 mr-3" />
              Priority AI Support
            </li>
          </ul>

          <div className="mt-8">
            <button 
              onClick={onUpgrade}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Upgrade Now for ₹50 / month
            </button>
            <button onClick={onClose} className="mt-4 w-full text-gray-600 dark:text-gray-400 font-semibold hover:text-gray-800 dark:hover:text-white transition-colors">
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

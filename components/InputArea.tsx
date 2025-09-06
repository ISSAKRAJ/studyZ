
import React, { useState, useRef } from 'react';
import type { UploadedFile } from '../types';
import { SendIcon, PaperclipIcon } from './icons/Icons';

interface InputAreaProps {
  onSendMessage: (prompt: string, file: UploadedFile | null) => void;
  isPremium: boolean;
  onPremiumFeatureClick: () => void;
  disabled: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onSendMessage, isPremium, onPremiumFeatureClick, disabled }) => {
  const [prompt, setPrompt] = useState('');
  const [file, setFile] = useState<UploadedFile | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (!isPremium) {
        onPremiumFeatureClick();
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const arrayBuffer = reader.result as ArrayBuffer;
        const base64String = btoa(new Uint8Array(arrayBuffer).reduce((data, byte) => data + String.fromCharCode(byte), ''));
        setFile({
          name: selectedFile.name,
          mimeType: selectedFile.type,
          data: arrayBuffer,
          base64: base64String,
        });
      };
      reader.readAsArrayBuffer(selectedFile);
    }
  };

  const handleSend = () => {
    if (disabled || (!prompt.trim() && !file)) return;
    onSendMessage(prompt.trim(), file);
    setPrompt('');
    setFile(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const removeFile = () => {
    setFile(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  return (
    <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
      <div className="relative bg-gray-100 dark:bg-gray-700 rounded-lg">
        {file && (
            <div className="px-3 pt-3">
              <div className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium px-3 py-1.5 rounded-full inline-flex items-center">
                <span>{file.name}</span>
                <button onClick={removeFile} className="ml-2 text-blue-500 hover:text-blue-700 dark:hover:text-blue-300">
                  &times;
                </button>
              </div>
            </div>
        )}
        <div className="flex items-center p-2">
            <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 rounded-full transition-colors"
            aria-label="Attach file"
            >
            <PaperclipIcon className="w-6 h-6" />
            </button>
            <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/*,.pdf"
            />
            <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask an engineering question..."
            className="flex-1 bg-transparent p-2 text-gray-800 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none resize-none"
            rows={1}
            disabled={disabled}
            />
            <button
            onClick={handleSend}
            disabled={disabled || (!prompt.trim() && !file)}
            className="p-2 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed enabled:bg-blue-500 enabled:hover:bg-blue-600 text-white"
            aria-label="Send message"
            >
            <SendIcon className="w-6 h-6" />
            </button>
        </div>
      </div>
    </div>
  );
};

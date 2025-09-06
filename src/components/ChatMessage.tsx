
import React from 'react';
import type { Message } from '../types';
import { Sender } from '../types';
import { UserIcon, BrainCircuitIcon } from './icons/Icons';
import { marked } from 'marked';

interface ChatMessageProps {
  message: Message;
}

// Basic markdown parsing to render formatted text
const renderMarkdown = (text: string) => {
    const html = marked.parse(text, { breaks: true, gfm: true, async: false });
    return { __html: html as string };
};

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === Sender.USER;

  return (
    <div className={`flex items-start gap-4 ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center flex-shrink-0">
          <BrainCircuitIcon className="w-5 h-5 text-white" />
        </div>
      )}
      <div className={`flex flex-col max-w-lg ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`px-4 py-3 rounded-2xl ${
            isUser
              ? 'bg-blue-500 text-white rounded-br-none'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none'
          }`}
        >
          {message.file && (
            <div className="mb-2">
                {message.file.type.startsWith('image/') ? (
                    <img src={message.file.url} alt="user upload" className="max-w-xs max-h-48 rounded-lg" />
                ) : (
                    <div className="p-2 bg-gray-100 dark:bg-gray-600 rounded-md text-sm">
                        File: {message.file.type} (preview not available)
                    </div>
                )}
            </div>
          )}
          {message.text && (
             <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={renderMarkdown(message.text)} />
          )}
        </div>
      </div>
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center flex-shrink-0">
          <UserIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </div>
      )}
    </div>
  );
};

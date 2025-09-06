
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ChatWindow } from './components/ChatWindow';
import { InputArea } from './components/InputArea';
import { PremiumModal } from './components/PremiumModal';
import type { Message, UploadedFile } from './types';
import { Sender } from './types';
import { generateTextOnlyContent, generateMultiModalContent } from './services/geminiService';

export default function App() {
  const [isPremium, setIsPremium] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial-ai-message',
      sender: Sender.AI,
      text: "Welcome to Study Z! How can I help you with your engineering or research questions today?",
    },
  ]);

  const handleSendMessage = useCallback(async (prompt: string, file: UploadedFile | null) => {
    if (!prompt && !file) return;
    setIsLoading(true);

    const userMessageId = `user-${Date.now()}`;
    const userMessage: Message = {
      id: userMessageId,
      sender: Sender.USER,
      text: prompt,
      file: file ? { url: URL.createObjectURL(new Blob([file.data])), type: file.mimeType } : undefined,
    };
    setMessages(prev => [...prev, userMessage]);

    try {
      let responseText: string;
      if (file && isPremium) {
        responseText = await generateMultiModalContent(prompt, file);
      } else {
        responseText = await generateTextOnlyContent(prompt);
      }
      
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        sender: Sender.AI,
        text: responseText,
      };
      setMessages(prev => [...prev, aiMessage]);

    } catch (error) {
      console.error("Error generating content:", error);
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        sender: Sender.AI,
        text: "Sorry, I encountered an error while processing your request. Please check your API key and try again.",
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isPremium]);

  const handleUpgrade = () => {
    setIsPremium(true);
    setIsModalOpen(false);
    const upgradeMessage: Message = {
      id: `upgrade-${Date.now()}`,
      sender: Sender.AI,
      text: "Thank you for upgrading to Premium! You can now upload images and PDFs to solve your doubts.",
    };
    setMessages(prev => [...prev, upgradeMessage]);
  };
  
  return (
    <div className="flex flex-col h-screen font-sans bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 max-w-3xl mx-auto border-x border-gray-200 dark:border-gray-700">
      <Header isPremium={isPremium} onUpgradeClick={() => setIsModalOpen(true)} />
      <ChatWindow messages={messages} isLoading={isLoading} />
      <InputArea onSendMessage={handleSendMessage} isPremium={isPremium} onPremiumFeatureClick={() => setIsModalOpen(true)} disabled={isLoading} />
      {isModalOpen && (
        <PremiumModal 
          onClose={() => setIsModalOpen(false)} 
          onUpgrade={handleUpgrade}
        />
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Zap, Clock, Send, CheckCircle, User } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { timeAgo, getDifficultyColor, getStatusColor } from '../lib/utils';
import type { ChatMessage } from '../types';

export function DoubtDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { doubts, user, claimDoubt, resolveDoubt } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');

  const doubt = doubts.find(d => d.id === id);
  if (!doubt) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-400">Doubt not found</p>
        <Link to="/doubts" className="text-brand-400 hover:text-brand-300 mt-2 inline-block">Back to Doubts</Link>
      </div>
    );
  }

  const isSeeker = user?.id === doubt.seekerId;
  const isSolver = user?.id === doubt.claimedBy;
  const canClaim = doubt.status === 'open' && !isSeeker;
  const canResolve = doubt.status === 'claimed' && isSeeker;
  const showChat = doubt.status === 'claimed' && (isSeeker || isSolver);

  const handleSend = () => {
    if (!newMessage.trim() || !user) return;
    const msg: ChatMessage = {
      id: `msg-${Date.now()}`,
      doubtId: doubt.id,
      senderId: user.id,
      senderName: user.name,
      text: newMessage,
      timestamp: new Date().toISOString(),
      type: 'text',
    };
    setMessages(prev => [...prev, msg]);
    setNewMessage('');
  };

  const handleClaim = () => {
    claimDoubt(doubt.id);
  };

  const handleResolve = () => {
    resolveDoubt(doubt.id);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <button onClick={() => navigate('/doubts')} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 text-sm">
        <ArrowLeft className="w-4 h-4" /> Back to Doubts
      </button>

      <Card className="p-6 mb-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium ${getStatusColor(doubt.status)}`}>
                {doubt.status}
              </span>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium ${getDifficultyColor(doubt.difficulty)}`}>
                {doubt.difficulty}
              </span>
              <Badge variant="info">{doubt.subject}</Badge>
            </div>
            <h1 className="text-xl font-bold text-white mb-2">{doubt.title}</h1>
            <p className="text-gray-400 text-sm leading-relaxed">{doubt.description}</p>
          </div>
          <div className="flex items-center gap-1.5 px-4 py-2 bg-zfuel-500/10 border border-zfuel-500/20 rounded-xl shrink-0">
            <Zap className="w-4 h-4 text-zfuel-400" />
            <span className="text-lg font-bold text-zfuel-400">{doubt.bounty}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-gray-800">
          <Avatar name={doubt.seekerName} size="sm" />
          <div>
            <p className="text-sm font-medium text-white">{doubt.seekerName}</p>
            <p className="text-xs text-gray-500">{doubt.college} - {doubt.branch}</p>
          </div>
          <span className="text-xs text-gray-500 ml-auto flex items-center gap-1">
            <Clock className="w-3 h-3" /> {timeAgo(doubt.createdAt)}
          </span>
        </div>

        {doubt.tags.length > 0 && (
          <div className="flex gap-1.5 mt-4">
            {doubt.tags.map(tag => (
              <span key={tag} className="px-2 py-0.5 bg-gray-800/50 text-gray-400 rounded text-xs">#{tag}</span>
            ))}
          </div>
        )}
      </Card>

      {/* Action Buttons */}
      {canClaim && (
        <Card className="p-6 mb-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-white mb-2">Can you solve this?</h3>
            <p className="text-sm text-gray-400 mb-4">Claim this doubt and earn {doubt.bounty} Z-Fuel + Z-Rep for solving it.</p>
            <Button onClick={handleClaim} size="lg">
              <Zap className="w-4 h-4" /> Claim This Doubt
            </Button>
          </div>
        </Card>
      )}

      {doubt.status === 'resolved' && (
        <Card className="p-6 mb-6 border-green-500/20 bg-green-500/5">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-green-400" />
            <div>
              <p className="text-sm font-medium text-green-400">Doubt Resolved</p>
              <p className="text-xs text-gray-400">
                Solved by {doubt.claimedByName} {doubt.resolvedAt && `- ${timeAgo(doubt.resolvedAt)}`}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Chat */}
      {showChat && (
        <Card className="overflow-hidden">
          <div className="p-4 border-b border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-white">
                {isSeeker ? `Solving: ${doubt.claimedByName}` : `Seeker: ${doubt.seekerName}`}
              </span>
            </div>
            {canResolve && (
              <Button onClick={handleResolve} size="sm" variant="zfuel">
                <CheckCircle className="w-3.5 h-3.5" /> Mark Resolved
              </Button>
            )}
          </div>
          <div className="h-64 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500 text-sm">Start the conversation. This chat is encrypted and private.</p>
                <p className="text-gray-600 text-xs mt-1">Chat self-destructs when doubt is resolved.</p>
              </div>
            )}
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.senderId === user?.id ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                  msg.senderId === user?.id
                    ? 'bg-brand-600 text-white rounded-br-sm'
                    : 'bg-gray-800 text-gray-200 rounded-bl-sm'
                }`}>
                  <p>{msg.text}</p>
                  <p className={`text-xs mt-1 ${msg.senderId === user?.id ? 'text-brand-200' : 'text-gray-500'}`}>
                    {timeAgo(msg.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-800">
            <div className="flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={e => setNewMessage(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50"
              />
              <Button onClick={handleSend} disabled={!newMessage.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

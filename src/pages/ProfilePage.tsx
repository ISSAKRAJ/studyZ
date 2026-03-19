import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Zap, Star, Trophy, CheckCircle, Share2, Copy, ExternalLink, Calendar, BookOpen, Award, TrendingUp } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { timeAgo } from '../lib/utils';

export function ProfilePage() {
  const { user, transactions, doubts } = useApp();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'activity' | 'doubts' | 'zfuel'>('activity');

  if (!user) return null;

  const shareUrl = `studz.in/u/${user.id}`;
  const myDoubts = doubts.filter(d => d.seekerId === user.id || d.claimedBy === user.id);
  const solvedDoubts = doubts.filter(d => d.claimedBy === user.id && d.status === 'resolved');

  const handleCopy = () => {
    navigator.clipboard.writeText(`https://${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <Card className="p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <Avatar name={user.name} size="xl" isPioneer={user.isPioneer} isElite={user.isElite} />
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-display font-bold text-white">{user.name}</h1>
              {user.isPioneer && <Badge variant="info">Z-Pioneer</Badge>}
              {user.isElite && <Badge variant="zfuel">Z-Elite</Badge>}
              {user.verificationStatus === 'verified' && (
                <span className="flex items-center gap-1 text-green-400 text-xs">
                  <CheckCircle className="w-3.5 h-3.5" /> Verified
                </span>
              )}
            </div>
            <p className="text-gray-400 text-sm">{user.college} - {user.branch}</p>
            <p className="text-gray-500 text-xs mt-1">Roll: {user.rollNumber} | Graduating: {user.graduationYear}</p>
            
            <div className="flex flex-wrap gap-1.5 mt-3">
              {user.subjects.map(s => (
                <span key={s} className="px-2 py-0.5 bg-brand-500/10 text-brand-400 rounded-full text-xs border border-brand-500/20">{s}</span>
              ))}
            </div>

            {/* Share Link */}
            <div className="flex items-center gap-2 mt-4">
              <div className="flex-1 flex items-center gap-2 px-3 py-2 bg-gray-800/50 border border-gray-700 rounded-lg">
                <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
                <span className="text-sm text-gray-400 truncate">{shareUrl}</span>
              </div>
              <Button onClick={handleCopy} variant="secondary" size="sm">
                {copied ? <CheckCircle className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy'}
              </Button>
              <Button variant="ghost" size="sm">
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <Card className="p-4 text-center">
          <Zap className="w-5 h-5 text-zfuel-400 mx-auto mb-1" />
          <p className="text-xl font-bold text-white">{user.zFuel}</p>
          <p className="text-xs text-gray-500">Z-Fuel</p>
        </Card>
        <Card className="p-4 text-center">
          <Star className="w-5 h-5 text-zrep-400 mx-auto mb-1" />
          <p className="text-xl font-bold text-white">{user.zRep}</p>
          <p className="text-xs text-gray-500">Z-Rep</p>
        </Card>
        <Card className="p-4 text-center">
          <TrendingUp className="w-5 h-5 text-brand-400 mx-auto mb-1" />
          <p className="text-xl font-bold text-white">#{user.zRank}</p>
          <p className="text-xs text-gray-500">Z-Rank</p>
        </Card>
        <Card className="p-4 text-center">
          <BookOpen className="w-5 h-5 text-purple-400 mx-auto mb-1" />
          <p className="text-xl font-bold text-white">{user.totalDoubtsSolved}</p>
          <p className="text-xs text-gray-500">Solved</p>
        </Card>
        <Card className="p-4 text-center">
          <Trophy className="w-5 h-5 text-amber-400 mx-auto mb-1" />
          <p className="text-xl font-bold text-white">{user.contestsParticipated}</p>
          <p className="text-xs text-gray-500">Contests</p>
        </Card>
      </div>

      {/* Z-Rank Progress */}
      <Card className="p-6 mb-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-brand-400" />
          Z-Rank Progress
        </h2>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Contest Score (50%)</span>
              <span className="text-sm font-medium text-white">4,200</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div className="bg-brand-500 h-2 rounded-full" style={{ width: '42%' }} />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Solving Rating (30%)</span>
              <span className="text-sm font-medium text-white">4.6/5.0</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div className="bg-zrep-500 h-2 rounded-full" style={{ width: '92%' }} />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Collaboration Score (20%)</span>
              <span className="text-sm font-medium text-white">78/100</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{ width: '78%' }} />
            </div>
          </div>
          <div className="pt-2 border-t border-gray-800 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-300">Top {100 - user.zRankPercentile}% overall</span>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <Calendar className="w-3 h-3" /> Decay: 2%/week of inactivity
            </span>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="flex border-b border-gray-800 mb-6">
        {(['activity', 'doubts', 'zfuel'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab
                ? 'text-brand-400 border-brand-400'
                : 'text-gray-400 border-transparent hover:text-gray-300'
            }`}
          >
            {tab === 'activity' && 'Activity'}
            {tab === 'doubts' && `Doubts (${myDoubts.length})`}
            {tab === 'zfuel' && 'Z-Fuel History'}
          </button>
        ))}
      </div>

      {activeTab === 'activity' && (
        <div className="space-y-4">
          {solvedDoubts.length > 0 && solvedDoubts.map(d => (
            <Card key={d.id} className="p-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">Solved: {d.title}</p>
                  <p className="text-xs text-gray-500">{d.subject} - {d.resolvedAt && timeAgo(d.resolvedAt)}</p>
                </div>
                <Badge variant="zfuel">+{d.bounty}</Badge>
              </div>
            </Card>
          ))}
          {solvedDoubts.length === 0 && (
            <p className="text-center text-gray-500 py-8">No activity yet</p>
          )}
        </div>
      )}

      {activeTab === 'doubts' && (
        <div className="space-y-4">
          {myDoubts.map(d => (
            <Card key={d.id} hover className="p-4">
              <div className="flex items-center justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-white truncate">{d.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="info">{d.subject}</Badge>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium ${d.seekerId === user.id ? 'text-blue-400 bg-blue-400/10 border-blue-400/20' : 'text-green-400 bg-green-400/10 border-green-400/20'}`}>
                      {d.seekerId === user.id ? 'Asked' : 'Solved'}
                    </span>
                    <span className="text-xs text-gray-500">{timeAgo(d.createdAt)}</span>
                  </div>
                </div>
                <Badge variant={d.seekerId === user.id ? 'danger' : 'zfuel'}>
                  {d.seekerId === user.id ? `-${d.bounty}` : `+${d.bounty}`}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'zfuel' && (
        <div className="space-y-3">
          {transactions.map(tx => (
            <Card key={tx.id} className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-300">{tx.reason}</p>
                  <p className="text-xs text-gray-500">{timeAgo(tx.timestamp)}</p>
                </div>
                <span className={`text-sm font-bold ${tx.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {tx.amount > 0 ? '+' : ''}{tx.amount}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

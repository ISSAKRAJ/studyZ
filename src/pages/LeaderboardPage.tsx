import React, { useState } from 'react';
import { Trophy, Crown, Medal, Award, Star, Zap, Filter } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { mockLeaderboard, SUBJECTS } from '../lib/mockData';
import { useApp } from '../contexts/AppContext';

export function LeaderboardPage() {
  const { user } = useApp();
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [timeRange, setTimeRange] = useState('all');

  const filtered = subjectFilter === 'all'
    ? mockLeaderboard
    : mockLeaderboard.filter(e => e.subject === subjectFilter);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-5 h-5 text-yellow-400" />;
      case 2: return <Medal className="w-5 h-5 text-gray-300" />;
      case 3: return <Medal className="w-5 h-5 text-amber-600" />;
      default: return <span className="text-sm font-bold text-gray-500 w-5 text-center">{rank}</span>;
    }
  };

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-500/10 to-transparent border-yellow-500/20';
      case 2: return 'bg-gradient-to-r from-gray-400/10 to-transparent border-gray-400/20';
      case 3: return 'bg-gradient-to-r from-amber-600/10 to-transparent border-amber-600/20';
      default: return 'border-gray-800';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-white flex items-center gap-2">
          <Trophy className="w-7 h-7 text-brand-400" />
          Z-Leaderboard
        </h1>
        <p className="text-sm text-gray-400 mt-1">National ranking based on verified Z-Rep scores</p>
      </div>

      {/* Your Rank Card */}
      {user && (
        <Card className="p-5 mb-6 border-brand-500/20 bg-brand-500/5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center">
              <TrendingUpIcon className="w-6 h-6 text-brand-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-400">Your Current Rank</p>
              <p className="text-2xl font-bold text-white">#{user.zRank}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-zrep-400" />
                <span className="text-lg font-bold text-white">{user.zRep}</span>
                <span className="text-xs text-gray-500">Z-Rep</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Top {100 - user.zRankPercentile}%</p>
            </div>
          </div>
        </Card>
      )}

      {/* Filters */}
      <div className="flex gap-3 mb-6">
        <select
          value={subjectFilter}
          onChange={e => setSubjectFilter(e.target.value)}
          className="px-4 py-2.5 bg-gray-900/50 border border-gray-800 rounded-lg text-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50"
        >
          <option value="all">All Subjects</option>
          {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select
          value={timeRange}
          onChange={e => setTimeRange(e.target.value)}
          className="px-4 py-2.5 bg-gray-900/50 border border-gray-800 rounded-lg text-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50"
        >
          <option value="all">All Time</option>
          <option value="month">This Month</option>
          <option value="week">This Week</option>
        </select>
      </div>

      {/* Leaderboard Table */}
      <div className="space-y-2">
        {filtered.map((entry) => {
          const isCurrentUser = user?.id === entry.userId;
          return (
            <Card
              key={entry.userId}
              className={`p-4 ${getRankBg(entry.rank)} ${isCurrentUser ? 'ring-1 ring-brand-500/30' : ''}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-8 flex justify-center">
                  {getRankIcon(entry.rank)}
                </div>
                <Avatar name={entry.name} size="md" isElite={entry.isElite} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm font-semibold ${isCurrentUser ? 'text-brand-400' : 'text-white'}`}>
                      {entry.name}
                      {isCurrentUser && <span className="text-xs text-brand-400 ml-1">(You)</span>}
                    </p>
                    {entry.isElite && <Badge variant="zfuel" size="sm">Elite</Badge>}
                  </div>
                  <p className="text-xs text-gray-500">{entry.college}</p>
                </div>
                <div className="hidden sm:flex items-center gap-6 text-right">
                  <div>
                    <p className="text-sm font-bold text-white">{entry.doubtsSolved}</p>
                    <p className="text-xs text-gray-500">Solved</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{entry.contestScore.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">Contest</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-zrep-400" />
                    <span className="text-base font-bold text-white">{entry.zRep.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-gray-500">Z-Rep</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Z-Elite Info */}
      <Card className="mt-8 p-6 border-zfuel-500/20 bg-gradient-to-br from-zfuel-900/20 to-gray-900/50">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-zfuel-500/10 rounded-xl flex items-center justify-center shrink-0">
            <Award className="w-6 h-6 text-zfuel-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-1">Z-Elite Gold Card</h3>
            <p className="text-sm text-gray-400">
              Reach the Top 1% in your subject to unlock the Z-Elite Gold Card - a cryptographically signed credential
              that companies trust. It includes your full verified audit trail: doubts solved, contest rankings,
              Z-Rank trajectory, and collaboration history.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function TrendingUpIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  );
}

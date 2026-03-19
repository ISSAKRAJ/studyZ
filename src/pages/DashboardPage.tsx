import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Star, MessageSquare, Trophy, TrendingUp, ArrowRight, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { timeAgo } from '../lib/utils';
import { mockContests } from '../lib/mockData';

export function DashboardPage() {
  const { user, doubts, transactions, notifications } = useApp();

  if (!user) return null;

  const openDoubts = doubts.filter(d => d.status === 'open').slice(0, 3);
  const myClaimedDoubts = doubts.filter(d => d.claimedBy === user.id && d.status === 'claimed');
  const recentTx = transactions.slice(0, 4);
  const upcomingContests = mockContests.filter(c => c.status === 'upcoming');
  const unreadNotifs = notifications.filter(n => !n.read);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-white mb-1">
          Welcome back, {user.name.split(' ')[0]}!
        </h1>
        <p className="text-gray-400 text-sm">Here is what is happening on StudZ today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zfuel-500/10 rounded-xl flex items-center justify-center">
              <Zap className="w-5 h-5 text-zfuel-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{user.zFuel}</p>
              <p className="text-xs text-gray-400">Z-Fuel</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zrep-500/10 rounded-xl flex items-center justify-center">
              <Star className="w-5 h-5 text-zrep-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{user.zRep}</p>
              <p className="text-xs text-gray-400">Z-Rep</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-500/10 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-brand-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">#{user.zRank}</p>
              <p className="text-xs text-gray-400">Z-Rank (Top {100 - user.zRankPercentile}%)</p>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{user.totalDoubtsSolved}</p>
              <p className="text-xs text-gray-400">Doubts Solved</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Doubts & Activity */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Claims */}
          {myClaimedDoubts.length > 0 && (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-400" />
                  Your Active Claims
                </h2>
              </div>
              <div className="space-y-3">
                {myClaimedDoubts.map(doubt => (
                  <Link
                    key={doubt.id}
                    to={`/doubts/${doubt.id}`}
                    className="flex items-center justify-between p-3 bg-yellow-500/5 border border-yellow-500/10 rounded-lg hover:bg-yellow-500/10 transition-colors"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">{doubt.title}</p>
                      <p className="text-xs text-gray-400">by {doubt.seekerName} - {doubt.subject}</p>
                    </div>
                    <Badge variant="zfuel">{doubt.bounty} Z-Fuel</Badge>
                  </Link>
                ))}
              </div>
            </Card>
          )}

          {/* Open Doubts Feed */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-brand-400" />
                Latest Doubts
              </h2>
              <Link to="/doubts" className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {openDoubts.map(doubt => (
                <Link
                  key={doubt.id}
                  to={`/doubts/${doubt.id}`}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-800/50 transition-colors"
                >
                  <Avatar name={doubt.seekerName} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{doubt.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-400">{doubt.seekerName}</span>
                      <span className="text-xs text-gray-600">in</span>
                      <Badge variant="info">{doubt.subject}</Badge>
                      <span className="text-xs text-gray-500">{timeAgo(doubt.createdAt)}</span>
                    </div>
                  </div>
                  <Badge variant="zfuel">{doubt.bounty}</Badge>
                </Link>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Upcoming Contests */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-purple-400" />
              Upcoming Contests
            </h2>
            <div className="space-y-3">
              {upcomingContests.map(contest => (
                <div key={contest.id} className="p-3 bg-purple-500/5 border border-purple-500/10 rounded-lg">
                  <p className="text-sm font-medium text-white">{contest.title}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-400">
                      {new Date(contest.startTime).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })} at 9:00 PM
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{contest.questionCount} questions - {contest.duration} min</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Z-Fuel Activity */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-zfuel-400" />
              Z-Fuel Activity
            </h2>
            <div className="space-y-3">
              {recentTx.map(tx => (
                <div key={tx.id} className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-gray-300 truncate">{tx.reason}</p>
                    <p className="text-xs text-gray-500">{timeAgo(tx.timestamp)}</p>
                  </div>
                  <span className={`text-sm font-semibold ml-2 ${tx.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Notifications */}
          {unreadNotifs.length > 0 && (
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Notifications</h2>
              <div className="space-y-3">
                {unreadNotifs.map(n => (
                  <div key={n.id} className="flex items-start gap-3 p-2">
                    <div className="w-2 h-2 bg-brand-500 rounded-full mt-2 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-white">{n.title}</p>
                      <p className="text-xs text-gray-400">{n.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

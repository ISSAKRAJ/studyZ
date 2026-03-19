import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Filter, Zap, Clock, MessageSquare } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { timeAgo, getDifficultyColor, getStatusColor } from '../lib/utils';
import { SUBJECTS } from '../lib/mockData';

export function DoubtsPage() {
  const { doubts, user } = useApp();
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showPostModal, setShowPostModal] = useState(false);

  const filtered = doubts.filter(d => {
    if (search && !d.title.toLowerCase().includes(search.toLowerCase()) && !d.description.toLowerCase().includes(search.toLowerCase())) return false;
    if (subjectFilter !== 'all' && d.subject !== subjectFilter) return false;
    if (statusFilter !== 'all' && d.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">Doubt Engine</h1>
          <p className="text-sm text-gray-400 mt-1">Post your doubts or help others solve theirs</p>
        </div>
        <Button onClick={() => setShowPostModal(true)}>
          <Plus className="w-4 h-4" /> Post Doubt
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search doubts..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-900/50 border border-gray-800 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500"
          />
        </div>
        <select
          value={subjectFilter}
          onChange={e => setSubjectFilter(e.target.value)}
          className="px-4 py-2.5 bg-gray-900/50 border border-gray-800 rounded-lg text-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50"
        >
          <option value="all">All Subjects</option>
          {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 bg-gray-900/50 border border-gray-800 rounded-lg text-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50"
        >
          <option value="all">All Status</option>
          <option value="open">Open</option>
          <option value="claimed">Claimed</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      {/* Doubts List */}
      <div className="space-y-4">
        {filtered.map(doubt => (
          <Link key={doubt.id} to={`/doubts/${doubt.id}`}>
            <Card hover className="p-5 mb-4">
              <div className="flex items-start gap-4">
                <Avatar name={doubt.seekerName} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-white mb-1 line-clamp-1">{doubt.title}</h3>
                      <p className="text-sm text-gray-400 line-clamp-2 mb-3">{doubt.description}</p>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-zfuel-500/10 border border-zfuel-500/20 rounded-full shrink-0">
                      <Zap className="w-3.5 h-3.5 text-zfuel-400" />
                      <span className="text-sm font-semibold text-zfuel-400">{doubt.bounty}</span>
                    </div>
                  </div>
                  <div className="flex items-center flex-wrap gap-2">
                    <Badge variant="info">{doubt.subject}</Badge>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium ${getDifficultyColor(doubt.difficulty)}`}>
                      {doubt.difficulty}
                    </span>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium ${getStatusColor(doubt.status)}`}>
                      {doubt.status}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {timeAgo(doubt.createdAt)}
                    </span>
                    <span className="text-xs text-gray-500">{doubt.seekerName} - {doubt.college}</span>
                  </div>
                  {doubt.tags.length > 0 && (
                    <div className="flex gap-1.5 mt-2">
                      {doubt.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-gray-800/50 text-gray-400 rounded text-xs">#{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <MessageSquare className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 font-medium">No doubts found</p>
            <p className="text-sm text-gray-500 mt-1">Try adjusting your filters or post a new doubt</p>
          </div>
        )}
      </div>

      {/* Post Doubt Modal */}
      {showPostModal && <PostDoubtModal onClose={() => setShowPostModal(false)} />}
    </div>
  );
}

function PostDoubtModal({ onClose }: { onClose: () => void }) {
  const { postDoubt, user } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState('');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [bounty, setBounty] = useState(10);
  const [tags, setTags] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !subject || !user) return;
    postDoubt({
      title,
      description,
      subject,
      difficulty,
      bounty,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      college: user.college,
      branch: user.branch,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
        <h2 className="text-xl font-display font-bold text-white mb-6">Post a Doubt</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="What's your doubt about?"
              className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Explain your doubt in detail..."
              rows={4}
              className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 resize-none"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Subject</label>
              <select
                value={subject}
                onChange={e => setSubject(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                required
              >
                <option value="">Select subject</option>
                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Difficulty</label>
              <select
                value={difficulty}
                onChange={e => setDifficulty(e.target.value as 'easy' | 'medium' | 'hard')}
                className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Z-Fuel Bounty <span className="text-gray-500">(you have {user?.zFuel || 0})</span>
            </label>
            <input
              type="number"
              value={bounty}
              onChange={e => setBounty(Number(e.target.value))}
              min={5}
              max={user?.zFuel || 50}
              className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Tags (comma separated)</label>
            <input
              type="text"
              value={tags}
              onChange={e => setTags(e.target.value)}
              placeholder="e.g. graph, sorting, cpp"
              className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={onClose} className="flex-1">Cancel</Button>
            <Button type="submit" className="flex-1">
              <Zap className="w-4 h-4" /> Post for {bounty} Z-Fuel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

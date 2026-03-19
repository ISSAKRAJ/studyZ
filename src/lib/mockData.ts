import type { User, Doubt, LeaderboardEntry, ZFuelTransaction, Contest, Notification } from '../types';

export const SUBJECTS = [
  'Data Structures', 'Algorithms', 'Operating Systems', 'DBMS',
  'Computer Networks', 'Machine Learning', 'Web Development',
  'Digital Electronics', 'Mathematics', 'Physics',
];

export const COLLEGES = [
  'JNTU Kakinada', 'JNTU Hyderabad', 'Andhra University',
  'SVEC Tirupati', 'VIT Vellore', 'NIT Warangal',
  'IIIT Hyderabad', 'BITS Pilani',
];

export const mockCurrentUser: User = {
  id: 'user-001',
  email: 'rahul.kumar@jntuk.ac.in',
  name: 'Rahul Kumar',
  avatar: '',
  college: 'JNTU Kakinada',
  branch: 'Computer Science',
  rollNumber: '21B01A0501',
  graduationYear: 2025,
  verificationTier: 'tier1',
  verificationStatus: 'verified',
  zFuel: 320,
  zRep: 1450,
  zRank: 87,
  zRankPercentile: 92,
  isPioneer: true,
  isElite: false,
  totalDoubtsSolved: 48,
  totalDoubtsPosted: 12,
  contestsParticipated: 8,
  joinedAt: '2024-07-15T10:00:00Z',
  subjects: ['Data Structures', 'Algorithms', 'Web Development'],
};

export const mockDoubts: Doubt[] = [
  {
    id: 'doubt-001',
    seekerId: 'user-002',
    seekerName: 'Priya Sharma',
    seekerAvatar: '',
    title: "How does Dijkstra's algorithm handle negative weights?",
    description: "I understand Dijkstra's works for shortest paths, but my textbook says it fails with negative edge weights. Can someone explain why with an example? And what should I use instead?",
    subject: 'Algorithms',
    tags: ['graph', 'shortest-path', 'dijkstra'],
    bounty: 15,
    status: 'open',
    createdAt: new Date(Date.now() - 5 * 60000).toISOString(),
    difficulty: 'medium',
    college: 'JNTU Kakinada',
    branch: 'Computer Science',
  },
  {
    id: 'doubt-002',
    seekerId: 'user-003',
    seekerName: 'Arun Patel',
    seekerAvatar: '',
    title: 'Difference between Process and Thread in OS?',
    description: "I know both are units of execution but I'm confused about memory sharing, context switching costs, and when to use which. Need a clear comparison.",
    subject: 'Operating Systems',
    tags: ['process', 'thread', 'concurrency'],
    bounty: 10,
    status: 'open',
    createdAt: new Date(Date.now() - 12 * 60000).toISOString(),
    difficulty: 'easy',
    college: 'Andhra University',
    branch: 'Computer Science',
  },
  {
    id: 'doubt-003',
    seekerId: 'user-004',
    seekerName: 'Meera Reddy',
    seekerAvatar: '',
    title: 'Implement a self-balancing BST (AVL Tree) from scratch',
    description: 'Need help understanding rotations in AVL trees. Left rotation, right rotation, and the four cases (LL, RR, LR, RL). Code in C++ preferred.',
    subject: 'Data Structures',
    tags: ['avl-tree', 'bst', 'rotations', 'cpp'],
    bounty: 25,
    status: 'open',
    createdAt: new Date(Date.now() - 30 * 60000).toISOString(),
    difficulty: 'hard',
    college: 'JNTU Kakinada',
    branch: 'Computer Science',
  },
  {
    id: 'doubt-004',
    seekerId: 'user-005',
    seekerName: 'Vikram Singh',
    seekerAvatar: '',
    title: 'SQL vs NoSQL - When to choose what?',
    description: 'Working on a project and confused about database choice. When should I use SQL (like PostgreSQL) vs NoSQL (like MongoDB)? What are the trade-offs?',
    subject: 'DBMS',
    tags: ['sql', 'nosql', 'database-design'],
    bounty: 12,
    status: 'claimed',
    createdAt: new Date(Date.now() - 45 * 60000).toISOString(),
    claimedBy: 'user-001',
    claimedByName: 'Rahul Kumar',
    difficulty: 'medium',
    college: 'VIT Vellore',
    branch: 'Information Technology',
  },
  {
    id: 'doubt-005',
    seekerId: 'user-001',
    seekerName: 'Rahul Kumar',
    seekerAvatar: '',
    title: 'React useEffect cleanup function - memory leaks?',
    description: 'My React app is showing warnings about state updates on unmounted components. How do I properly clean up useEffect to prevent memory leaks?',
    subject: 'Web Development',
    tags: ['react', 'hooks', 'memory-leak'],
    bounty: 10,
    status: 'resolved',
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    claimedBy: 'user-006',
    claimedByName: 'Sneha Gupta',
    resolvedAt: new Date(Date.now() - 1.5 * 3600000).toISOString(),
    difficulty: 'medium',
    college: 'JNTU Kakinada',
    branch: 'Computer Science',
  },
  {
    id: 'doubt-006',
    seekerId: 'user-007',
    seekerName: 'Karthik Nair',
    seekerAvatar: '',
    title: 'Explain TCP 3-way handshake with real-world analogy',
    description: "I can memorize the SYN, SYN-ACK, ACK steps but I don't truly understand WHY each step is needed. Can someone explain with a simple analogy?",
    subject: 'Computer Networks',
    tags: ['tcp', 'networking', 'handshake'],
    bounty: 8,
    status: 'open',
    createdAt: new Date(Date.now() - 8 * 60000).toISOString(),
    difficulty: 'easy',
    college: 'NIT Warangal',
    branch: 'Computer Science',
  },
];

export const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, userId: 'user-010', name: 'Ananya Desai', avatar: '', college: 'IIIT Hyderabad', zRep: 4820, zRank: 99, doubtsSolved: 234, contestScore: 9800, isElite: true, subject: 'Algorithms' },
  { rank: 2, userId: 'user-011', name: 'Rohan Mehta', avatar: '', college: 'NIT Warangal', zRep: 4350, zRank: 98, doubtsSolved: 198, contestScore: 9500, isElite: true, subject: 'Data Structures' },
  { rank: 3, userId: 'user-012', name: 'Divya Krishnan', avatar: '', college: 'BITS Pilani', zRep: 3980, zRank: 97, doubtsSolved: 176, contestScore: 9200, isElite: true, subject: 'Machine Learning' },
  { rank: 4, userId: 'user-013', name: 'Arjun Verma', avatar: '', college: 'JNTU Kakinada', zRep: 3600, zRank: 96, doubtsSolved: 165, contestScore: 8900, isElite: false, subject: 'Operating Systems' },
  { rank: 5, userId: 'user-014', name: 'Kavitha Rao', avatar: '', college: 'VIT Vellore', zRep: 3200, zRank: 95, doubtsSolved: 152, contestScore: 8600, isElite: false, subject: 'Web Development' },
  { rank: 6, userId: 'user-001', name: 'Rahul Kumar', avatar: '', college: 'JNTU Kakinada', zRep: 1450, zRank: 87, doubtsSolved: 48, contestScore: 4200, isElite: false, subject: 'Data Structures' },
  { rank: 7, userId: 'user-015', name: 'Sneha Gupta', avatar: '', college: 'Andhra University', zRep: 1320, zRank: 85, doubtsSolved: 42, contestScore: 3900, isElite: false, subject: 'DBMS' },
  { rank: 8, userId: 'user-016', name: 'Harsh Pandey', avatar: '', college: 'JNTU Hyderabad', zRep: 1100, zRank: 82, doubtsSolved: 38, contestScore: 3500, isElite: false, subject: 'Computer Networks' },
  { rank: 9, userId: 'user-017', name: 'Fatima Khan', avatar: '', college: 'SVEC Tirupati', zRep: 980, zRank: 78, doubtsSolved: 34, contestScore: 3100, isElite: false, subject: 'Algorithms' },
  { rank: 10, userId: 'user-018', name: 'Ravi Teja', avatar: '', college: 'JNTU Kakinada', zRep: 850, zRank: 75, doubtsSolved: 29, contestScore: 2800, isElite: false, subject: 'Digital Electronics' },
];

export const mockTransactions: ZFuelTransaction[] = [
  { id: 'tx-001', userId: 'user-001', amount: 15, type: 'earned', reason: 'Solved doubt: SQL vs NoSQL', timestamp: new Date(Date.now() - 2 * 3600000).toISOString() },
  { id: 'tx-002', userId: 'user-001', amount: -10, type: 'spent', reason: 'Posted doubt: React useEffect cleanup', timestamp: new Date(Date.now() - 4 * 3600000).toISOString() },
  { id: 'tx-003', userId: 'user-001', amount: 25, type: 'earned', reason: 'Contest #8 - Ranked #12', timestamp: new Date(Date.now() - 24 * 3600000).toISOString() },
  { id: 'tx-004', userId: 'user-001', amount: 50, type: 'earned', reason: 'Welcome bonus - Verification complete', timestamp: new Date(Date.now() - 7 * 24 * 3600000).toISOString() },
  { id: 'tx-005', userId: 'user-001', amount: -20, type: 'spent', reason: 'Boosted doubt visibility', timestamp: new Date(Date.now() - 48 * 3600000).toISOString() },
  { id: 'tx-006', userId: 'user-001', amount: 30, type: 'earned', reason: 'Solved 3 doubts streak bonus', timestamp: new Date(Date.now() - 72 * 3600000).toISOString() },
];

export const mockContests: Contest[] = [
  { id: 'contest-001', title: 'Z-Contest #15 - Algorithm Arena', subject: 'Algorithms', startTime: getNextContestTime('tuesday'), duration: 90, status: 'upcoming', participantCount: 0, questionCount: 5 },
  { id: 'contest-002', title: 'Z-Contest #16 - Data Structures Deep Dive', subject: 'Data Structures', startTime: getNextContestTime('saturday'), duration: 90, status: 'upcoming', participantCount: 0, questionCount: 5 },
  { id: 'contest-003', title: 'Z-Contest #14 - OS Internals', subject: 'Operating Systems', startTime: new Date(Date.now() - 3 * 24 * 3600000).toISOString(), duration: 90, status: 'completed', participantCount: 142, questionCount: 5 },
];

export const mockNotifications: Notification[] = [
  { id: 'notif-001', userId: 'user-001', title: 'New Doubt Match!', message: "A doubt about Dijkstra's algorithm matches your expertise.", type: 'doubt', read: false, timestamp: new Date(Date.now() - 5 * 60000).toISOString() },
  { id: 'notif-002', userId: 'user-001', title: 'Z-Fuel Earned', message: 'You earned 15 Z-Fuel for solving a doubt.', type: 'zfuel', read: false, timestamp: new Date(Date.now() - 2 * 3600000).toISOString() },
  { id: 'notif-003', userId: 'user-001', title: 'Contest Tomorrow!', message: 'Z-Contest #15 starts tomorrow at 9:00 PM.', type: 'contest', read: true, timestamp: new Date(Date.now() - 12 * 3600000).toISOString() },
  { id: 'notif-004', userId: 'user-001', title: 'Streak Achievement!', message: 'You solved 3 doubts in a row! +30 Z-Fuel bonus.', type: 'achievement', read: true, timestamp: new Date(Date.now() - 72 * 3600000).toISOString() },
];

function getNextContestTime(day: 'tuesday' | 'saturday'): string {
  const now = new Date();
  const targetDay = day === 'tuesday' ? 2 : 6;
  const diff = (targetDay - now.getDay() + 7) % 7 || 7;
  const next = new Date(now);
  next.setDate(now.getDate() + diff);
  next.setHours(21, 0, 0, 0);
  return next.toISOString();
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
  college: string;
  branch: string;
  rollNumber: string;
  graduationYear: number;
  verificationTier: VerificationTier;
  verificationStatus: VerificationStatus;
  zFuel: number;
  zRep: number;
  zRank: number;
  zRankPercentile: number;
  isPioneer: boolean;
  isElite: boolean;
  totalDoubtsSolved: number;
  totalDoubtsPosted: number;
  contestsParticipated: number;
  joinedAt: string;
  subjects: string[];
}

export type VerificationTier = 'tier1' | 'tier2' | 'tier3' | 'none';
export type VerificationStatus = 'unverified' | 'pending' | 'verified';

export interface Doubt {
  id: string;
  seekerId: string;
  seekerName: string;
  seekerAvatar: string;
  title: string;
  description: string;
  subject: string;
  tags: string[];
  bounty: number;
  status: DoubtStatus;
  createdAt: string;
  claimedBy?: string;
  claimedByName?: string;
  resolvedAt?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  college: string;
  branch: string;
}

export type DoubtStatus = 'open' | 'claimed' | 'resolved' | 'expired';

export interface ChatMessage {
  id: string;
  doubtId: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  type: 'text' | 'code' | 'image';
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatar: string;
  college: string;
  zRep: number;
  zRank: number;
  doubtsSolved: number;
  contestScore: number;
  isElite: boolean;
  subject: string;
}

export interface Contest {
  id: string;
  title: string;
  subject: string;
  startTime: string;
  duration: number;
  status: 'upcoming' | 'live' | 'completed';
  participantCount: number;
  questionCount: number;
}

export interface ZFuelTransaction {
  id: string;
  userId: string;
  amount: number;
  type: 'earned' | 'spent';
  reason: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'doubt' | 'zfuel' | 'contest' | 'system' | 'achievement';
  read: boolean;
  timestamp: string;
}

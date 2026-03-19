import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User, Doubt, Notification, ZFuelTransaction } from '../types';
import { mockCurrentUser, mockDoubts, mockNotifications, mockTransactions } from '../lib/mockData';

interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  doubts: Doubt[];
  notifications: Notification[];
  transactions: ZFuelTransaction[];
  login: () => void;
  completeAuth: () => void;
  logout: () => void;
  postDoubt: (doubt: Omit<Doubt, 'id' | 'seekerId' | 'seekerName' | 'seekerAvatar' | 'createdAt' | 'status'>) => void;
  claimDoubt: (doubtId: string) => void;
  resolveDoubt: (doubtId: string) => void;
  markNotificationRead: (notifId: string) => void;
  updateVerification: (tier: User['verificationTier']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [doubts, setDoubts] = useState<Doubt[]>(mockDoubts);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [transactions, setTransactions] = useState<ZFuelTransaction[]>(mockTransactions);

  const login = useCallback(() => {
    setUser(mockCurrentUser);
  }, []);

  const completeAuth = useCallback(() => {
    setIsAuthenticated(true);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  const postDoubt = useCallback((doubtData: Omit<Doubt, 'id' | 'seekerId' | 'seekerName' | 'seekerAvatar' | 'createdAt' | 'status'>) => {
    if (!user) return;
    const newDoubt: Doubt = {
      ...doubtData,
      id: `doubt-${Date.now()}`,
      seekerId: user.id,
      seekerName: user.name,
      seekerAvatar: user.avatar,
      status: 'open',
      createdAt: new Date().toISOString(),
    };
    setDoubts(prev => [newDoubt, ...prev]);
    setUser(prev => prev ? { ...prev, zFuel: prev.zFuel - doubtData.bounty, totalDoubtsPosted: prev.totalDoubtsPosted + 1 } : null);
    const tx: ZFuelTransaction = {
      id: `tx-${Date.now()}`,
      userId: user.id,
      amount: -doubtData.bounty,
      type: 'spent',
      reason: `Posted doubt: ${doubtData.title.slice(0, 40)}`,
      timestamp: new Date().toISOString(),
    };
    setTransactions(prev => [tx, ...prev]);
  }, [user]);

  const claimDoubt = useCallback((doubtId: string) => {
    if (!user) return;
    setDoubts(prev => prev.map(d =>
      d.id === doubtId ? { ...d, status: 'claimed' as const, claimedBy: user.id, claimedByName: user.name } : d
    ));
  }, [user]);

  const resolveDoubt = useCallback((doubtId: string) => {
    if (!user) return;
    const doubt = doubts.find(d => d.id === doubtId);
    if (!doubt) return;
    setDoubts(prev => prev.map(d =>
      d.id === doubtId ? { ...d, status: 'resolved' as const, resolvedAt: new Date().toISOString() } : d
    ));
    if (doubt.claimedBy === user.id) {
      setUser(prev => prev ? { ...prev, zFuel: prev.zFuel + doubt.bounty, zRep: prev.zRep + Math.floor(doubt.bounty * 1.5), totalDoubtsSolved: prev.totalDoubtsSolved + 1 } : null);
      const tx: ZFuelTransaction = {
        id: `tx-${Date.now()}`,
        userId: user.id,
        amount: doubt.bounty,
        type: 'earned',
        reason: `Solved doubt: ${doubt.title.slice(0, 40)}`,
        timestamp: new Date().toISOString(),
      };
      setTransactions(prev => [tx, ...prev]);
    }
  }, [user, doubts]);

  const markNotificationRead = useCallback((notifId: string) => {
    setNotifications(prev => prev.map(n =>
      n.id === notifId ? { ...n, read: true } : n
    ));
  }, []);

  const updateVerification = useCallback((tier: User['verificationTier']) => {
    setUser(prev => {
      if (!prev) return null;
      const status = tier === 'tier1' ? 'verified' as const : 'pending' as const;
      const fuel = status === 'verified' ? prev.zFuel + 50 : prev.zFuel;
      return { ...prev, verificationTier: tier, verificationStatus: status, zFuel: fuel };
    });
  }, []);

  return (
    <AppContext.Provider value={{
      user,
      isAuthenticated,
      doubts,
      notifications,
      transactions,
      login,
      completeAuth,
      logout,
      postDoubt,
      claimDoubt,
      resolveDoubt,
      markNotificationRead,
      updateVerification,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

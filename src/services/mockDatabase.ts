import type {
  User,
  Wallet,
  GameRound,
  Bet,
  Transaction,
  Notification,
  DepositRequest,
  WithdrawRequest,
  ReferralFriend,
  RewardTask,
  Achievement,
  DailyBonus,
  SupportTicket,
  ChatMessage,
  FaqItem,
  PromoBanner,
} from '@/types';
import { getColorForNumber } from '@/constants/game';

const now = new Date();
const daysAgo = (d: number) => new Date(now.getTime() - d * 86400000).toISOString();

export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Rahul Sharma',
    phone: '9876543210',
    email: 'rahul@example.com',
    password: 'user123',
    role: 'user',
    vipLevel: 2,
    vipXp: 3500,
    referralCode: 'RAHUL2024',
    avatar: undefined,
    status: 'active',
    createdAt: daysAgo(90),
  },
  {
    id: 'user-2',
    name: 'Priya Patel',
    phone: '9876543211',
    email: 'priya@example.com',
    password: 'user123',
    role: 'user',
    vipLevel: 1,
    vipXp: 800,
    referralCode: 'PRIYA2024',
    referredBy: 'RAHUL2024',
    status: 'active',
    createdAt: daysAgo(30),
  },
  {
    id: 'admin-1',
    name: 'Admin User',
    phone: '9999999999',
    email: 'admin@colorpredict.app',
    password: 'admin123',
    role: 'admin',
    vipLevel: 5,
    vipXp: 99999,
    referralCode: 'ADMIN',
    status: 'active',
    createdAt: daysAgo(365),
  },
];

export const mockWallets: Wallet[] = [
  { userId: 'user-1', balance: 12840.5, lockedBalance: 0 },
  { userId: 'user-2', balance: 5200, lockedBalance: 0 },
  { userId: 'admin-1', balance: 0, lockedBalance: 0 },
];

const generateHistoryRounds = (): GameRound[] => {
  const rounds: GameRound[] = [];
  for (let i = 218; i >= 200; i--) {
    const num = Math.floor(Math.random() * 10);
    rounds.push({
      id: i,
      status: 'finished',
      countdown: 0,
      resultNumber: num,
      resultColor: getColorForNumber(num),
      startedAt: daysAgo(218 - i),
      finishedAt: daysAgo(218 - i),
      totalBets: Math.floor(Math.random() * 100) + 20,
      totalVolume: Math.floor(Math.random() * 50000) + 5000,
    });
  }
  return rounds;
};

export const mockRounds: GameRound[] = [
  {
    id: 219,
    status: 'running',
    countdown: 45,
    startedAt: new Date().toISOString(),
    totalBets: 34,
    totalVolume: 12400,
  },
  ...generateHistoryRounds(),
];

export const mockBets: Bet[] = [
  {
    id: 'bet-1',
    userId: 'user-1',
    roundId: 219,
    color: 'Green',
    amount: 100,
    status: 'active',
    profit: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'bet-2',
    userId: 'user-1',
    roundId: 218,
    color: 'Red',
    number: 3,
    amount: 500,
    status: 'won',
    profit: 900,
    createdAt: daysAgo(0),
  },
  {
    id: 'bet-3',
    userId: 'user-1',
    roundId: 217,
    color: 'Violet',
    amount: 50,
    status: 'lost',
    profit: -50,
    createdAt: daysAgo(1),
  },
  {
    id: 'bet-4',
    userId: 'user-1',
    roundId: 216,
    number: 7,
    amount: 100,
    status: 'won',
    profit: 800,
    createdAt: daysAgo(2),
  },
];

export const mockTransactions: Transaction[] = [
  { id: 'tx-1', userId: 'user-1', type: 'deposit', amount: 5000, status: 'completed', method: 'upi', createdAt: daysAgo(5) },
  { id: 'tx-2', userId: 'user-1', type: 'bet', amount: 500, status: 'completed', createdAt: daysAgo(0) },
  { id: 'tx-3', userId: 'user-1', type: 'winning', amount: 900, status: 'completed', createdAt: daysAgo(0) },
  { id: 'tx-4', userId: 'user-1', type: 'withdraw', amount: 2000, status: 'pending', method: 'bank', createdAt: daysAgo(1) },
  { id: 'tx-5', userId: 'user-1', type: 'bonus', amount: 25, status: 'completed', createdAt: daysAgo(2) },
  { id: 'tx-6', userId: 'user-1', type: 'referral', amount: 100, status: 'completed', createdAt: daysAgo(7) },
  { id: 'tx-7', userId: 'user-2', type: 'deposit', amount: 3000, status: 'completed', method: 'paytm', createdAt: daysAgo(3) },
];

export const mockNotifications: Notification[] = [
  { id: 'n-1', userId: 'user-1', title: 'Welcome Bonus!', body: 'Claim your ₹25 daily bonus now.', read: false, type: 'promo', createdAt: daysAgo(0) },
  { id: 'n-2', userId: 'user-1', title: 'Round #218 Result', body: 'You won ₹900 on Round #218!', read: false, type: 'game', createdAt: daysAgo(0) },
  { id: 'n-3', userId: 'user-1', title: 'Deposit Approved', body: 'Your deposit of ₹5,000 has been approved.', read: true, type: 'wallet', createdAt: daysAgo(5) },
  { id: 'n-4', userId: 'user-1', title: 'VIP Upgrade', body: 'Congratulations! You reached Silver VIP.', read: true, type: 'system', createdAt: daysAgo(10) },
];

export const mockDeposits: DepositRequest[] = [
  { id: 'dep-1', userId: 'user-2', amount: 2000, method: 'upi', proofFile: 'screenshot.jpg', status: 'pending', createdAt: daysAgo(0) },
  { id: 'dep-2', userId: 'user-1', amount: 5000, method: 'bank', status: 'approved', createdAt: daysAgo(5) },
];

export const mockWithdrawals: WithdrawRequest[] = [
  { id: 'wd-1', userId: 'user-1', amount: 2000, bankDetails: 'HDFC ****4521', status: 'pending', createdAt: daysAgo(1) },
  { id: 'wd-2', userId: 'user-2', amount: 1500, bankDetails: 'SBI ****7890', status: 'approved', createdAt: daysAgo(3) },
];

export const mockReferralFriends: ReferralFriend[] = [
  { id: 'rf-1', name: 'Priya Patel', joinedAt: daysAgo(30), commission: 250, status: 'active' },
  { id: 'rf-2', name: 'Amit Kumar', joinedAt: daysAgo(45), commission: 150, status: 'active' },
  { id: 'rf-3', name: 'Sneha Reddy', joinedAt: daysAgo(60), commission: 80, status: 'inactive' },
];

export const mockTasks: RewardTask[] = [
  { id: 'task-1', title: 'Place 5 bets', description: 'Place 5 bets today', reward: 50, completed: false, progress: 2, target: 5 },
  { id: 'task-2', title: 'Win 3 rounds', description: 'Win 3 game rounds', reward: 100, completed: false, progress: 1, target: 3 },
  { id: 'task-3', title: 'Refer a friend', description: 'Invite a new user', reward: 200, completed: true, progress: 1, target: 1 },
  { id: 'task-4', title: 'Deposit ₹1000', description: 'Make a deposit of ₹1000+', reward: 75, completed: false, progress: 0, target: 1 },
];

export const mockAchievements: Achievement[] = [
  { id: 'ach-1', title: 'First Bet', description: 'Place your first bet', icon: '🎯', unlocked: true, unlockedAt: daysAgo(80) },
  { id: 'ach-2', title: 'Lucky Streak', description: 'Win 5 bets in a row', icon: '🔥', unlocked: false },
  { id: 'ach-3', title: 'High Roller', description: 'Bet ₹1000 in a single round', icon: '💎', unlocked: true, unlockedAt: daysAgo(20) },
  { id: 'ach-4', title: 'VIP Member', description: 'Reach Silver VIP', icon: '⭐', unlocked: true, unlockedAt: daysAgo(10) },
];

export const mockDailyBonus: DailyBonus = {
  available: true,
  amount: 25,
  lastClaimed: daysAgo(1),
  streak: 3,
};

export const mockTickets: SupportTicket[] = [
  { id: 'ticket-1', userId: 'user-1', subject: 'Withdrawal delay', status: 'in_progress', createdAt: daysAgo(2), updatedAt: daysAgo(1) },
];

export const mockChatMessages: ChatMessage[] = [
  { id: 'msg-1', ticketId: 'ticket-1', senderId: 'user-1', senderName: 'Rahul Sharma', message: 'My withdrawal has been pending for 2 days.', isAgent: false, createdAt: daysAgo(2) },
  { id: 'msg-2', ticketId: 'ticket-1', senderId: 'agent-1', senderName: 'Support Agent', message: 'We are processing your request. It will be completed within 24 hours.', isAgent: true, createdAt: daysAgo(1) },
];

export const mockFaq: FaqItem[] = [
  { id: 'faq-1', question: 'How does the color prediction game work?', answer: 'Each round lasts 60 seconds. Predict the color (Red/Green/Violet) or number (0-9) before the timer ends. Win multipliers vary by bet type.', category: 'Game' },
  { id: 'faq-2', question: 'What are the payout multipliers?', answer: 'Color bets pay 2x, number bets pay 9x. Violet (0,5) pays 4.5x on color bets.', category: 'Game' },
  { id: 'faq-3', question: 'How do I deposit money?', answer: 'Go to Wallet > Deposit, enter amount, select payment method, upload proof, and wait for admin approval.', category: 'Wallet' },
  { id: 'faq-4', question: 'How long does withdrawal take?', answer: 'Withdrawals are processed within 24-48 hours after admin approval.', category: 'Wallet' },
  { id: 'faq-5', question: 'What is the VIP program?', answer: 'VIP levels unlock daily bonuses, cashback, and exclusive rewards based on your total deposits.', category: 'Rewards' },
];

export const mockPromoBanners: PromoBanner[] = [
  { id: 'promo-1', title: 'Welcome Bonus', subtitle: 'Get ₹100 on your first deposit!', link: '/wallet/deposit' },
  { id: 'promo-2', title: 'Refer & Earn', subtitle: 'Earn ₹200 for every friend you invite', link: '/referral' },
  { id: 'promo-3', title: 'VIP Rewards', subtitle: 'Upgrade to Gold and get 1% cashback', link: '/profile/vip' },
];

export interface MockDatabase {
  users: User[];
  wallets: Wallet[];
  rounds: GameRound[];
  bets: Bet[];
  transactions: Transaction[];
  notifications: Notification[];
  deposits: DepositRequest[];
  withdrawals: WithdrawRequest[];
  referralFriends: ReferralFriend[];
  tasks: RewardTask[];
  achievements: Achievement[];
  dailyBonus: DailyBonus;
  tickets: SupportTicket[];
  chatMessages: ChatMessage[];
  faq: FaqItem[];
  promoBanners: PromoBanner[];
  pendingOtp: Map<string, string>;
  currentUserId: string | null;
}

export const db: MockDatabase = {
  users: [...mockUsers],
  wallets: [...mockWallets],
  rounds: [...mockRounds],
  bets: [...mockBets],
  transactions: [...mockTransactions],
  notifications: [...mockNotifications],
  deposits: [...mockDeposits],
  withdrawals: [...mockWithdrawals],
  referralFriends: [...mockReferralFriends],
  tasks: [...mockTasks],
  achievements: [...mockAchievements],
  dailyBonus: { ...mockDailyBonus },
  tickets: [...mockTickets],
  chatMessages: [...mockChatMessages],
  faq: [...mockFaq],
  promoBanners: [...mockPromoBanners],
  pendingOtp: new Map(),
  currentUserId: null,
};

export function getUserById(id: string): User | undefined {
  return db.users.find((u) => u.id === id);
}

export function getWalletByUserId(userId: string): Wallet | undefined {
  return db.wallets.find((w) => w.userId === userId);
}

export function getCurrentRound(): GameRound | undefined {
  return db.rounds.find((r) => r.status === 'running' || r.status === 'waiting');
}

export function sanitizeUser(user: User): Omit<User, 'password'> {
  const { password: _, ...rest } = user;
  return rest;
}

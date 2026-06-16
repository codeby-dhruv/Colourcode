export type UserRole = 'user' | 'admin';
export type GameColor = 'Red' | 'Green' | 'Violet';
export type RoundStatus = 'waiting' | 'running' | 'finished';
export type BetStatus = 'active' | 'won' | 'lost' | 'cancelled';
export type TransactionType = 'deposit' | 'withdraw' | 'bet' | 'winning' | 'bonus' | 'referral';
export type TransactionStatus = 'pending' | 'approved' | 'rejected' | 'completed';
export type PaymentMethod = 'upi' | 'bank' | 'paytm' | 'phonepe';

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  password: string;
  role: UserRole;
  vipLevel: number;
  vipXp: number;
  referralCode: string;
  referredBy?: string;
  avatar?: string;
  status: 'active' | 'suspended' | 'pending';
  createdAt: string;
}

export interface Wallet {
  userId: string;
  balance: number;
  lockedBalance: number;
}

export interface GameRound {
  id: number;
  status: RoundStatus;
  countdown: number;
  resultNumber?: number;
  resultColor?: GameColor;
  startedAt: string;
  finishedAt?: string;
  totalBets: number;
  totalVolume: number;
}

export interface Bet {
  id: string;
  userId: string;
  roundId: number;
  color?: GameColor;
  number?: number;
  amount: number;
  status: BetStatus;
  profit: number;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  amount: number;
  status: TransactionStatus;
  method?: PaymentMethod;
  reference?: string;
  proofFile?: string;
  bankDetails?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  read: boolean;
  type: 'game' | 'wallet' | 'promo' | 'system';
  createdAt: string;
}

export interface DepositRequest {
  id: string;
  userId: string;
  amount: number;
  method: PaymentMethod;
  proofFile?: string;
  status: TransactionStatus;
  createdAt: string;
}

export interface WithdrawRequest {
  id: string;
  userId: string;
  amount: number;
  bankDetails: string;
  status: TransactionStatus;
  createdAt: string;
}

export interface ReferralFriend {
  id: string;
  name: string;
  joinedAt: string;
  commission: number;
  status: 'active' | 'inactive';
}

export interface RewardTask {
  id: string;
  title: string;
  description: string;
  reward: number;
  completed: boolean;
  progress: number;
  target: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface DailyBonus {
  available: boolean;
  amount: number;
  lastClaimed?: string;
  streak: number;
}

export interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  ticketId: string;
  senderId: string;
  senderName: string;
  message: string;
  isAgent: boolean;
  createdAt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface AuthSession {
  token: string;
  user: Omit<User, 'password'>;
}

export interface AdminDashboardStats {
  totalUsers: number;
  activeUsers: number;
  totalVolume: number;
  revenue: number;
  chartData: { label: string; volume: number; revenue: number }[];
}

export interface PromoBanner {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  link?: string;
}

export type AdminUser = Omit<User, 'password'> & { wallet: number };

export type AdminDeposit = DepositRequest & { userName: string };

export type AdminWithdrawal = WithdrawRequest & { userName: string };

export type AdminTransaction = Transaction & { userName: string };

export interface AdminGamesData {
  currentRound: GameRound | undefined;
  history: GameRound[];
}

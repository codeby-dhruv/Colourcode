import { db, getUserById, getWalletByUserId, getCurrentRound, sanitizeUser } from './mockDatabase';
import { startGameEngine, adminSetResult } from '@/utils/mockGameEngine';
import { socketClient } from './socketClient';
import { generateId, delay } from '@/utils/formatters';
import type {
  AuthSession,
  Bet,
  GameRound,
  Transaction,
  Notification,
  DepositRequest,
  WithdrawRequest,
  AdminDashboardStats,
  AdminUser,
  AdminDeposit,
  AdminWithdrawal,
  AdminTransaction,
  AdminGamesData,
  GameColor,
  User,
  SupportTicket,
  ChatMessage,
} from '@/types';
import { subDays, isAfter, isBefore, startOfDay } from 'date-fns';

const MOCK_DELAY = 300;

// ─── Auth ───────────────────────────────────────────────────────────────────

export async function mockLogin(identifier: string, password: string): Promise<AuthSession> {
  await delay(MOCK_DELAY);
  const user = db.users.find(
    (u) => (u.phone === identifier || u.email === identifier) && u.password === password
  );
  if (!user) throw new Error('Invalid credentials');
  if (user.status === 'suspended') throw new Error('Account suspended');
  db.currentUserId = user.id;
  db.pendingOtp.set(user.id, '123456');
  startGameEngine();
  return { token: `mock-token-${user.id}`, user: sanitizeUser(user) };
}

export async function mockRegister(data: {
  name: string;
  phone: string;
  email: string;
  password: string;
  referralCode?: string;
}): Promise<{ requiresOtp: boolean; userId: string }> {
  await delay(MOCK_DELAY);
  if (db.users.some((u) => u.phone === data.phone || u.email === data.email)) {
    throw new Error('User already exists');
  }
  const id = generateId('user-');
  const newUser: User = {
    id,
    name: data.name,
    phone: data.phone,
    email: data.email,
    password: data.password,
    role: 'user',
    vipLevel: 1,
    vipXp: 0,
    referralCode: data.name.slice(0, 4).toUpperCase() + Date.now().toString().slice(-4),
    referredBy: data.referralCode,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  db.users.push(newUser);
  db.wallets.push({ userId: id, balance: 100, lockedBalance: 0 });
  db.pendingOtp.set(id, '123456');
  return { requiresOtp: true, userId: id };
}

export async function mockVerifyOtp(userId: string, otp: string): Promise<AuthSession> {
  await delay(MOCK_DELAY);
  const expected = db.pendingOtp.get(userId);
  if (!expected || otp !== expected) throw new Error('Invalid OTP');
  const user = getUserById(userId);
  if (!user) throw new Error('User not found');
  user.status = 'active';
  db.currentUserId = user.id;
  db.pendingOtp.delete(userId);
  startGameEngine();
  return { token: `mock-token-${user.id}`, user: sanitizeUser(user) };
}

export async function mockGetSession(userId: string): Promise<AuthSession | null> {
  await delay(100);
  const user = getUserById(userId);
  if (!user) return null;
  return { token: `mock-token-${user.id}`, user: sanitizeUser(user) };
}

// ─── Game ─────────────────────────────────────────────────────────────────────

export async function mockGetCurrentRound(): Promise<GameRound> {
  await delay(100);
  startGameEngine();
  const round = getCurrentRound();
  if (!round) throw new Error('No active round');
  return { ...round };
}

export async function mockPlaceBet(
  userId: string,
  data: { color?: GameColor; number?: number; amount: number }
): Promise<Bet> {
  await delay(MOCK_DELAY);
  const round = getCurrentRound();
  if (!round || round.status !== 'running') throw new Error('Betting is closed');
  if (round.countdown <= 5) throw new Error('Betting locked for this round');

  const wallet = getWalletByUserId(userId);
  if (!wallet || wallet.balance < data.amount) throw new Error('Insufficient balance');

  if (!data.color && data.number === undefined) throw new Error('Select color or number');

  wallet.balance -= data.amount;
  round.totalBets += 1;
  round.totalVolume += data.amount;

  const bet: Bet = {
    id: generateId('bet-'),
    userId,
    roundId: round.id,
    color: data.color,
    number: data.number,
    amount: data.amount,
    status: 'active',
    profit: 0,
    createdAt: new Date().toISOString(),
  };
  db.bets.unshift(bet);

  db.transactions.unshift({
    id: generateId('tx-'),
    userId,
    type: 'bet',
    amount: data.amount,
    status: 'completed',
    createdAt: new Date().toISOString(),
  });

  socketClient.emit('wallet_updated', { userId, balance: wallet.balance });
  return bet;
}

export async function mockGetGameHistory(filter?: string): Promise<GameRound[]> {
  await delay(MOCK_DELAY);
  const finished = db.rounds.filter((r) => r.status === 'finished');
  const now = new Date();
  if (filter === 'today') {
    return finished.filter((r) => isAfter(new Date(r.startedAt), startOfDay(now)));
  }
  if (filter === 'week') {
    return finished.filter((r) => isAfter(new Date(r.startedAt), subDays(now, 7)));
  }
  if (filter === 'month') {
    return finished.filter((r) => isAfter(new Date(r.startedAt), subDays(now, 30)));
  }
  return finished.slice(0, 50);
}

export async function mockGetMyBets(userId: string, status?: string): Promise<Bet[]> {
  await delay(MOCK_DELAY);
  let bets = db.bets.filter((b) => b.userId === userId);
  if (status === 'active') bets = bets.filter((b) => b.status === 'active');
  else if (status === 'completed') bets = bets.filter((b) => b.status !== 'active');
  return bets;
}

// ─── Wallet ─────────────────────────────────────────────────────────────────

export async function mockGetBalance(userId: string) {
  await delay(100);
  const wallet = getWalletByUserId(userId);
  if (!wallet) throw new Error('Wallet not found');
  return { ...wallet };
}

export async function mockDeposit(
  userId: string,
  data: { amount: number; method: string; proofFile?: string }
): Promise<DepositRequest> {
  await delay(MOCK_DELAY);
  const deposit: DepositRequest = {
    id: generateId('dep-'),
    userId,
    amount: data.amount,
    method: data.method as DepositRequest['method'],
    proofFile: data.proofFile,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  db.deposits.unshift(deposit);
  db.transactions.unshift({
    id: generateId('tx-'),
    userId,
    type: 'deposit',
    amount: data.amount,
    status: 'pending',
    method: data.method as Transaction['method'],
    createdAt: new Date().toISOString(),
  });
  return deposit;
}

export async function mockWithdraw(
  userId: string,
  data: { amount: number; bankDetails: string }
): Promise<WithdrawRequest> {
  await delay(MOCK_DELAY);
  const wallet = getWalletByUserId(userId);
  if (!wallet || wallet.balance < data.amount) throw new Error('Insufficient balance');

  wallet.balance -= data.amount;
  const withdrawal: WithdrawRequest = {
    id: generateId('wd-'),
    userId,
    amount: data.amount,
    bankDetails: data.bankDetails,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  db.withdrawals.unshift(withdrawal);
  db.transactions.unshift({
    id: generateId('tx-'),
    userId,
    type: 'withdraw',
    amount: data.amount,
    status: 'pending',
    createdAt: new Date().toISOString(),
  });
  socketClient.emit('wallet_updated', { userId, balance: wallet.balance });
  return withdrawal;
}

export async function mockGetTransactions(userId: string, filter?: string): Promise<Transaction[]> {
  await delay(MOCK_DELAY);
  let txs = db.transactions.filter((t) => t.userId === userId);
  if (filter && filter !== 'all') {
    txs = txs.filter((t) => t.type === filter);
  }
  return txs;
}

// ─── Profile ──────────────────────────────────────────────────────────────────

export async function mockGetProfile(userId: string) {
  await delay(MOCK_DELAY);
  const user = getUserById(userId);
  if (!user) throw new Error('User not found');
  return sanitizeUser(user);
}

export async function mockUpdateSettings(userId: string, settings: Partial<{ language: string }>) {
  await delay(MOCK_DELAY);
  return { success: true, settings };
}

export async function mockGetVip(userId: string) {
  await delay(MOCK_DELAY);
  const user = getUserById(userId);
  if (!user) throw new Error('User not found');
  return { level: user.vipLevel, xp: user.vipXp, nextLevelXp: user.vipLevel * 5000 };
}

// ─── Rewards ──────────────────────────────────────────────────────────────────

export async function mockGetRewards(userId: string) {
  await delay(MOCK_DELAY);
  return {
    dailyBonus: db.dailyBonus,
    tasks: db.tasks,
    achievements: db.achievements,
  };
}

export async function mockClaimDailyBonus(userId: string) {
  await delay(MOCK_DELAY);
  if (!db.dailyBonus.available) throw new Error('Daily bonus already claimed');
  const wallet = getWalletByUserId(userId);
  if (!wallet) throw new Error('Wallet not found');
  wallet.balance += db.dailyBonus.amount;
  db.dailyBonus.available = false;
  db.dailyBonus.lastClaimed = new Date().toISOString();
  db.dailyBonus.streak += 1;
  db.transactions.unshift({
    id: generateId('tx-'),
    userId,
    type: 'bonus',
    amount: db.dailyBonus.amount,
    status: 'completed',
    createdAt: new Date().toISOString(),
  });
  socketClient.emit('wallet_updated', { userId, balance: wallet.balance });
  return { amount: db.dailyBonus.amount, streak: db.dailyBonus.streak };
}

// ─── Referral ─────────────────────────────────────────────────────────────────

export async function mockGetReferralStats(userId: string) {
  await delay(MOCK_DELAY);
  const user = getUserById(userId);
  if (!user) throw new Error('User not found');
  const totalCommission = db.referralFriends.reduce((s, f) => s + f.commission, 0);
  return {
    referralCode: user.referralCode,
    totalFriends: db.referralFriends.length,
    activeFriends: db.referralFriends.filter((f) => f.status === 'active').length,
    totalCommission,
  };
}

export async function mockGetFriends() {
  await delay(MOCK_DELAY);
  return db.referralFriends;
}

// ─── Notifications ────────────────────────────────────────────────────────────

export async function mockGetNotifications(userId: string): Promise<Notification[]> {
  await delay(MOCK_DELAY);
  return db.notifications.filter((n) => n.userId === userId);
}

export async function mockMarkNotificationRead(id: string) {
  await delay(100);
  const n = db.notifications.find((n) => n.id === id);
  if (n) n.read = true;
  return { success: true };
}

export async function mockMarkAllNotificationsRead(userId: string) {
  await delay(100);
  db.notifications.filter((n) => n.userId === userId).forEach((n) => { n.read = true; });
  return { success: true };
}

// ─── Support ──────────────────────────────────────────────────────────────────

export async function mockGetFaq() {
  await delay(MOCK_DELAY);
  return db.faq;
}

export async function mockCreateTicket(userId: string, subject: string): Promise<SupportTicket> {
  await delay(MOCK_DELAY);
  const ticket = {
    id: generateId('ticket-'),
    userId,
    subject,
    status: 'open' as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  db.tickets.unshift(ticket);
  return ticket;
}

export async function mockGetTickets(userId: string): Promise<SupportTicket[]> {
  await delay(MOCK_DELAY);
  return db.tickets.filter((t) => t.userId === userId);
}

export async function mockGetMessages(ticketId: string): Promise<ChatMessage[]> {
  await delay(MOCK_DELAY);
  return db.chatMessages.filter((m) => m.ticketId === ticketId);
}

export async function mockSendMessage(ticketId: string, userId: string, message: string) {
  await delay(MOCK_DELAY);
  const user = getUserById(userId);
  const msg = {
    id: generateId('msg-'),
    ticketId,
    senderId: userId,
    senderName: user?.name ?? 'User',
    message,
    isAgent: false,
    createdAt: new Date().toISOString(),
  };
  db.chatMessages.push(msg);
  return msg;
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function mockGetAdminDashboard(period = 'daily'): Promise<AdminDashboardStats> {
  await delay(MOCK_DELAY);
  const labels = period === 'weekly'
    ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    : period === 'monthly'
    ? ['W1', 'W2', 'W3', 'W4']
    : ['6am', '9am', '12pm', '3pm', '6pm', '9pm'];

  return {
    totalUsers: db.users.filter((u) => u.role === 'user').length,
    activeUsers: db.users.filter((u) => u.status === 'active' && u.role === 'user').length,
    totalVolume: db.rounds.reduce((s, r) => s + r.totalVolume, 0),
    revenue: Math.floor(db.rounds.reduce((s, r) => s + r.totalVolume, 0) * 0.05),
    chartData: labels.map((label) => ({
      label,
      volume: Math.floor(Math.random() * 50000) + 10000,
      revenue: Math.floor(Math.random() * 5000) + 500,
    })),
  };
}

export async function mockGetAdminUsers(): Promise<AdminUser[]> {
  await delay(MOCK_DELAY);
  return db.users
    .filter((u) => u.role === 'user')
    .map((u) => ({
      ...sanitizeUser(u),
      wallet: getWalletByUserId(u.id)?.balance ?? 0,
    }));
}

export async function mockUpdateUserStatus(userId: string, status: 'active' | 'suspended') {
  await delay(MOCK_DELAY);
  const user = getUserById(userId);
  if (!user) throw new Error('User not found');
  user.status = status;
  return sanitizeUser(user);
}

export async function mockGetAdminGames(): Promise<AdminGamesData> {
  await delay(MOCK_DELAY);
  return {
    currentRound: getCurrentRound(),
    history: db.rounds.filter((r) => r.status === 'finished').slice(0, 20),
  };
}

export async function mockAdminSetResult(roundId: number, resultNumber: number) {
  await delay(MOCK_DELAY);
  adminSetResult(roundId, resultNumber);
  return { success: true };
}

export async function mockGetAdminDeposits(): Promise<AdminDeposit[]> {
  await delay(MOCK_DELAY);
  return db.deposits.map((d) => ({
    ...d,
    userName: getUserById(d.userId)?.name ?? 'Unknown',
  }));
}

export async function mockApproveDeposit(id: string) {
  await delay(MOCK_DELAY);
  const dep = db.deposits.find((d) => d.id === id);
  if (!dep) throw new Error('Deposit not found');
  dep.status = 'approved';
  const wallet = getWalletByUserId(dep.userId);
  if (wallet) {
    wallet.balance += dep.amount;
    socketClient.emit('wallet_updated', { userId: dep.userId, balance: wallet.balance });
  }
  const tx = db.transactions.find((t) => t.userId === dep.userId && t.type === 'deposit' && t.amount === dep.amount && t.status === 'pending');
  if (tx) tx.status = 'completed';
  return dep;
}

export async function mockRejectDeposit(id: string) {
  await delay(MOCK_DELAY);
  const dep = db.deposits.find((d) => d.id === id);
  if (!dep) throw new Error('Deposit not found');
  dep.status = 'rejected';
  return dep;
}

export async function mockGetAdminWithdrawals(): Promise<AdminWithdrawal[]> {
  await delay(MOCK_DELAY);
  return db.withdrawals.map((w) => ({
    ...w,
    userName: getUserById(w.userId)?.name ?? 'Unknown',
  }));
}

export async function mockApproveWithdrawal(id: string) {
  await delay(MOCK_DELAY);
  const wd = db.withdrawals.find((w) => w.id === id);
  if (!wd) throw new Error('Withdrawal not found');
  wd.status = 'approved';
  const tx = db.transactions.find((t) => t.userId === wd.userId && t.type === 'withdraw' && t.amount === wd.amount && t.status === 'pending');
  if (tx) tx.status = 'completed';
  return wd;
}

export async function mockRejectWithdrawal(id: string) {
  await delay(MOCK_DELAY);
  const wd = db.withdrawals.find((w) => w.id === id);
  if (!wd) throw new Error('Withdrawal not found');
  wd.status = 'rejected';
  const wallet = getWalletByUserId(wd.userId);
  if (wallet) wallet.balance += wd.amount;
  return wd;
}

export async function mockGetAdminTransactions(): Promise<AdminTransaction[]> {
  await delay(MOCK_DELAY);
  return db.transactions.map((t) => ({
    ...t,
    userName: getUserById(t.userId)?.name ?? 'Unknown',
  }));
}

export async function mockGetPromoBanners(): Promise<import('@/types').PromoBanner[]> {
  await delay(100);
  return db.promoBanners;
}

export async function mockGetRecentResults(limit = 5): Promise<GameRound[]> {
  await delay(100);
  return db.rounds
    .filter((r) => r.status === 'finished' && r.resultColor)
    .slice(0, limit);
}

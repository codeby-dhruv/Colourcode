export const queryKeys = {
  auth: {
    session: ['auth', 'session'] as const,
  },
  game: {
    currentRound: ['game', 'currentRound'] as const,
    history: (filter?: string) => ['game', 'history', filter] as const,
    myBets: (status?: string) => ['game', 'myBets', status] as const,
  },
  wallet: {
    balance: ['wallet', 'balance'] as const,
    transactions: (filter?: string) => ['wallet', 'transactions', filter] as const,
    deposits: ['wallet', 'deposits'] as const,
    withdrawals: ['wallet', 'withdrawals'] as const,
  },
  profile: {
    detail: ['profile', 'detail'] as const,
    vip: ['profile', 'vip'] as const,
  },
  rewards: {
    all: ['rewards'] as const,
  },
  referral: {
    stats: ['referral', 'stats'] as const,
    friends: ['referral', 'friends'] as const,
  },
  notifications: {
    all: ['notifications'] as const,
  },
  support: {
    faq: ['support', 'faq'] as const,
    tickets: ['support', 'tickets'] as const,
    messages: (ticketId: string) => ['support', 'messages', ticketId] as const,
  },
  admin: {
    dashboard: (period?: string) => ['admin', 'dashboard', period] as const,
    users: ['admin', 'users'] as const,
    games: ['admin', 'games'] as const,
    transactions: ['admin', 'transactions'] as const,
    deposits: ['admin', 'deposits'] as const,
    withdrawals: ['admin', 'withdrawals'] as const,
  },
} as const;

export const endpoints = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    verifyOtp: '/auth/verify-otp',
    logout: '/auth/logout',
    session: '/auth/session',
  },
  game: {
    currentRound: '/game/current-round',
    bet: '/game/bet',
    history: '/game/history',
    myBets: '/game/my-bets',
  },
  wallet: {
    balance: '/wallet/balance',
    deposit: '/wallet/deposit',
    withdraw: '/wallet/withdraw',
    transactions: '/wallet/transactions',
  },
  profile: {
    detail: '/profile',
    settings: '/profile/settings',
    vip: '/profile/vip',
  },
  rewards: {
    all: '/rewards',
    claimDaily: '/rewards/daily-bonus',
  },
  referral: {
    stats: '/referral/stats',
    friends: '/referral/friends',
  },
  notifications: {
    all: '/notifications',
    markRead: (id: string) => `/notifications/${id}/read`,
    markAllRead: '/notifications/read-all',
  },
  support: {
    faq: '/support/faq',
    tickets: '/support/tickets',
    messages: (ticketId: string) => `/support/tickets/${ticketId}/messages`,
  },
  admin: {
    dashboard: '/admin/dashboard',
    users: '/admin/users',
    updateUser: (id: string) => `/admin/users/${id}`,
    games: '/admin/games',
    setResult: '/admin/game/result',
    deposits: '/admin/deposits',
    approveDeposit: (id: string) => `/admin/deposits/${id}/approve`,
    rejectDeposit: (id: string) => `/admin/deposits/${id}/reject`,
    withdrawals: '/admin/withdrawals',
    approveWithdrawal: (id: string) => `/admin/withdrawals/${id}/approve`,
    rejectWithdrawal: (id: string) => `/admin/withdrawals/${id}/reject`,
    transactions: '/admin/transactions',
    reports: '/admin/reports',
  },
} as const;

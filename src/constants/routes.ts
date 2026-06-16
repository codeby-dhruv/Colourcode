export const ROUTES = {
  splash: '/splash',
  onboarding: '/onboarding',
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    otp: '/auth/otp',
  },
  home: '/',
  game: {
    root: '/game',
    myBets: '/game/my-bets',
    history: '/game/history',
  },
  wallet: {
    root: '/wallet',
    deposit: '/wallet/deposit',
    withdraw: '/wallet/withdraw',
  },
  profile: {
    root: '/profile',
    vip: '/profile/vip',
  },
  rewards: '/rewards',
  referral: '/referral',
  notifications: '/notifications',
  support: '/support',
  admin: {
    dashboard: '/admin/dashboard',
    users: '/admin/users',
    games: '/admin/games',
    wallet: '/admin/wallet',
    transactions: '/admin/transactions',
    reports: '/admin/reports',
    settings: '/admin/settings',
  },
} as const;

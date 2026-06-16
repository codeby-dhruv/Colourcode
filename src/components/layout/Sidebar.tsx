import { NavLink } from 'react-router-dom';
import {
  Home, Gamepad2, Wallet, Gift, User, History, Users, Bell, HeadphonesIcon,
  LayoutDashboard,
} from 'lucide-react';
import { clsx } from 'clsx';
import { ROUTES } from '@/constants/routes';
import { useAuthStore } from '@/store/authStore';
import { formatINR } from '@/utils/formatters';
import { useQuery } from '@tanstack/react-query';
import { walletService } from '@/features/wallet/services/walletService';
import { queryKeys } from '@/constants/queryKeys';
import { gameService } from '@/features/game/services/gameService';
import { formatCountdown } from '@/utils/formatters';

const mainNav = [
  { to: ROUTES.home, label: 'Dashboard', icon: Home },
  { to: ROUTES.game.root, label: 'Play Game', icon: Gamepad2 },
  { to: ROUTES.game.myBets, label: 'My Bets', icon: History },
  { to: ROUTES.game.history, label: 'History', icon: History },
  { to: ROUTES.wallet.root, label: 'Wallet', icon: Wallet },
  { to: ROUTES.rewards, label: 'Rewards', icon: Gift },
  { to: ROUTES.referral, label: 'Referral', icon: Users },
  { to: ROUTES.notifications, label: 'Notifications', icon: Bell },
  { to: ROUTES.support, label: 'Support', icon: HeadphonesIcon },
  { to: ROUTES.profile.root, label: 'Profile', icon: User },
];

export function Sidebar() {
  const { user } = useAuthStore();
  const { data: wallet } = useQuery({
    queryKey: queryKeys.wallet.balance,
    queryFn: () => walletService.getBalance(user!.id),
    enabled: !!user,
  });
  const { data: round } = useQuery({
    queryKey: queryKeys.game.currentRound,
    queryFn: () => gameService.getCurrentRound(),
    refetchInterval: 1000,
  });

  return (
    <aside className="hidden w-64 shrink-0 flex-col gap-4 lg:flex">
      <div className="glass-card p-4">
        <p className="text-xs uppercase tracking-widest text-accent-light">Live Round</p>
        <p className="mt-1 text-2xl font-bold text-white">#{round?.id ?? '—'}</p>
        <p className="mt-1 text-sm text-accent-light">{round ? formatCountdown(round.countdown) : '--:--'}</p>
      </div>

      <div className="glass-card p-4">
        <p className="text-xs text-slate-400">Balance</p>
        <p className="text-xl font-bold text-white">{formatINR(wallet?.balance ?? 0)}</p>
      </div>

      <nav className="glass-card flex flex-col gap-1 p-2">
        {mainNav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === ROUTES.home}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition',
                isActive ? 'bg-accent/15 text-accent-light' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              )
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export function AdminSidebar() {
  const adminNav = [
    { to: ROUTES.admin.dashboard, label: 'Dashboard', icon: LayoutDashboard },
    { to: ROUTES.admin.users, label: 'Users', icon: User },
    { to: ROUTES.admin.games, label: 'Games', icon: Gamepad2 },
    { to: ROUTES.admin.wallet, label: 'Wallet', icon: Wallet },
    { to: ROUTES.admin.transactions, label: 'Transactions', icon: History },
    { to: ROUTES.admin.reports, label: 'Reports', icon: Gift },
    { to: ROUTES.admin.settings, label: 'Settings', icon: HeadphonesIcon },
  ];

  return (
    <aside className="flex w-64 shrink-0 flex-col gap-2 border-r border-white/10 bg-black/50 p-4">
      <div className="mb-4 px-2">
        <p className="text-xs uppercase tracking-widest text-accent-light">Admin Panel</p>
        <p className="text-lg font-bold text-white">ColorPredict</p>
      </div>
      {adminNav.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            clsx(
              'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition',
              isActive ? 'bg-accent/15 text-accent-light' : 'text-slate-400 hover:bg-white/5 hover:text-white'
            )
          }
        >
          <Icon className="h-4 w-4" />
          {label}
        </NavLink>
      ))}
    </aside>
  );
}

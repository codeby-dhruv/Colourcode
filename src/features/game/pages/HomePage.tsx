import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Gamepad2, History, Wallet, HeadphonesIcon, ArrowDownCircle, ArrowUpCircle, ChevronRight,
} from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { ColorBadge } from '@/components/common/Badge';
import { Loader } from '@/components/common/Loader';
import { useAuthStore } from '@/store/authStore';
import { walletService } from '@/features/wallet/services/walletService';
import { gameService } from '@/features/game/services/gameService';
import { queryKeys } from '@/constants/queryKeys';
import { ROUTES } from '@/constants/routes';
import { formatINR, formatCountdown } from '@/utils/formatters';
import { StatusBadge } from '@/components/common/Badge';

const quickActions = [
  { to: ROUTES.game.root, label: 'Play Game', icon: Gamepad2, color: 'from-accent to-accent-dark' },
  { to: ROUTES.game.history, label: 'History', icon: History, color: 'from-blue-600 to-blue-800' },
  { to: ROUTES.wallet.root, label: 'Wallet', icon: Wallet, color: 'from-green-600 to-green-800' },
  { to: ROUTES.support, label: 'Support', icon: HeadphonesIcon, color: 'from-orange-600 to-orange-800' },
];

export default function HomePage() {
  const user = useAuthStore((s) => s.user);

  const { data: wallet, isLoading: walletLoading } = useQuery({
    queryKey: queryKeys.wallet.balance,
    queryFn: () => walletService.getBalance(user!.id),
    enabled: !!user,
  });

  const { data: round, isLoading: roundLoading } = useQuery({
    queryKey: queryKeys.game.currentRound,
    queryFn: () => gameService.getCurrentRound(),
    refetchInterval: 1000,
  });

  const { data: recentResults } = useQuery({
    queryKey: ['game', 'recentResults'],
    queryFn: () => gameService.getRecentResults(5),
  });

  const { data: banners } = useQuery({
    queryKey: ['promoBanners'],
    queryFn: () => gameService.getPromoBanners(),
  });

  if (walletLoading || roundLoading) return <Loader fullPage />;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Wallet Card */}
      <Card className="bg-gradient-to-br from-accent/20 via-black/50 to-accent-dark/20 border-accent/20">
        <p className="text-xs uppercase tracking-widest text-slate-400">Available Balance</p>
        <p className="mt-1 text-3xl font-bold text-white">{formatINR(wallet?.balance ?? 0)}</p>
        <div className="mt-4 flex gap-3">
          <Link to={ROUTES.wallet.deposit} className="flex-1">
            <Button className="w-full" size="sm">
              <ArrowDownCircle className="h-4 w-4" /> Deposit
            </Button>
          </Link>
          <Link to={ROUTES.wallet.withdraw} className="flex-1">
            <Button variant="secondary" className="w-full" size="sm">
              <ArrowUpCircle className="h-4 w-4" /> Withdraw
            </Button>
          </Link>
        </div>
      </Card>

      {/* Game Card */}
      <Card className="border-accent/30">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-accent-light">Live Round</p>
            <p className="text-2xl font-bold text-white">#{round?.id}</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-mono font-bold text-accent-light">
              {round ? formatCountdown(round.countdown) : '--:--'}
            </p>
            {round && <StatusBadge status={round.status} />}
          </div>
        </div>
        <Link to={ROUTES.game.root}>
          <Button className="mt-4 w-full">Play Now</Button>
        </Link>
      </Card>

      {/* Quick Actions */}
      <div>
        <p className="mb-3 text-sm font-semibold text-slate-400">Quick Actions</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {quickActions.map(({ to, label, icon: Icon, color }) => (
            <Link key={to} to={to}>
              <div className="glass-card flex flex-col items-center gap-2 p-4 text-center hover:bg-white/[0.07]">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${color}`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <span className="text-xs font-medium text-slate-300">{label}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Results */}
      <Card title="Recent Results">
        <div className="space-y-2">
          {recentResults?.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
              <span className="text-sm text-slate-400">Round #{r.id}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm text-white">{r.resultNumber}</span>
                {r.resultColor && <ColorBadge color={r.resultColor} />}
              </div>
            </div>
          ))}
        </div>
        <Link to={ROUTES.game.history} className="mt-3 flex items-center gap-1 text-sm text-accent-light hover:underline">
          View all history <ChevronRight className="h-4 w-4" />
        </Link>
      </Card>

      {/* Promo Banners */}
      {banners && banners.length > 0 && (
        <div className="space-y-3">
          {banners.map((banner) => (
            <Link key={banner.id} to={banner.link ?? '#'}>
              <div className="glass-card bg-gradient-to-r from-accent/10 to-transparent p-4 hover:bg-white/[0.07]">
                <p className="font-semibold text-white">{banner.title}</p>
                <p className="text-sm text-slate-400">{banner.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

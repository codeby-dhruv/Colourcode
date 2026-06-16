import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Loader } from '@/components/common/Loader';
import { Header } from '@/components/layout/Header';
import { useAuthStore } from '@/store/authStore';
import { profileService } from '@/features/profile/services/profileService';
import { queryKeys } from '@/constants/queryKeys';
import { ROUTES } from '@/constants/routes';
import { VIP_TIERS } from '@/constants/vip';
import { formatINR } from '@/utils/formatters';

export default function VipPage() {
  const user = useAuthStore((s) => s.user);

  const { data: vip, isLoading } = useQuery({
    queryKey: queryKeys.profile.vip,
    queryFn: () => profileService.getVip(user!.id),
    enabled: !!user,
  });

  if (isLoading) return <Loader fullPage />;

  const currentTier = VIP_TIERS.find((t) => t.level === (vip?.level ?? 1));
  const nextTier = VIP_TIERS.find((t) => t.level === (vip?.level ?? 1) + 1);
  const progress = nextTier
    ? Math.min(100, ((vip?.xp ?? 0) / nextTier.minDeposit) * 100)
    : 100;

  return (
    <>
      <Header title="VIP Program" showBack backTo={ROUTES.profile.root} />
      <div className="mt-4 space-y-4 animate-fade-in">
        <Card className="bg-gradient-to-br from-accent/20 to-transparent text-center">
          <Badge variant="vip" className="mb-3">{currentTier?.name} VIP</Badge>
          <p className="text-4xl font-bold text-white">Level {vip?.level}</p>
          <p className="mt-1 text-slate-400">{vip?.xp} XP earned</p>
          {nextTier && (
            <div className="mt-4">
              <div className="flex justify-between text-xs text-slate-400">
                <span>{currentTier?.name}</span>
                <span>{nextTier.name}</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-accent to-accent-light" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-1 text-xs text-slate-500">{formatINR(nextTier.minDeposit - (vip?.xp ?? 0))} to next level</p>
            </div>
          )}
        </Card>

        <Card title="Current Benefits">
          <ul className="space-y-2">
            {currentTier?.benefits.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm text-slate-300">
                <span className="text-accent-light">✓</span> {b}
              </li>
            ))}
          </ul>
        </Card>

        <Card title="All VIP Tiers">
          <div className="space-y-3">
            {VIP_TIERS.map((tier) => (
              <div
                key={tier.level}
                className={`rounded-xl border p-3 ${tier.level === vip?.level ? 'border-accent/50 bg-accent/10' : 'border-white/10'}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white">{tier.name}</span>
                  <span className="text-xs text-slate-400">Min {formatINR(tier.minDeposit)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

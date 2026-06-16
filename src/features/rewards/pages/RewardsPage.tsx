import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Gift, CheckCircle2, Circle } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Loader } from '@/components/common/Loader';
import { useAuthStore } from '@/store/authStore';
import { rewardsService } from '@/features/rewards/services/rewardsService';
import { queryKeys } from '@/constants/queryKeys';
import { formatINR } from '@/utils/formatters';

export default function RewardsPage() {
  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: queryKeys.rewards.all,
    queryFn: () => rewardsService.getRewards(user!.id),
    enabled: !!user,
  });

  const claimMutation = useMutation({
    mutationFn: () => rewardsService.claimDailyBonus(user!.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.rewards.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.wallet.balance });
    },
  });

  if (isLoading) return <Loader fullPage />;

  return (
    <div className="space-y-5 animate-fade-in">
      <h1 className="hidden text-2xl font-bold text-white lg:block">Rewards</h1>

      <Card className="bg-gradient-to-br from-accent/20 to-transparent border-accent/20">
        <div className="flex items-center gap-3">
          <Gift className="h-8 w-8 text-accent-light" />
          <div className="flex-1">
            <p className="font-semibold text-white">Daily Bonus</p>
            <p className="text-sm text-slate-400">
              {formatINR(data?.dailyBonus.amount ?? 0)} · Streak: {data?.dailyBonus.streak ?? 0} days
            </p>
          </div>
          <Button
            size="sm"
            disabled={!data?.dailyBonus.available}
            loading={claimMutation.isPending}
            onClick={() => claimMutation.mutate()}
          >
            {data?.dailyBonus.available ? 'Claim' : 'Claimed'}
          </Button>
        </div>
      </Card>

      <Card title="Tasks">
        <div className="space-y-3">
          {data?.tasks.map((task) => (
            <div key={task.id} className="flex items-start gap-3 rounded-xl bg-white/5 p-3">
              {task.completed ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-green-400" />
              ) : (
                <Circle className="h-5 w-5 shrink-0 text-slate-500" />
              )}
              <div className="flex-1">
                <p className="font-medium text-white">{task.title}</p>
                <p className="text-xs text-slate-400">{task.description}</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: `${(task.progress / task.target) * 100}%` }}
                  />
                </div>
                <p className="mt-1 text-xs text-slate-500">{task.progress}/{task.target}</p>
              </div>
              <span className="text-sm font-semibold text-accent-light">{formatINR(task.reward)}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Achievements">
        <div className="grid grid-cols-2 gap-3">
          {data?.achievements.map((ach) => (
            <div
              key={ach.id}
              className={`rounded-xl border p-3 text-center ${ach.unlocked ? 'border-accent/30 bg-accent/10' : 'border-white/10 opacity-50'}`}
            >
              <p className="text-2xl">{ach.icon}</p>
              <p className="mt-1 text-sm font-medium text-white">{ach.title}</p>
              <p className="text-xs text-slate-400">{ach.description}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

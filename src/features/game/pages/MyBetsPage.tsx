import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/common/Card';
import { Tabs } from '@/components/common/Tabs';
import { StatusBadge } from '@/components/common/Badge';
import { Loader } from '@/components/common/Loader';
import { EmptyState } from '@/components/common/EmptyState';
import { Header } from '@/components/layout/Header';
import { useAuthStore } from '@/store/authStore';
import { gameService } from '@/features/game/services/gameService';
import { queryKeys } from '@/constants/queryKeys';
import { ROUTES } from '@/constants/routes';
import { formatINR } from '@/utils/formatters';

export default function MyBetsPage() {
  const [tab, setTab] = useState('active');
  const user = useAuthStore((s) => s.user);

  const { data: bets, isLoading } = useQuery({
    queryKey: queryKeys.game.myBets(tab),
    queryFn: () => gameService.getMyBets(user!.id, tab),
    enabled: !!user,
  });

  return (
    <>
      <div className="lg:hidden">
        <Header title="My Bets" showBack backTo={ROUTES.game.root} />
      </div>
      <div className="space-y-4 animate-fade-in lg:mt-0">
        <h1 className="hidden text-2xl font-bold text-white lg:block">My Bets</h1>
        <Tabs
          tabs={[
            { id: 'active', label: 'Active' },
            { id: 'completed', label: 'Completed' },
          ]}
          active={tab}
          onChange={setTab}
        />
        {isLoading ? (
          <Loader fullPage />
        ) : !bets?.length ? (
          <EmptyState title="No bets yet" message={`No ${tab} bets to show.`} />
        ) : (
          <div className="space-y-3">
            {bets.map((bet) => (
              <Card key={bet.id}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-white">Round #{bet.roundId}</p>
                    <p className="mt-1 text-sm text-slate-400">
                      {bet.color ? `Color: ${bet.color}` : `Number: ${bet.number}`}
                    </p>
                    <p className="text-sm text-slate-400">Amount: {formatINR(bet.amount)}</p>
                  </div>
                  <div className="text-right">
                    <StatusBadge status={bet.status} />
                    {bet.status !== 'active' && (
                      <p className={`mt-2 text-sm font-semibold ${bet.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {bet.profit >= 0 ? '+' : ''}{formatINR(bet.profit)}
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

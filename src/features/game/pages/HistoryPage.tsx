import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/common/Card';
import { FilterPills } from '@/components/common/Tabs';
import { ColorBadge } from '@/components/common/Badge';
import { Loader } from '@/components/common/Loader';
import { EmptyState } from '@/components/common/EmptyState';
import { Header } from '@/components/layout/Header';
import { gameService } from '@/features/game/services/gameService';
import { queryKeys } from '@/constants/queryKeys';
import { ROUTES } from '@/constants/routes';
import { formatDate } from '@/utils/formatters';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'today', label: 'Today' },
  { id: 'week', label: 'Week' },
  { id: 'month', label: 'Month' },
];

export default function HistoryPage() {
  const [filter, setFilter] = useState('all');

  const { data: history, isLoading } = useQuery({
    queryKey: queryKeys.game.history(filter === 'all' ? undefined : filter),
    queryFn: () => gameService.getGameHistory(filter === 'all' ? undefined : filter),
  });

  return (
    <>
      <div className="lg:hidden">
        <Header title="Result History" showBack backTo={ROUTES.home} />
      </div>
      <div className="space-y-4 animate-fade-in">
        <h1 className="hidden text-2xl font-bold text-white lg:block">Result History</h1>
        <FilterPills options={filters} active={filter} onChange={setFilter} />
        {isLoading ? (
          <Loader fullPage />
        ) : !history?.length ? (
          <EmptyState title="No results" message="No game history for this period." />
        ) : (
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-left text-slate-400">
                    <th className="pb-3 pr-4">Round</th>
                    <th className="pb-3 pr-4">Number</th>
                    <th className="pb-3 pr-4">Color</th>
                    <th className="pb-3">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((r) => (
                    <tr key={r.id} className="border-b border-white/5">
                      <td className="py-3 pr-4 font-medium text-white">#{r.id}</td>
                      <td className="py-3 pr-4 font-mono text-white">{r.resultNumber ?? '—'}</td>
                      <td className="py-3 pr-4">
                        {r.resultColor ? <ColorBadge color={r.resultColor} /> : '—'}
                      </td>
                      <td className="py-3 text-slate-400">{formatDate(r.startedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </>
  );
}

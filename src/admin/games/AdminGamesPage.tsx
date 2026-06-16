import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { ColorBadge, StatusBadge } from '@/components/common/Badge';
import { Loader } from '@/components/common/Loader';
import { adminService } from '@/admin/services/adminService';
import { queryKeys } from '@/constants/queryKeys';
import { formatCountdown, formatDate, formatINR } from '@/utils/formatters';
import { GAME_NUMBERS } from '@/constants/game';

export default function AdminGamesPage() {
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: queryKeys.admin.games,
    queryFn: () => adminService.getGames(),
    refetchInterval: 1000,
  });

  const setResultMutation = useMutation({
    mutationFn: ({ roundId, number }: { roundId: number; number: number }) =>
      adminService.setResult(roundId, number),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.games });
      queryClient.invalidateQueries({ queryKey: queryKeys.game.currentRound });
      setSelectedNumber(null);
    },
  });

  if (isLoading) return <Loader fullPage />;

  const round = data?.currentRound;

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">Game Management</h1>

      <Card title="Current Round">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-3xl font-bold text-white">#{round?.id ?? '—'}</p>
            <StatusBadge status={round?.status ?? 'waiting'} />
          </div>
          <p className="text-4xl font-mono font-bold text-accent-light">
            {round ? formatCountdown(round.countdown) : '--:--'}
          </p>
          <div className="text-right text-sm text-slate-400">
            <p>Bets: {round?.totalBets ?? 0}</p>
            <p>Volume: {formatINR(round?.totalVolume ?? 0)}</p>
          </div>
        </div>
      </Card>

      <Card title="Manual Result Override">
        <p className="mb-3 text-sm text-slate-400">Select result number for current round</p>
        <div className="grid grid-cols-5 gap-2">
          {GAME_NUMBERS.map((num) => (
            <button
              key={num}
              onClick={() => setSelectedNumber(num)}
              className={`rounded-xl border py-3 font-mono font-bold transition ${
                selectedNumber === num
                  ? 'border-accent bg-accent/20 text-white'
                  : 'border-white/10 text-slate-400 hover:bg-white/5'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
        {selectedNumber !== null && round && (
          <Button
            className="mt-4"
            loading={setResultMutation.isPending}
            onClick={() => setResultMutation.mutate({ roundId: round.id, number: selectedNumber })}
          >
            Set Result: {selectedNumber}
          </Button>
        )}
      </Card>

      <Card title="Round History">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-slate-400">
                <th className="pb-3 pr-4">Round</th>
                <th className="pb-3 pr-4">Number</th>
                <th className="pb-3 pr-4">Color</th>
                <th className="pb-3 pr-4">Volume</th>
                <th className="pb-3">Time</th>
              </tr>
            </thead>
            <tbody>
              {data?.history.map((r) => (
                <tr key={r.id} className="border-b border-white/5">
                  <td className="py-3 pr-4 text-white">#{r.id}</td>
                  <td className="py-3 pr-4 font-mono">{r.resultNumber ?? '—'}</td>
                  <td className="py-3 pr-4">{r.resultColor ? <ColorBadge color={r.resultColor} /> : '—'}</td>
                  <td className="py-3 pr-4 text-slate-300">{formatINR(r.totalVolume)}</td>
                  <td className="py-3 text-slate-400">{formatDate(r.startedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

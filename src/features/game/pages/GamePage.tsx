import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Lock } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { ConfirmModal } from '@/components/common/Modal';
import { ColorBadge, StatusBadge } from '@/components/common/Badge';
import { Loader } from '@/components/common/Loader';
import { ErrorState } from '@/components/common/ErrorState';
import { useAuthStore } from '@/store/authStore';
import { useGameStore } from '@/store/gameStore';
import { gameService } from '@/features/game/services/gameService';
import { queryKeys } from '@/constants/queryKeys';
import { BET_AMOUNTS, GAME_COLORS, GAME_NUMBERS } from '@/constants/game';
import { formatCountdown, formatINR } from '@/utils/formatters';
import type { GameColor } from '@/types';
import { clsx } from 'clsx';

const colorStyles: Record<GameColor, string> = {
  Red: 'border-game-red/50 bg-game-red/10 hover:bg-game-red/20 data-[selected=true]:ring-2 data-[selected=true]:ring-game-red',
  Green: 'border-game-green/50 bg-game-green/10 hover:bg-game-green/20 data-[selected=true]:ring-2 data-[selected=true]:ring-game-green',
  Violet: 'border-game-violet/50 bg-game-violet/10 hover:bg-game-violet/20 data-[selected=true]:ring-2 data-[selected=true]:ring-game-violet',
};

export default function GamePage() {
  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();
  const [betError, setBetError] = useState('');

  const {
    selectedColor, selectedNumber, betAmount, showConfirmModal,
    showResultAnimation, lastResult,
    setColor, setNumber, setBetAmount, setShowConfirmModal, resetSelection,
  } = useGameStore();

  const { data: round, isLoading, error, refetch } = useQuery({
    queryKey: queryKeys.game.currentRound,
    queryFn: () => gameService.getCurrentRound(),
    refetchInterval: 1000,
  });

  const { data: recentResults } = useQuery({
    queryKey: ['game', 'recentResults'],
    queryFn: () => gameService.getRecentResults(8),
  });

  const { data: myBets } = useQuery({
    queryKey: queryKeys.game.myBets('active'),
    queryFn: () => gameService.getMyBets(user!.id, 'active'),
    enabled: !!user,
  });

  const placeBetMutation = useMutation({
    mutationFn: () =>
      gameService.placeBet(user!.id, {
        color: selectedColor ?? undefined,
        number: selectedNumber ?? undefined,
        amount: betAmount,
      }),
    onSuccess: () => {
      setShowConfirmModal(false);
      resetSelection();
      queryClient.invalidateQueries({ queryKey: queryKeys.wallet.balance });
      queryClient.invalidateQueries({ queryKey: queryKeys.game.myBets('active') });
    },
    onError: (e: Error) => setBetError(e.message),
  });

  if (isLoading) return <Loader fullPage />;
  if (error) return <ErrorState message="Failed to load game" onRetry={() => refetch()} />;

  const isLocked = round && round.countdown <= 5;
  const canBet = round?.status === 'running' && !isLocked && (selectedColor || selectedNumber !== null);

  const confirmMessage = selectedColor
    ? `Bet ${formatINR(betAmount)} on ${selectedColor}`
    : `Bet ${formatINR(betAmount)} on number ${selectedNumber}`;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Result Animation Overlay */}
      <AnimatePresence>
        {showResultAnimation && lastResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          >
            <div className="text-center">
              <p className="text-sm uppercase tracking-widest text-accent-light">Result</p>
              <p className="mt-2 text-7xl font-black text-white">{lastResult.number}</p>
              <ColorBadge color={lastResult.color} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Round Header */}
      <Card className="border-accent/30">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Round</p>
            <p className="text-2xl font-bold text-white">#{round?.id}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-3xl font-mono font-bold text-accent-light">
              {isLocked ? <Lock className="h-5 w-5 text-yellow-400" /> : <Clock className="h-5 w-5" />}
              {round ? formatCountdown(round.countdown) : '--:--'}
            </div>
            {round && <StatusBadge status={isLocked ? 'waiting' : round.status} />}
          </div>
        </div>
      </Card>

      {/* Recent Results Strip */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {recentResults?.map((r) => (
          <div key={r.id} className="flex shrink-0 flex-col items-center rounded-xl bg-white/5 px-3 py-2">
            <span className="font-mono text-sm font-bold text-white">{r.resultNumber}</span>
            {r.resultColor && <ColorBadge color={r.resultColor} />}
          </div>
        ))}
      </div>

      {/* Color Selection */}
      <Card title="Pick a Color" subtitle="2x payout · Violet 4.5x">
        <div className="grid grid-cols-3 gap-3">
          {GAME_COLORS.map((color) => (
            <button
              key={color}
              data-selected={selectedColor === color}
              onClick={() => setColor(color)}
              disabled={isLocked}
              className={clsx(
                'rounded-xl border p-4 text-center font-semibold transition tap-target',
                colorStyles[color],
                'text-white disabled:opacity-50'
              )}
            >
              {color}
            </button>
          ))}
        </div>
      </Card>

      {/* Number Selection */}
      <Card title="Pick a Number" subtitle="9x payout">
        <div className="grid grid-cols-5 gap-2">
          {GAME_NUMBERS.map((num) => (
            <button
              key={num}
              data-selected={selectedNumber === num}
              onClick={() => setNumber(num)}
              disabled={isLocked}
              className={clsx(
                'rounded-xl border border-white/10 bg-white/5 py-3 font-mono font-bold text-white transition tap-target',
                'hover:bg-white/10 disabled:opacity-50',
                selectedNumber === num && 'ring-2 ring-accent bg-accent/20'
              )}
            >
              {num}
            </button>
          ))}
        </div>
      </Card>

      {/* Bet Amount */}
      <Card title="Bet Amount">
        <div className="flex flex-wrap gap-2">
          {BET_AMOUNTS.map((amount) => (
            <button
              key={amount}
              onClick={() => setBetAmount(amount)}
              className={clsx(
                'rounded-full px-4 py-2 text-sm font-semibold transition',
                betAmount === amount
                  ? 'bg-accent text-white shadow-glowSm'
                  : 'glass text-slate-300 hover:text-white'
              )}
            >
              {formatINR(amount)}
            </button>
          ))}
        </div>
        {betError && <p className="mt-3 text-sm text-red-400">{betError}</p>}
        <Button
          className="mt-4 w-full"
          disabled={!canBet}
          onClick={() => { setBetError(''); setShowConfirmModal(true); }}
        >
          {isLocked ? 'Betting Locked' : 'Place Bet'}
        </Button>
      </Card>

      {/* Active Bets */}
      {myBets && myBets.length > 0 && (
        <Card title="My Active Bets">
          <div className="space-y-2">
            {myBets.map((bet) => (
              <div key={bet.id} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
                <div>
                  <p className="text-sm text-white">Round #{bet.roundId}</p>
                  <p className="text-xs text-slate-400">
                    {bet.color ?? `Number ${bet.number}`} · {formatINR(bet.amount)}
                  </p>
                </div>
                <StatusBadge status={bet.status} />
              </div>
            ))}
          </div>
        </Card>
      )}

      <ConfirmModal
        open={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={() => placeBetMutation.mutate()}
        title="Confirm Bet"
        message={confirmMessage}
        confirmLabel="Confirm Bet"
        loading={placeBetMutation.isPending}
      />
    </div>
  );
}

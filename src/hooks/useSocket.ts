import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { socketClient } from '@/services/socketClient';
import { queryKeys } from '@/constants/queryKeys';
import type { ResultDeclaredPayload, WalletUpdatedPayload, TimerUpdatePayload } from '@/types/socket';
import { useGameStore } from '@/store/gameStore';
import type { GameColor } from '@/types';

export function useSocketEvents(userId?: string) {
  const queryClient = useQueryClient();
  const { setLastResult, setShowResultAnimation } = useGameStore();

  useEffect(() => {
    socketClient.connect();

    const onTimerUpdate = (_payload: TimerUpdatePayload) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.game.currentRound });
    };

    const onResultDeclared = (payload: ResultDeclaredPayload) => {
      setLastResult({ number: payload.resultNumber, color: payload.resultColor as GameColor });
      setShowResultAnimation(true);
      queryClient.invalidateQueries({ queryKey: queryKeys.game.currentRound });
      queryClient.invalidateQueries({ queryKey: queryKeys.game.history() });
      queryClient.invalidateQueries({ queryKey: queryKeys.game.myBets() });
      setTimeout(() => setShowResultAnimation(false), 4000);
    };

    const onWalletUpdated = (payload: WalletUpdatedPayload) => {
      if (userId && payload.userId === userId) {
        queryClient.invalidateQueries({ queryKey: queryKeys.wallet.balance });
        queryClient.invalidateQueries({ queryKey: queryKeys.wallet.transactions() });
      }
    };

    const onRoundStarted = () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.game.currentRound });
    };

    socketClient.on('timer_update', onTimerUpdate as (p: unknown) => void);
    socketClient.on('result_declared', onResultDeclared as (p: unknown) => void);
    socketClient.on('wallet_updated', onWalletUpdated as (p: unknown) => void);
    socketClient.on('round_started', onRoundStarted as (p: unknown) => void);

    return () => {
      socketClient.off('timer_update', onTimerUpdate as (p: unknown) => void);
      socketClient.off('result_declared', onResultDeclared as (p: unknown) => void);
      socketClient.off('wallet_updated', onWalletUpdated as (p: unknown) => void);
      socketClient.off('round_started', onRoundStarted as (p: unknown) => void);
    };
  }, [userId, queryClient, setLastResult, setShowResultAnimation]);
}

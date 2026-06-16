import { ROUND_DURATION, getColorForNumber } from '@/constants/game';
import { db, getCurrentRound } from '@/services/mockDatabase';
import { generateId } from '@/utils/formatters';
import { socketClient } from '@/services/socketClient';
import type { Bet, GameColor, GameRound } from '@/types';

let engineStarted = false;
let intervalId: ReturnType<typeof setInterval> | null = null;

export function startGameEngine(): void {
  if (engineStarted) return;
  engineStarted = true;

  intervalId = setInterval(() => {
    const round = getCurrentRound();
    if (!round) return;

    if (round.status === 'running') {
      round.countdown -= 1;

      socketClient.emit('timer_update', {
        roundId: round.id,
        countdown: round.countdown,
        status: round.status,
      });

      if (round.countdown <= 5) {
        socketClient.emit('bet_locked', { roundId: round.id });
      }

      if (round.countdown <= 0) {
        declareResult(round.id);
      }
    }
  }, 1000);
}

export function stopGameEngine(): void {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
  engineStarted = false;
}

export function declareResult(roundId: number, overrideNumber?: number): void {
  const round = db.rounds.find((r) => r.id === roundId);
  if (!round || round.status === 'finished') return;

  const resultNumber = overrideNumber ?? Math.floor(Math.random() * 10);
  const resultColor = getColorForNumber(resultNumber);

  round.status = 'finished';
  round.resultNumber = resultNumber;
  round.resultColor = resultColor;
  round.finishedAt = new Date().toISOString();
  round.countdown = 0;

  settleBets(roundId, resultNumber, resultColor);

  socketClient.emit('result_declared', {
    roundId,
    resultNumber,
    resultColor,
  });

  startNewRound(roundId + 1);
}

function settleBets(roundId: number, resultNumber: number, resultColor: GameColor): void {
  const roundBets = db.bets.filter((b: Bet) => b.roundId === roundId && b.status === 'active');

  for (const bet of roundBets) {
    let won = false;
    let multiplier = 0;

    if (bet.number !== undefined && bet.number === resultNumber) {
      won = true;
      multiplier = 9;
    } else if (bet.color && bet.color === resultColor) {
      won = true;
      multiplier = resultColor === 'Violet' ? 4.5 : 2;
    }

    if (won) {
      bet.status = 'won';
      bet.profit = bet.amount * multiplier - bet.amount;
      const wallet = db.wallets.find((w) => w.userId === bet.userId);
      if (wallet) {
        wallet.balance += bet.amount * multiplier;
        socketClient.emit('wallet_updated', { userId: bet.userId, balance: wallet.balance });
      }
      db.transactions.push({
        id: generateId('tx-'),
        userId: bet.userId,
        type: 'winning',
        amount: bet.amount * multiplier,
        status: 'completed',
        createdAt: new Date().toISOString(),
      });
    } else {
      bet.status = 'lost';
      bet.profit = -bet.amount;
    }
  }
}

function startNewRound(id: number): void {
  const newRound: GameRound = {
    id,
    status: 'running',
    countdown: ROUND_DURATION,
    startedAt: new Date().toISOString(),
    totalBets: 0,
    totalVolume: 0,
  };
  db.rounds.unshift(newRound);

  socketClient.emit('round_started', {
    roundId: id,
    countdown: ROUND_DURATION,
  });
}

export function adminSetResult(roundId: number, resultNumber: number): void {
  declareResult(roundId, resultNumber);
}

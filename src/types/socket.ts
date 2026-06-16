export type SocketEvent =
  | 'round_started'
  | 'timer_update'
  | 'bet_locked'
  | 'result_declared'
  | 'wallet_updated';

export interface RoundStartedPayload {
  roundId: number;
  countdown: number;
}

export interface TimerUpdatePayload {
  roundId: number;
  countdown: number;
  status: string;
}

export interface BetLockedPayload {
  roundId: number;
}

export interface ResultDeclaredPayload {
  roundId: number;
  resultNumber: number;
  resultColor: string;
}

export interface WalletUpdatedPayload {
  userId: string;
  balance: number;
}

export type SocketEventMap = {
  round_started: RoundStartedPayload;
  timer_update: TimerUpdatePayload;
  bet_locked: BetLockedPayload;
  result_declared: ResultDeclaredPayload;
  wallet_updated: WalletUpdatedPayload;
};

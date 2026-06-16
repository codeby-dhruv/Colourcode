import { isMockMode } from '@/constants/config';
import { apiClient } from '@/services/apiClient';
import { endpoints } from '@/services/endpoints';
import * as mock from '@/services/mockApi';
import type { Bet, GameColor, GameRound, PromoBanner } from '@/types';

export const gameService = {
  getCurrentRound(): Promise<GameRound> {
    return isMockMode ? mock.mockGetCurrentRound() : apiClient.get(endpoints.game.currentRound).then((r) => r.data);
  },

  placeBet(userId: string, data: { color?: GameColor; number?: number; amount: number }): Promise<Bet> {
    return isMockMode
      ? mock.mockPlaceBet(userId, data)
      : apiClient.post(endpoints.game.bet, data).then((r) => r.data);
  },

  getGameHistory(filter?: string): Promise<GameRound[]> {
    return isMockMode
      ? mock.mockGetGameHistory(filter)
      : apiClient.get(endpoints.game.history, { params: { filter } }).then((r) => r.data);
  },

  getMyBets(userId: string, status?: string): Promise<Bet[]> {
    return isMockMode
      ? mock.mockGetMyBets(userId, status)
      : apiClient.get(endpoints.game.myBets, { params: { status } }).then((r) => r.data);
  },

  getRecentResults(limit?: number): Promise<GameRound[]> {
    return mock.mockGetRecentResults(limit);
  },

  getPromoBanners(): Promise<PromoBanner[]> {
    return mock.mockGetPromoBanners();
  },
};

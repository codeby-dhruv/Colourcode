import { isMockMode } from '@/constants/config';
import { apiClient } from '@/services/apiClient';
import { endpoints } from '@/services/endpoints';
import * as mock from '@/services/mockApi';
import type { Achievement, DailyBonus, ReferralFriend, RewardTask } from '@/types';

export interface RewardsData {
  dailyBonus: DailyBonus;
  tasks: RewardTask[];
  achievements: Achievement[];
}

export const rewardsService = {
  getRewards(userId: string): Promise<RewardsData> {
    return isMockMode ? mock.mockGetRewards(userId) : apiClient.get(endpoints.rewards.all).then((r) => r.data);
  },

  claimDailyBonus(userId: string): Promise<{ amount: number; streak: number }> {
    return isMockMode
      ? mock.mockClaimDailyBonus(userId)
      : apiClient.post(endpoints.rewards.claimDaily).then((r) => r.data);
  },
};

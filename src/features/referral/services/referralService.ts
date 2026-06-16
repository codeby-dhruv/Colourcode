import { isMockMode } from '@/constants/config';
import { apiClient } from '@/services/apiClient';
import { endpoints } from '@/services/endpoints';
import * as mock from '@/services/mockApi';
import type { ReferralFriend } from '@/types';

export interface ReferralStats {
  referralCode: string;
  totalFriends: number;
  activeFriends: number;
  totalCommission: number;
}

export const referralService = {
  getReferralStats(userId: string): Promise<ReferralStats> {
    return isMockMode
      ? mock.mockGetReferralStats(userId)
      : apiClient.get(endpoints.referral.stats).then((r) => r.data);
  },

  getFriends(): Promise<ReferralFriend[]> {
    return isMockMode ? mock.mockGetFriends() : apiClient.get(endpoints.referral.friends).then((r) => r.data);
  },
};

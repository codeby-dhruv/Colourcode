import { isMockMode } from '@/constants/config';
import { apiClient } from '@/services/apiClient';
import { endpoints } from '@/services/endpoints';
import * as mock from '@/services/mockApi';

export const profileService = {
  getProfile: (userId: string) =>
    isMockMode ? mock.mockGetProfile(userId) : apiClient.get(endpoints.profile.detail).then((r) => r.data),

  updateSettings: (userId: string, settings: Partial<{ language: string }>) =>
    isMockMode
      ? mock.mockUpdateSettings(userId, settings)
      : apiClient.put(endpoints.profile.settings, settings).then((r) => r.data),

  getVip: (userId: string) =>
    isMockMode ? mock.mockGetVip(userId) : apiClient.get(endpoints.profile.vip).then((r) => r.data),
};

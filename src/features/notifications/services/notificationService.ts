import { isMockMode } from '@/constants/config';
import { apiClient } from '@/services/apiClient';
import { endpoints } from '@/services/endpoints';
import * as mock from '@/services/mockApi';
import type { Notification } from '@/types';

export const notificationService = {
  getNotifications(userId: string): Promise<Notification[]> {
    return isMockMode
      ? mock.mockGetNotifications(userId)
      : apiClient.get(endpoints.notifications.all).then((r) => r.data);
  },

  markRead(id: string): Promise<{ success: boolean }> {
    return isMockMode
      ? mock.mockMarkNotificationRead(id)
      : apiClient.post(endpoints.notifications.markRead(id)).then((r) => r.data);
  },

  markAllRead(userId: string): Promise<{ success: boolean }> {
    return isMockMode
      ? mock.mockMarkAllNotificationsRead(userId)
      : apiClient.post(endpoints.notifications.markAllRead).then((r) => r.data);
  },
};

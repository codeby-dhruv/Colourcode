import { isMockMode } from '@/constants/config';
import { apiClient } from '@/services/apiClient';
import { endpoints } from '@/services/endpoints';
import * as mock from '@/services/mockApi';
import type { AuthSession } from '@/types';
import type { LoginForm, RegisterForm } from '@/utils/validators';

export const authService = {
  async login(data: LoginForm): Promise<AuthSession> {
    if (isMockMode) return mock.mockLogin(data.identifier, data.password);
    const res = await apiClient.post(endpoints.auth.login, data);
    return res.data;
  },

  async register(data: RegisterForm): Promise<{ requiresOtp: boolean; userId: string }> {
    if (isMockMode) return mock.mockRegister(data);
    const res = await apiClient.post(endpoints.auth.register, data);
    return res.data;
  },

  async verifyOtp(userId: string, otp: string): Promise<AuthSession> {
    if (isMockMode) return mock.mockVerifyOtp(userId, otp);
    const res = await apiClient.post(endpoints.auth.verifyOtp, { userId, otp });
    return res.data;
  },

  async getSession(userId: string): Promise<AuthSession | null> {
    if (isMockMode) return mock.mockGetSession(userId);
    const res = await apiClient.get(endpoints.auth.session);
    return res.data;
  },

  async logout(): Promise<void> {
    if (!isMockMode) await apiClient.post(endpoints.auth.logout);
  },
};

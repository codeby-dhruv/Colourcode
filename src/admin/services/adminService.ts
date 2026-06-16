import { isMockMode } from '@/constants/config';
import { apiClient } from '@/services/apiClient';
import { endpoints } from '@/services/endpoints';
import * as mock from '@/services/mockApi';
import type {
  AdminDashboardStats,
  AdminUser,
  AdminDeposit,
  AdminWithdrawal,
  AdminTransaction,
  AdminGamesData,
  User,
  DepositRequest,
  WithdrawRequest,
} from '@/types';

export const adminService = {
  getDashboard(period?: string): Promise<AdminDashboardStats> {
    return isMockMode
      ? mock.mockGetAdminDashboard(period)
      : apiClient.get(endpoints.admin.dashboard, { params: { period } }).then((r) => r.data);
  },

  getUsers(): Promise<AdminUser[]> {
    return isMockMode ? mock.mockGetAdminUsers() : apiClient.get(endpoints.admin.users).then((r) => r.data);
  },

  updateUserStatus(userId: string, status: 'active' | 'suspended'): Promise<Omit<User, 'password'>> {
    return isMockMode
      ? mock.mockUpdateUserStatus(userId, status)
      : apiClient.patch(endpoints.admin.updateUser(userId), { status }).then((r) => r.data);
  },

  getGames(): Promise<AdminGamesData> {
    return isMockMode ? mock.mockGetAdminGames() : apiClient.get(endpoints.admin.games).then((r) => r.data);
  },

  setResult(roundId: number, resultNumber: number): Promise<{ success: boolean }> {
    return isMockMode
      ? mock.mockAdminSetResult(roundId, resultNumber)
      : apiClient.post(endpoints.admin.setResult, { roundId, resultNumber }).then((r) => r.data);
  },

  getDeposits(): Promise<AdminDeposit[]> {
    return isMockMode ? mock.mockGetAdminDeposits() : apiClient.get(endpoints.admin.deposits).then((r) => r.data);
  },

  approveDeposit(id: string): Promise<DepositRequest> {
    return isMockMode
      ? mock.mockApproveDeposit(id)
      : apiClient.post(endpoints.admin.approveDeposit(id)).then((r) => r.data);
  },

  rejectDeposit(id: string): Promise<DepositRequest> {
    return isMockMode
      ? mock.mockRejectDeposit(id)
      : apiClient.post(endpoints.admin.rejectDeposit(id)).then((r) => r.data);
  },

  getWithdrawals(): Promise<AdminWithdrawal[]> {
    return isMockMode
      ? mock.mockGetAdminWithdrawals()
      : apiClient.get(endpoints.admin.withdrawals).then((r) => r.data);
  },

  approveWithdrawal(id: string): Promise<WithdrawRequest> {
    return isMockMode
      ? mock.mockApproveWithdrawal(id)
      : apiClient.post(endpoints.admin.approveWithdrawal(id)).then((r) => r.data);
  },

  rejectWithdrawal(id: string): Promise<WithdrawRequest> {
    return isMockMode
      ? mock.mockRejectWithdrawal(id)
      : apiClient.post(endpoints.admin.rejectWithdrawal(id)).then((r) => r.data);
  },

  getTransactions(): Promise<AdminTransaction[]> {
    return isMockMode
      ? mock.mockGetAdminTransactions()
      : apiClient.get(endpoints.admin.transactions).then((r) => r.data);
  },
};

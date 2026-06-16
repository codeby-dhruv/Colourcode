import { isMockMode } from '@/constants/config';
import { apiClient } from '@/services/apiClient';
import { endpoints } from '@/services/endpoints';
import * as mock from '@/services/mockApi';
import type { Wallet, Transaction, DepositRequest, WithdrawRequest } from '@/types';

export const walletService = {
  getBalance(userId: string): Promise<Wallet> {
    return isMockMode ? mock.mockGetBalance(userId) : apiClient.get(endpoints.wallet.balance).then((r) => r.data);
  },

  deposit(userId: string, data: { amount: number; method: string; proofFile?: string }): Promise<DepositRequest> {
    return isMockMode
      ? mock.mockDeposit(userId, data)
      : apiClient.post(endpoints.wallet.deposit, data).then((r) => r.data);
  },

  withdraw(userId: string, data: { amount: number; bankDetails: string }): Promise<WithdrawRequest> {
    return isMockMode
      ? mock.mockWithdraw(userId, data)
      : apiClient.post(endpoints.wallet.withdraw, data).then((r) => r.data);
  },

  getTransactions(userId: string, filter?: string): Promise<Transaction[]> {
    return isMockMode
      ? mock.mockGetTransactions(userId, filter)
      : apiClient.get(endpoints.wallet.transactions, { params: { filter } }).then((r) => r.data);
  },
};

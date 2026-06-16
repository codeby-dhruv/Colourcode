import { isMockMode } from '@/constants/config';
import { apiClient } from '@/services/apiClient';
import { endpoints } from '@/services/endpoints';
import * as mock from '@/services/mockApi';
import type { ChatMessage, FaqItem, SupportTicket } from '@/types';

export const supportService = {
  getFaq(): Promise<FaqItem[]> {
    return isMockMode ? mock.mockGetFaq() : apiClient.get(endpoints.support.faq).then((r) => r.data);
  },

  createTicket(userId: string, subject: string): Promise<SupportTicket> {
    return isMockMode
      ? mock.mockCreateTicket(userId, subject)
      : apiClient.post(endpoints.support.tickets, { subject }).then((r) => r.data);
  },

  getTickets(userId: string): Promise<SupportTicket[]> {
    return isMockMode
      ? mock.mockGetTickets(userId)
      : apiClient.get(endpoints.support.tickets).then((r) => r.data);
  },

  getMessages(ticketId: string): Promise<ChatMessage[]> {
    return isMockMode
      ? mock.mockGetMessages(ticketId)
      : apiClient.get(endpoints.support.messages(ticketId)).then((r) => r.data);
  },

  sendMessage(ticketId: string, userId: string, message: string): Promise<ChatMessage> {
    return isMockMode
      ? mock.mockSendMessage(ticketId, userId, message)
      : apiClient.post(endpoints.support.messages(ticketId), { message }).then((r) => r.data);
  },
};

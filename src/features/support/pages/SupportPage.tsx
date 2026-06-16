import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { ChevronDown, ChevronUp, MessageSquare, Send } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { Loader } from '@/components/common/Loader';
import { Header } from '@/components/layout/Header';
import { useAuthStore } from '@/store/authStore';
import { supportService } from '@/features/support/services/supportService';
import { queryKeys } from '@/constants/queryKeys';
import { ROUTES } from '@/constants/routes';
import { clsx } from 'clsx';

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [ticketSubject, setTicketSubject] = useState('');
  const [chatMessage, setChatMessage] = useState('');
  const [activeTicket, setActiveTicket] = useState<string | null>(null);
  const user = useAuthStore((s) => s.user);

  const { data: faq, isLoading } = useQuery({
    queryKey: queryKeys.support.faq,
    queryFn: () => supportService.getFaq(),
  });

  const { data: messages, refetch: refetchMessages } = useQuery({
    queryKey: queryKeys.support.messages(activeTicket ?? ''),
    queryFn: () => supportService.getMessages(activeTicket!),
    enabled: !!activeTicket,
  });

  const createTicketMutation = useMutation({
    mutationFn: (subject: string) => supportService.createTicket(user!.id, subject),
    onSuccess: (ticket) => {
      setActiveTicket(ticket.id);
      setTicketSubject('');
    },
  });

  const sendMessageMutation = useMutation({
    mutationFn: (msg: string) => supportService.sendMessage(activeTicket!, user!.id, msg),
    onSuccess: () => {
      setChatMessage('');
      refetchMessages();
    },
  });

  return (
    <>
      <Header title="Support" showBack backTo={ROUTES.home} />
      <div className="mt-4 space-y-4 animate-fade-in lg:mt-0">
        <h1 className="hidden text-2xl font-bold text-white lg:block">Support Center</h1>

        <Card title="FAQ">
          {isLoading ? (
            <Loader />
          ) : (
            <div className="space-y-2">
              {faq?.map((item) => (
                <div key={item.id} className="rounded-xl border border-white/10">
                  <button
                    className="flex w-full items-center justify-between px-4 py-3 text-left"
                    onClick={() => setOpenFaq(openFaq === item.id ? null : item.id)}
                  >
                    <span className="text-sm font-medium text-white">{item.question}</span>
                    {openFaq === item.id ? (
                      <ChevronUp className="h-4 w-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-400" />
                    )}
                  </button>
                  {openFaq === item.id && (
                    <p className="border-t border-white/10 px-4 py-3 text-sm text-slate-400">{item.answer}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card title="Create Ticket">
          <div className="flex gap-2">
            <Input
              placeholder="Describe your issue..."
              value={ticketSubject}
              onChange={(e) => setTicketSubject(e.target.value)}
            />
            <Button
              disabled={!ticketSubject.trim()}
              loading={createTicketMutation.isPending}
              onClick={() => createTicketMutation.mutate(ticketSubject)}
            >
              Submit
            </Button>
          </div>
        </Card>

        {activeTicket && (
          <Card title="Chat">
            <div className="mb-3 max-h-60 space-y-2 overflow-y-auto">
              {messages?.map((msg) => (
                <div
                  key={msg.id}
                  className={clsx(
                    'max-w-[80%] rounded-xl px-3 py-2 text-sm',
                    msg.isAgent
                      ? 'mr-auto bg-white/10 text-slate-300'
                      : 'ml-auto bg-accent/20 text-white'
                  )}
                >
                  <p className="text-xs font-medium opacity-70">{msg.senderName}</p>
                  <p>{msg.message}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Type a message..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && chatMessage.trim() && sendMessageMutation.mutate(chatMessage)}
              />
              <Button
                size="sm"
                disabled={!chatMessage.trim()}
                loading={sendMessageMutation.isPending}
                onClick={() => sendMessageMutation.mutate(chatMessage)}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        )}

        {!activeTicket && (
          <Card className="flex items-center gap-3 text-center">
            <MessageSquare className="h-8 w-8 text-accent-light" />
            <p className="text-sm text-slate-400">Create a ticket above to start a chat with our support team.</p>
          </Card>
        )}
      </div>
    </>
  );
}

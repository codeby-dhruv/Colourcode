import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Bell } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Loader } from '@/components/common/Loader';
import { EmptyState } from '@/components/common/EmptyState';
import { Header } from '@/components/layout/Header';
import { useAuthStore } from '@/store/authStore';
import { notificationService } from '@/features/notifications/services/notificationService';
import { queryKeys } from '@/constants/queryKeys';
import { ROUTES } from '@/constants/routes';
import { formatDate } from '@/utils/formatters';
import { clsx } from 'clsx';

export default function NotificationsPage() {
  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();

  const { data: notifications, isLoading } = useQuery({
    queryKey: queryKeys.notifications.all,
    queryFn: () => notificationService.getNotifications(user!.id),
    enabled: !!user,
  });

  const markAllMutation = useMutation({
    mutationFn: () => notificationService.markAllRead(user!.id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.notifications.all }),
  });

  return (
    <>
      <Header title="Notifications" showBack backTo={ROUTES.home} />
      <div className="mt-4 space-y-4 animate-fade-in lg:mt-0">
        <div className="hidden items-center justify-between lg:flex">
          <h1 className="text-2xl font-bold text-white">Notifications</h1>
          <Button variant="ghost" size="sm" onClick={() => markAllMutation.mutate()}>
            Mark all read
          </Button>
        </div>

        {isLoading ? (
          <Loader fullPage />
        ) : !notifications?.length ? (
          <EmptyState title="All caught up" message="No notifications to show." />
        ) : (
          <div className="space-y-2">
            {notifications.map((n) => (
              <Card
                key={n.id}
                className={clsx('!p-3', !n.read && 'border-accent/30 bg-accent/5')}
              >
                <div className="flex gap-3">
                  <Bell className={clsx('h-5 w-5 shrink-0', n.read ? 'text-slate-500' : 'text-accent-light')} />
                  <div>
                    <p className="font-medium text-white">{n.title}</p>
                    <p className="mt-0.5 text-sm text-slate-400">{n.body}</p>
                    <p className="mt-1 text-xs text-slate-600">{formatDate(n.createdAt)}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

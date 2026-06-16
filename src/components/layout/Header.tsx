import { Link } from 'react-router-dom';
import { Bell, ChevronLeft } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useQuery } from '@tanstack/react-query';
import { notificationService } from '@/features/notifications/services/notificationService';
import { queryKeys } from '@/constants/queryKeys';
import { ROUTES } from '@/constants/routes';
import { Badge } from '@/components/common/Badge';
import { VIP_TIERS } from '@/constants/vip';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  backTo?: string;
}

export function Header({ title, showBack, backTo }: HeaderProps) {
  const { user } = useAuthStore();
  const { data: notifications } = useQuery({
    queryKey: queryKeys.notifications.all,
    queryFn: () => notificationService.getNotifications(user!.id),
    enabled: !!user,
  });

  const unread = notifications?.filter((n) => !n.read).length ?? 0;
  const vipName = VIP_TIERS.find((t) => t.level === user?.vipLevel)?.name ?? 'Bronze';

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-black/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        {showBack && backTo ? (
          <Link to={backTo} className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white">
            <ChevronLeft className="h-5 w-5" />
          </Link>
        ) : (
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-dark text-sm font-bold text-white">
              {user?.name?.charAt(0) ?? 'U'}
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{user?.name ?? 'Guest'}</p>
              <Badge variant="vip" className="mt-0.5">{vipName} VIP</Badge>
            </div>
          </div>
        )}

        {title && <h1 className="flex-1 text-center text-lg font-semibold text-white">{title}</h1>}

        <Link
          to={ROUTES.notifications}
          className="relative ml-auto rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          {unread > 0 && (
            <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
              {unread}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}

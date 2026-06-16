import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { BottomNavigation } from './BottomNavigation';
import { Sidebar } from './Sidebar';
import { useSocketEvents } from '@/hooks/useSocket';
import { useAuthStore } from '@/store/authStore';
import { ROUTES } from '@/constants/routes';

const MAIN_ROUTES = [
  ROUTES.home,
  ROUTES.game.root,
  ROUTES.wallet.root,
  ROUTES.rewards,
  ROUTES.profile.root,
];

export function MobileLayout() {
  const { user } = useAuthStore();
  const location = useLocation();
  useSocketEvents(user?.id);

  const showDefaultHeader = MAIN_ROUTES.includes(location.pathname);

  return (
    <div className="min-h-screen bg-transparent pb-20 lg:hidden">
      {showDefaultHeader && <Header />}
      <main className="mx-auto max-w-lg px-4 py-4">
        <Outlet />
      </main>
      <BottomNavigation />
    </div>
  );
}

export function DesktopLayout() {
  const { user } = useAuthStore();
  useSocketEvents(user?.id);

  return (
    <div className="hidden min-h-screen lg:flex">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="mx-auto max-w-5xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export function ResponsiveLayout() {
  return (
    <>
      <MobileLayout />
      <DesktopLayout />
    </>
  );
}

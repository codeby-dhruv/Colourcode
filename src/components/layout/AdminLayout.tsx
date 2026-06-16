import { Outlet, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { AdminSidebar } from './Sidebar';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/common/Button';
import { ROUTES } from '@/constants/routes';

export function AdminLayout() {
  const { user, clearSession } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearSession();
    navigate(ROUTES.auth.login);
  };

  return (
    <div className="flex min-h-screen bg-black">
      <AdminSidebar />
      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p className="text-sm text-slate-400">Welcome back</p>
            <p className="font-semibold text-white">{user?.name}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </header>
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

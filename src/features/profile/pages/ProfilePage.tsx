import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { LogOut, Shield, Globe, Moon, ChevronRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Loader } from '@/components/common/Loader';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import { profileService } from '@/features/profile/services/profileService';
import { queryKeys } from '@/constants/queryKeys';
import { ROUTES } from '@/constants/routes';
import { VIP_TIERS } from '@/constants/vip';
import { formatDate } from '@/utils/formatters';

export default function ProfilePage() {
  const { user, clearSession } = useAuthStore();
  const { theme, setTheme } = useAppStore();
  const navigate = useNavigate();

  const { data: profile, isLoading } = useQuery({
    queryKey: queryKeys.profile.detail,
    queryFn: () => profileService.getProfile(user!.id),
    enabled: !!user,
  });

  const vipTier = VIP_TIERS.find((t) => t.level === (profile?.vipLevel ?? 1));

  const handleLogout = () => {
    clearSession();
    navigate(ROUTES.auth.login);
  };

  if (isLoading) return <Loader fullPage />;

  return (
    <div className="space-y-5 animate-fade-in">
      <Card>
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-dark text-2xl font-bold text-white">
            {profile?.name?.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{profile?.name}</h2>
            <p className="text-sm text-slate-400">{profile?.phone}</p>
            <Badge variant="vip" className="mt-1">{vipTier?.name} VIP</Badge>
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-500">Member since {profile ? formatDate(profile.createdAt) : '—'}</p>
      </Card>

      <Link to={ROUTES.profile.vip}>
        <Card className="flex items-center justify-between hover:bg-white/[0.07]">
          <div className="flex items-center gap-3">
            <Star className="h-5 w-5 text-accent-light" />
            <div>
              <p className="font-medium text-white">VIP Program</p>
              <p className="text-xs text-slate-400">Level {profile?.vipLevel} · {profile?.vipXp} XP</p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-slate-500" />
        </Card>
      </Link>

      <Card title="Settings">
        <div className="space-y-1">
          {[
            { icon: Shield, label: 'Security', action: () => {} },
            { icon: Globe, label: 'Language', sub: 'English', action: () => {} },
            {
              icon: Moon,
              label: 'Theme',
              sub: theme,
              action: () => setTheme(theme === 'dark' ? 'light' : 'dark'),
            },
          ].map(({ icon: Icon, label, sub, action }) => (
            <button
              key={label}
              onClick={action}
              className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left hover:bg-white/5"
            >
              <div className="flex items-center gap-3">
                <Icon className="h-4 w-4 text-slate-400" />
                <span className="text-sm text-white">{label}</span>
              </div>
              {sub && <span className="text-xs capitalize text-slate-500">{sub}</span>}
            </button>
          ))}
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-red-400 hover:bg-red-500/10"
          >
            <LogOut className="h-4 w-4" />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </Card>
    </div>
  );
}

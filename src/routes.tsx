import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute, PublicRoute } from '@/components/common/ProtectedRoute';
import { ResponsiveLayout } from '@/components/layout/MobileLayout';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { ROUTES } from '@/constants/routes';

// Auth
import SplashPage from '@/features/auth/pages/SplashPage';
import OnboardingPage from '@/features/auth/pages/OnboardingPage';
import LoginPage from '@/features/auth/pages/LoginPage';
import RegisterPage from '@/features/auth/pages/RegisterPage';
import OtpPage from '@/features/auth/pages/OtpPage';

// User
import HomePage from '@/features/game/pages/HomePage';
import GamePage from '@/features/game/pages/GamePage';
import MyBetsPage from '@/features/game/pages/MyBetsPage';
import HistoryPage from '@/features/game/pages/HistoryPage';
import WalletPage from '@/features/wallet/pages/WalletPage';
import DepositPage from '@/features/wallet/pages/DepositPage';
import WithdrawPage from '@/features/wallet/pages/WithdrawPage';
import ProfilePage from '@/features/profile/pages/ProfilePage';
import VipPage from '@/features/profile/pages/VipPage';
import RewardsPage from '@/features/rewards/pages/RewardsPage';
import ReferralPage from '@/features/referral/pages/ReferralPage';
import NotificationsPage from '@/features/notifications/pages/NotificationsPage';
import SupportPage from '@/features/support/pages/SupportPage';

// Admin
import AdminDashboardPage from '@/admin/dashboard/AdminDashboardPage';
import AdminUsersPage from '@/admin/users/AdminUsersPage';
import AdminGamesPage from '@/admin/games/AdminGamesPage';
import AdminWalletPage from '@/admin/wallet/AdminWalletPage';
import AdminTransactionsPage from '@/admin/transactions/AdminTransactionsPage';
import AdminReportsPage from '@/admin/reports/AdminReportsPage';
import AdminSettingsPage from '@/admin/settings/AdminSettingsPage';

export function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path={ROUTES.splash} element={<SplashPage />} />
      <Route path={ROUTES.onboarding} element={<OnboardingPage />} />

      <Route element={<PublicRoute />}>
        <Route path={ROUTES.auth.login} element={<LoginPage />} />
        <Route path={ROUTES.auth.register} element={<RegisterPage />} />
        <Route path={ROUTES.auth.otp} element={<OtpPage />} />
      </Route>

      {/* User App */}
      <Route element={<ProtectedRoute allowedRoles={['user']} />}>
        <Route element={<ResponsiveLayout />}>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.game.root} element={<GamePage />} />
          <Route path={ROUTES.game.myBets} element={<MyBetsPage />} />
          <Route path={ROUTES.game.history} element={<HistoryPage />} />
          <Route path={ROUTES.wallet.root} element={<WalletPage />} />
          <Route path={ROUTES.wallet.deposit} element={<DepositPage />} />
          <Route path={ROUTES.wallet.withdraw} element={<WithdrawPage />} />
          <Route path={ROUTES.profile.root} element={<ProfilePage />} />
          <Route path={ROUTES.profile.vip} element={<VipPage />} />
          <Route path={ROUTES.rewards} element={<RewardsPage />} />
          <Route path={ROUTES.referral} element={<ReferralPage />} />
          <Route path={ROUTES.notifications} element={<NotificationsPage />} />
          <Route path={ROUTES.support} element={<SupportPage />} />
        </Route>
      </Route>

      {/* Admin */}
      <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route element={<AdminLayout />}>
          <Route path={ROUTES.admin.dashboard} element={<AdminDashboardPage />} />
          <Route path={ROUTES.admin.users} element={<AdminUsersPage />} />
          <Route path={ROUTES.admin.games} element={<AdminGamesPage />} />
          <Route path={ROUTES.admin.wallet} element={<AdminWalletPage />} />
          <Route path={ROUTES.admin.transactions} element={<AdminTransactionsPage />} />
          <Route path={ROUTES.admin.reports} element={<AdminReportsPage />} />
          <Route path={ROUTES.admin.settings} element={<AdminSettingsPage />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to={ROUTES.splash} replace />} />
    </Routes>
  );
}

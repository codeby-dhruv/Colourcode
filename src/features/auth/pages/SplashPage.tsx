import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { config } from '@/constants/config';
import { ROUTES } from '@/constants/routes';
import { useAppStore } from '@/store/appStore';
import { useAuthStore } from '@/store/authStore';

export default function SplashPage() {
  const navigate = useNavigate();
  const onboardingDone = useAppStore((s) => s.onboardingDone);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated && user) {
        navigate(user.role === 'admin' ? ROUTES.admin.dashboard : ROUTES.home, { replace: true });
      } else if (onboardingDone) {
        navigate(ROUTES.auth.login, { replace: true });
      } else {
        navigate(ROUTES.onboarding, { replace: true });
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate, onboardingDone, isAuthenticated, user]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-6">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-accent to-accent-dark shadow-glow animate-pulse-glow"
      >
        <span className="text-4xl font-black text-white">CP</span>
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 text-3xl font-bold text-gradient"
      >
        ColorPredict
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-2 text-slate-400"
      >
        Premium Color Prediction Platform
      </motion.p>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ delay: 0.7, duration: 1.5 }}
        className="mt-8 h-1 rounded-full bg-gradient-to-r from-accent to-accent-dark"
      />
      <p className="mt-8 text-xs text-slate-600">v{config.appVersion}</p>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Gift, Gamepad2, ChevronRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { ROUTES } from '@/constants/routes';
import { useAppStore } from '@/store/appStore';

const slides = [
  {
    icon: Gamepad2,
    title: 'How It Works',
    description: 'Predict colors or numbers every 60 seconds. Win up to 9x your bet amount with smart predictions.',
  },
  {
    icon: Shield,
    title: 'Secure & Trusted',
    description: 'Bank-grade security, verified withdrawals, and transparent game results you can trust.',
  },
  {
    icon: Gift,
    title: 'Earn Rewards',
    description: 'Daily bonuses, VIP perks, referral commissions, and achievement rewards await you.',
  },
];

export default function OnboardingPage() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const setOnboardingDone = useAppStore((s) => s.setOnboardingDone);

  const finish = () => {
    setOnboardingDone(true);
    navigate(ROUTES.auth.login);
  };

  const next = () => {
    if (current < slides.length - 1) setCurrent(current + 1);
    else finish();
  };

  const slide = slides[current];
  const Icon = slide.icon;

  return (
    <div className="flex min-h-screen flex-col bg-black px-6 py-8">
      <div className="flex justify-end">
        <button onClick={finish} className="text-sm text-slate-400 hover:text-white">
          Skip
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="flex flex-col items-center text-center"
          >
            <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-accent/20 shadow-glow">
              <Icon className="h-12 w-12 text-accent-light" />
            </div>
            <h2 className="text-2xl font-bold text-white">{slide.title}</h2>
            <p className="mt-4 max-w-sm text-slate-400">{slide.description}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex justify-center gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all ${i === current ? 'w-6 bg-accent' : 'w-2 bg-white/20'}`}
            />
          ))}
        </div>
        <Button className="w-full" onClick={next}>
          {current < slides.length - 1 ? 'Next' : 'Get Started'}
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

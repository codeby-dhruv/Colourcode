import { NavLink } from 'react-router-dom';
import { Home, Gamepad2, Wallet, Gift, User } from 'lucide-react';
import { clsx } from 'clsx';
import { ROUTES } from '@/constants/routes';

const navItems = [
  { to: ROUTES.home, label: 'Home', icon: Home },
  { to: ROUTES.game.root, label: 'Game', icon: Gamepad2 },
  { to: ROUTES.wallet.root, label: 'Wallet', icon: Wallet },
  { to: ROUTES.rewards, label: 'Rewards', icon: Gift },
  { to: ROUTES.profile.root, label: 'Profile', icon: User },
];

export function BottomNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-black/95 backdrop-blur-xl lg:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-5 gap-1 px-2 py-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === ROUTES.home}
            className={({ isActive }) =>
              clsx(
                'flex flex-col items-center gap-0.5 rounded-xl px-1 py-2 text-[10px] font-medium transition',
                isActive ? 'text-accent-light' : 'text-slate-500 hover:text-slate-300'
              )
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

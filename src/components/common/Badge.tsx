import { clsx } from 'clsx';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'vip' | 'red' | 'green' | 'violet';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variants: Record<BadgeVariant, string> = {
  default: 'bg-white/10 text-slate-300',
  success: 'bg-green-500/20 text-green-400',
  warning: 'bg-yellow-500/20 text-yellow-400',
  danger: 'bg-red-500/20 text-red-400',
  vip: 'bg-accent/20 text-accent-light',
  red: 'bg-game-red/20 text-game-red',
  green: 'bg-game-green/20 text-game-green',
  violet: 'bg-game-violet/20 text-accent-light',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function ColorBadge({ color }: { color: string }) {
  const variant = color.toLowerCase() as BadgeVariant;
  return <Badge variant={['red', 'green', 'violet'].includes(variant) ? variant : 'default'}>{color}</Badge>;
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeVariant> = {
    active: 'warning',
    won: 'success',
    lost: 'danger',
    pending: 'warning',
    approved: 'success',
    rejected: 'danger',
    completed: 'success',
    running: 'success',
    finished: 'default',
    waiting: 'warning',
  };
  return <Badge variant={map[status] ?? 'default'}>{status}</Badge>;
}

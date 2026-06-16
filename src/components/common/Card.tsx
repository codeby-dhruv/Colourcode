import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  onClick?: () => void;
}

export function Card({ children, className, title, subtitle, onClick }: CardProps) {
  return (
    <div
      className={clsx('glass-card p-5 animate-fade-in', onClick && 'cursor-pointer hover:bg-white/[0.07]', className)}
      onClick={onClick}
    >
      {(title || subtitle) && (
        <div className="mb-4">
          {title && <h3 className="text-lg font-semibold text-white">{title}</h3>}
          {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
}

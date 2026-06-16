import { Loader2 } from 'lucide-react';
import { clsx } from 'clsx';

interface LoaderProps {
  fullPage?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Loader({ fullPage, size = 'md', className }: LoaderProps) {
  const sizes = { sm: 'h-4 w-4', md: 'h-8 w-8', lg: 'h-12 w-12' };

  const spinner = (
    <Loader2 className={clsx('animate-spin text-accent', sizes[size], className)} />
  );

  if (fullPage) {
    return (
      <div className="flex min-h-[200px] items-center justify-center">
        {spinner}
      </div>
    );
  }
  return spinner;
}

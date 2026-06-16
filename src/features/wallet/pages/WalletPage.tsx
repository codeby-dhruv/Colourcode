import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowDownCircle, ArrowUpCircle } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { FilterPills } from '@/components/common/Tabs';
import { StatusBadge } from '@/components/common/Badge';
import { Loader } from '@/components/common/Loader';
import { EmptyState } from '@/components/common/EmptyState';
import { useAuthStore } from '@/store/authStore';
import { walletService } from '@/features/wallet/services/walletService';
import { queryKeys } from '@/constants/queryKeys';
import { ROUTES } from '@/constants/routes';
import { formatINR, formatDate } from '@/utils/formatters';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'deposit', label: 'Deposit' },
  { id: 'withdraw', label: 'Withdraw' },
  { id: 'bet', label: 'Game' },
  { id: 'winning', label: 'Winning' },
];

export default function WalletPage() {
  const [filter, setFilter] = useState('all');
  const user = useAuthStore((s) => s.user);

  const { data: wallet, isLoading: walletLoading } = useQuery({
    queryKey: queryKeys.wallet.balance,
    queryFn: () => walletService.getBalance(user!.id),
    enabled: !!user,
  });

  const { data: transactions, isLoading: txLoading } = useQuery({
    queryKey: queryKeys.wallet.transactions(filter),
    queryFn: () => walletService.getTransactions(user!.id, filter === 'all' ? undefined : filter),
    enabled: !!user,
  });

  if (walletLoading) return <Loader fullPage />;

  return (
    <div className="space-y-5 animate-fade-in">
      <Card className="bg-gradient-to-br from-accent/20 to-transparent border-accent/20">
        <p className="text-xs uppercase tracking-widest text-slate-400">Total Balance</p>
        <p className="mt-1 text-4xl font-bold text-white">{formatINR(wallet?.balance ?? 0)}</p>
        {wallet && wallet.lockedBalance > 0 && (
          <p className="mt-1 text-sm text-slate-400">Locked: {formatINR(wallet.lockedBalance)}</p>
        )}
        <div className="mt-5 flex gap-3">
          <Link to={ROUTES.wallet.deposit} className="flex-1">
            <Button className="w-full"><ArrowDownCircle className="h-4 w-4" /> Deposit</Button>
          </Link>
          <Link to={ROUTES.wallet.withdraw} className="flex-1">
            <Button variant="secondary" className="w-full"><ArrowUpCircle className="h-4 w-4" /> Withdraw</Button>
          </Link>
        </div>
      </Card>

      <div>
        <p className="mb-3 font-semibold text-white">Transactions</p>
        <FilterPills options={filters} active={filter} onChange={setFilter} />
      </div>

      {txLoading ? (
        <Loader fullPage />
      ) : !transactions?.length ? (
        <EmptyState title="No transactions" message="Your transaction history will appear here." />
      ) : (
        <div className="space-y-2">
          {transactions.map((tx) => (
            <Card key={tx.id} className="!p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium capitalize text-white">{tx.type}</p>
                  <p className="text-xs text-slate-400">{formatDate(tx.createdAt)}</p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${tx.type === 'bet' || tx.type === 'withdraw' ? 'text-red-400' : 'text-green-400'}`}>
                    {tx.type === 'bet' || tx.type === 'withdraw' ? '-' : '+'}{formatINR(tx.amount)}
                  </p>
                  <StatusBadge status={tx.status} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

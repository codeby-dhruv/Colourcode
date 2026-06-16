import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/common/Card';
import { StatusBadge } from '@/components/common/Badge';
import { Loader } from '@/components/common/Loader';
import { adminService } from '@/admin/services/adminService';
import { queryKeys } from '@/constants/queryKeys';
import { formatINR, formatDate } from '@/utils/formatters';

export default function AdminTransactionsPage() {
  const { data: transactions, isLoading } = useQuery({
    queryKey: queryKeys.admin.transactions,
    queryFn: () => adminService.getTransactions(),
  });

  if (isLoading) return <Loader fullPage />;

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">Transaction Ledger</h1>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-slate-400">
                <th className="pb-3 pr-4">ID</th>
                <th className="pb-3 pr-4">User</th>
                <th className="pb-3 pr-4">Type</th>
                <th className="pb-3 pr-4">Amount</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions?.map((tx) => (
                <tr key={tx.id} className="border-b border-white/5">
                  <td className="py-3 pr-4 font-mono text-xs text-slate-500">{tx.id.slice(0, 12)}...</td>
                  <td className="py-3 pr-4 text-white">{tx.userName}</td>
                  <td className="py-3 pr-4 capitalize text-slate-300">{tx.type}</td>
                  <td className="py-3 pr-4 text-white">{formatINR(tx.amount)}</td>
                  <td className="py-3 pr-4"><StatusBadge status={tx.status} /></td>
                  <td className="py-3 text-slate-400">{formatDate(tx.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

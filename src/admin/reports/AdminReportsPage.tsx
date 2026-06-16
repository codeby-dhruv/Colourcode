import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/common/Card';
import { Loader } from '@/components/common/Loader';
import { adminService } from '@/admin/services/adminService';
import { queryKeys } from '@/constants/queryKeys';
import { formatCompactINR } from '@/utils/formatters';

export default function AdminReportsPage() {
  const { data, isLoading } = useQuery({
    queryKey: queryKeys.admin.dashboard('monthly'),
    queryFn: () => adminService.getDashboard('monthly'),
  });

  if (isLoading) return <Loader fullPage />;

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">Reports</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Total Users', data?.totalUsers],
          ['Active Users', data?.activeUsers],
          ['Total Volume', formatCompactINR(data?.totalVolume ?? 0)],
          ['Revenue', formatCompactINR(data?.revenue ?? 0)],
        ].map(([label, value]) => (
          <Card key={label as string}>
            <p className="text-xs uppercase tracking-widest text-slate-400">{label as string}</p>
            <p className="mt-2 text-2xl font-bold text-white">{value}</p>
          </Card>
        ))}
      </div>

      <Card title="Monthly Summary">
        <p className="text-sm text-slate-400">
          Export-ready report data. Connect backend API to enable CSV/PDF export.
        </p>
        <div className="mt-4 space-y-2">
          {data?.chartData.map((item) => (
            <div key={item.label} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-2">
              <span className="text-slate-300">{item.label}</span>
              <div className="text-right">
                <p className="text-sm text-white">Vol: {formatCompactINR(item.volume)}</p>
                <p className="text-xs text-accent-light">Rev: {formatCompactINR(item.revenue)}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

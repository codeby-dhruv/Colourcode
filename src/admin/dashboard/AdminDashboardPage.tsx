import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Users, Activity, TrendingUp, DollarSign } from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { Card } from '@/components/common/Card';
import { FilterPills } from '@/components/common/Tabs';
import { Loader } from '@/components/common/Loader';
import { adminService } from '@/admin/services/adminService';
import { queryKeys } from '@/constants/queryKeys';
import { formatCompactINR } from '@/utils/formatters';

const periods = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
];

export default function AdminDashboardPage() {
  const [period, setPeriod] = useState('daily');

  const { data, isLoading } = useQuery({
    queryKey: queryKeys.admin.dashboard(period),
    queryFn: () => adminService.getDashboard(period),
  });

  if (isLoading) return <Loader fullPage />;

  const kpis = [
    { label: 'Total Users', value: data?.totalUsers ?? 0, icon: Users, color: 'text-blue-400' },
    { label: 'Active Users', value: data?.activeUsers ?? 0, icon: Activity, color: 'text-green-400' },
    { label: 'Total Volume', value: formatCompactINR(data?.totalVolume ?? 0), icon: TrendingUp, color: 'text-accent-light' },
    { label: 'Revenue', value: formatCompactINR(data?.revenue ?? 0), icon: DollarSign, color: 'text-yellow-400' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(({ label, value, icon: Icon, color }) => (
          <Card key={label}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-400">{label}</p>
                <p className="mt-2 text-2xl font-bold text-white">{value}</p>
              </div>
              <Icon className={`h-6 w-6 ${color}`} />
            </div>
          </Card>
        ))}
      </div>

      <FilterPills options={periods} active={period} onChange={setPeriod} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Volume">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data?.chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="label" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={{ background: '#0a0a0f', border: '1px solid rgba(255,255,255,0.1)' }} />
              <Line type="monotone" dataKey="volume" stroke="#a855f7" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Revenue">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data?.chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="label" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={{ background: '#0a0a0f', border: '1px solid rgba(255,255,255,0.1)' }} />
              <Bar dataKey="revenue" fill="#9333ea" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

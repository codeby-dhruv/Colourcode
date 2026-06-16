import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { StatusBadge } from '@/components/common/Badge';
import { Loader } from '@/components/common/Loader';
import { Tabs } from '@/components/common/Tabs';
import { useState } from 'react';
import { adminService } from '@/admin/services/adminService';
import { queryKeys } from '@/constants/queryKeys';
import { formatINR, formatDate } from '@/utils/formatters';

export default function AdminWalletPage() {
  const [tab, setTab] = useState('deposits');
  const queryClient = useQueryClient();

  const { data: deposits, isLoading: depLoading } = useQuery({
    queryKey: queryKeys.admin.deposits,
    queryFn: () => adminService.getDeposits(),
  });

  const { data: withdrawals, isLoading: wdLoading } = useQuery({
    queryKey: queryKeys.admin.withdrawals,
    queryFn: () => adminService.getWithdrawals(),
  });

  const approveDepMutation = useMutation({
    mutationFn: (id: string) => adminService.approveDeposit(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.admin.deposits }),
  });

  const rejectDepMutation = useMutation({
    mutationFn: (id: string) => adminService.rejectDeposit(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.admin.deposits }),
  });

  const approveWdMutation = useMutation({
    mutationFn: (id: string) => adminService.approveWithdrawal(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.admin.withdrawals }),
  });

  const rejectWdMutation = useMutation({
    mutationFn: (id: string) => adminService.rejectWithdrawal(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.admin.withdrawals }),
  });

  const isLoading = tab === 'deposits' ? depLoading : wdLoading;

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">Wallet Management</h1>

      <Tabs
        tabs={[
          { id: 'deposits', label: 'Deposits' },
          { id: 'withdrawals', label: 'Withdrawals' },
        ]}
        active={tab}
        onChange={setTab}
      />

      {isLoading ? (
        <Loader fullPage />
      ) : tab === 'deposits' ? (
        <div className="space-y-3">
          {deposits?.map((dep) => (
            <Card key={dep.id} className="!p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-white">{dep.userName}</p>
                  <p className="text-lg font-bold text-accent-light">{formatINR(dep.amount)}</p>
                  <p className="text-xs text-slate-500">{dep.method} · {formatDate(dep.createdAt)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={dep.status} />
                  {dep.status === 'pending' && (
                    <>
                      <Button size="sm" onClick={() => approveDepMutation.mutate(dep.id)}>Approve</Button>
                      <Button variant="danger" size="sm" onClick={() => rejectDepMutation.mutate(dep.id)}>Reject</Button>
                    </>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {withdrawals?.map((wd) => (
            <Card key={wd.id} className="!p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-white">{wd.userName}</p>
                  <p className="text-lg font-bold text-white">{formatINR(wd.amount)}</p>
                  <p className="text-xs text-slate-500">{wd.bankDetails}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={wd.status} />
                  {wd.status === 'pending' && (
                    <>
                      <Button size="sm" onClick={() => approveWdMutation.mutate(wd.id)}>Approve</Button>
                      <Button variant="danger" size="sm" onClick={() => rejectWdMutation.mutate(wd.id)}>Reject</Button>
                    </>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

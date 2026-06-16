import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { Badge } from '@/components/common/Badge';
import { Loader } from '@/components/common/Loader';
import { adminService } from '@/admin/services/adminService';
import { queryKeys } from '@/constants/queryKeys';
import { formatINR } from '@/utils/formatters';

export default function AdminUsersPage() {
  const [search, setSearch] = useState('');
  const queryClient = useQueryClient();

  const { data: users, isLoading } = useQuery({
    queryKey: queryKeys.admin.users,
    queryFn: () => adminService.getUsers(),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'active' | 'suspended' }) =>
      adminService.updateUserStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.admin.users }),
  });

  const filtered = users?.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.phone.includes(search) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) return <Loader fullPage />;

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">User Management</h1>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          className="pl-10"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-slate-400">
                <th className="pb-3 pr-4">User</th>
                <th className="pb-3 pr-4">Wallet</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 pr-4">VIP</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered?.map((user) => (
                <tr key={user.id} className="border-b border-white/5">
                  <td className="py-3 pr-4">
                    <p className="font-medium text-white">{user.name}</p>
                    <p className="text-xs text-slate-500">{user.phone}</p>
                  </td>
                  <td className="py-3 pr-4 text-white">{formatINR(user.wallet)}</td>
                  <td className="py-3 pr-4">
                    <Badge variant={user.status === 'active' ? 'success' : 'danger'}>{user.status}</Badge>
                  </td>
                  <td className="py-3 pr-4 text-slate-300">Level {user.vipLevel}</td>
                  <td className="py-3">
                    {user.status === 'active' ? (
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => updateMutation.mutate({ id: user.id, status: 'suspended' })}
                      >
                        Suspend
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => updateMutation.mutate({ id: user.id, status: 'active' })}
                      >
                        Activate
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

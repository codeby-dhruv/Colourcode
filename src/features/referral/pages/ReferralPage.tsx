import { useQuery } from '@tanstack/react-query';
import { Share2, Copy, Users } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { Loader } from '@/components/common/Loader';
import { Header } from '@/components/layout/Header';
import { useAuthStore } from '@/store/authStore';
import { referralService } from '@/features/referral/services/referralService';
import { queryKeys } from '@/constants/queryKeys';
import { ROUTES } from '@/constants/routes';
import { formatINR, formatDate } from '@/utils/formatters';

export default function ReferralPage() {
  const user = useAuthStore((s) => s.user);

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: queryKeys.referral.stats,
    queryFn: () => referralService.getReferralStats(user!.id),
    enabled: !!user,
  });

  const { data: friends, isLoading: friendsLoading } = useQuery({
    queryKey: queryKeys.referral.friends,
    queryFn: () => referralService.getFriends(),
  });

  const copyCode = () => {
    if (stats?.referralCode) navigator.clipboard.writeText(stats.referralCode);
  };

  const share = async () => {
    if (navigator.share && stats?.referralCode) {
      await navigator.share({
        title: 'Join ColorPredict',
        text: `Use my referral code ${stats.referralCode} to join ColorPredict!`,
      });
    } else {
      copyCode();
    }
  };

  if (statsLoading) return <Loader fullPage />;

  return (
    <>
      <Header title="Referral" showBack backTo={ROUTES.home} />
      <div className="mt-4 space-y-4 animate-fade-in lg:mt-0">
        <h1 className="hidden text-2xl font-bold text-white lg:block">Referral Program</h1>

        <Card className="bg-gradient-to-br from-accent/20 to-transparent text-center">
          <p className="text-sm text-slate-400">Your Referral Code</p>
          <p className="mt-2 text-3xl font-bold tracking-widest text-white">{stats?.referralCode}</p>
          <div className="mt-4 flex gap-2">
            <Button variant="secondary" className="flex-1" onClick={copyCode}>
              <Copy className="h-4 w-4" /> Copy
            </Button>
            <Button className="flex-1" onClick={share}>
              <Share2 className="h-4 w-4" /> Share
            </Button>
          </div>
        </Card>

        <div className="grid grid-cols-3 gap-3">
          {[
            ['Friends', stats?.totalFriends ?? 0],
            ['Active', stats?.activeFriends ?? 0],
            ['Earned', formatINR(stats?.totalCommission ?? 0)],
          ].map(([label, value]) => (
            <Card key={label as string} className="!p-3 text-center">
              <p className="text-xs text-slate-400">{label as string}</p>
              <p className="mt-1 text-lg font-bold text-white">{value}</p>
            </Card>
          ))}
        </div>

        <Card title="Referred Friends">
          {friendsLoading ? (
            <Loader />
          ) : (
            <div className="space-y-2">
              {friends?.map((friend) => (
                <div key={friend.id} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
                  <div className="flex items-center gap-3">
                    <Users className="h-4 w-4 text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-white">{friend.name}</p>
                      <p className="text-xs text-slate-500">{formatDate(friend.joinedAt)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-green-400">{formatINR(friend.commission)}</p>
                    <Badge variant={friend.status === 'active' ? 'success' : 'default'}>{friend.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </>
  );
}

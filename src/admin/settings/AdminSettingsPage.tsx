import { Card } from '@/components/common/Card';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-white">Platform Settings</h1>

      <Card title="Game Settings">
        <div className="space-y-4">
          <Input label="Round Duration (seconds)" defaultValue="60" type="number" />
          <Input label="Min Bet Amount (₹)" defaultValue="10" type="number" />
          <Input label="Max Bet Amount (₹)" defaultValue="10000" type="number" />
          <Button>Save Game Settings</Button>
        </div>
      </Card>

      <Card title="Platform Config">
        <div className="space-y-4">
          <Input label="Platform Name" defaultValue="ColorPredict" />
          <Input label="Support Email" defaultValue="support@colorpredict.app" />
          <Input label="Min Withdrawal (₹)" defaultValue="500" type="number" />
          <Input label="Min Deposit (₹)" defaultValue="100" type="number" />
          <Button>Save Config</Button>
        </div>
      </Card>

      <Card title="Maintenance Mode">
        <p className="text-sm text-slate-400">Enable maintenance mode to pause all game activity.</p>
        <Button variant="danger" className="mt-4">Enable Maintenance</Button>
      </Card>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { Header } from '@/components/layout/Header';
import { useAuthStore } from '@/store/authStore';
import { walletService } from '@/features/wallet/services/walletService';
import { depositSchema, type DepositForm } from '@/utils/validators';
import { ROUTES } from '@/constants/routes';
import { formatINR } from '@/utils/formatters';

const methods = [
  { id: 'upi', label: 'UPI' },
  { id: 'bank', label: 'Bank Transfer' },
  { id: 'paytm', label: 'Paytm' },
  { id: 'phonepe', label: 'PhonePe' },
];

export default function DepositPage() {
  const [proofFile, setProofFile] = useState('');
  const [success, setSuccess] = useState(false);
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<DepositForm>({
    resolver: zodResolver(depositSchema),
    defaultValues: { amount: 1000, method: 'upi' },
  });

  const method = watch('method');

  const mutation = useMutation({
    mutationFn: (data: DepositForm) =>
      walletService.deposit(user!.id, { ...data, proofFile: proofFile || undefined }),
    onSuccess: () => setSuccess(true),
  });

  if (success) {
    return (
      <>
        <Header title="Deposit" showBack backTo={ROUTES.wallet.root} />
        <Card className="mt-4 text-center">
          <p className="text-4xl">✅</p>
          <h2 className="mt-4 text-xl font-bold text-white">Deposit Submitted</h2>
          <p className="mt-2 text-slate-400">Your deposit is pending admin approval.</p>
          <Button className="mt-6 w-full" onClick={() => navigate(ROUTES.wallet.root)}>
            Back to Wallet
          </Button>
        </Card>
      </>
    );
  }

  return (
    <>
      <Header title="Deposit" showBack backTo={ROUTES.wallet.root} />
      <div className="mt-4 space-y-4 animate-fade-in">
        <Card title="Deposit Funds">
          <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="space-y-4">
            <Input
              label="Amount (₹)"
              type="number"
              error={errors.amount?.message}
              {...register('amount', { valueAsNumber: true })}
            />
            <div>
              <p className="mb-2 text-sm font-medium text-slate-300">Payment Method</p>
              <div className="grid grid-cols-2 gap-2">
                {methods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setValue('method', m.id as DepositForm['method'])}
                    className={`rounded-xl border px-3 py-2.5 text-sm transition ${
                      method === m.id ? 'border-accent bg-accent/20 text-white' : 'border-white/10 text-slate-400'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium text-slate-300">Upload Proof</p>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setProofFile(e.target.files?.[0]?.name ?? '')}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300"
              />
              {proofFile && <p className="mt-1 text-xs text-green-400">{proofFile} selected</p>}
            </div>
            <Button type="submit" className="w-full" loading={mutation.isPending}>
              Submit Deposit
            </Button>
          </form>
        </Card>
        <Card>
          <p className="text-sm text-slate-400">Quick amounts</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {[500, 1000, 2000, 5000].map((a) => (
              <button key={a} onClick={() => setValue('amount', a)} className="glass rounded-full px-3 py-1 text-sm text-slate-300">
                {formatINR(a)}
              </button>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

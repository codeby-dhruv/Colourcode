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
import { withdrawSchema, type WithdrawForm } from '@/utils/validators';
import { ROUTES } from '@/constants/routes';

export default function WithdrawPage() {
  const [step, setStep] = useState<'form' | 'otp' | 'success'>('form');
  const [formData, setFormData] = useState<Partial<WithdrawForm>>({});
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm<WithdrawForm>({
    resolver: zodResolver(withdrawSchema),
    defaultValues: { otp: '123456' },
  });

  const mutation = useMutation({
    mutationFn: (data: WithdrawForm) =>
      walletService.withdraw(user!.id, { amount: data.amount, bankDetails: data.bankDetails }),
    onSuccess: () => setStep('success'),
  });

  const onFormSubmit = (data: WithdrawForm) => {
    setFormData(data);
    setStep('otp');
  };

  const onOtpSubmit = (data: WithdrawForm) => {
    mutation.mutate({ ...formData, otp: data.otp } as WithdrawForm);
  };

  if (step === 'success') {
    return (
      <>
        <Header title="Withdraw" showBack backTo={ROUTES.wallet.root} />
        <Card className="mt-4 text-center">
          <p className="text-4xl">✅</p>
          <h2 className="mt-4 text-xl font-bold text-white">Withdrawal Submitted</h2>
          <p className="mt-2 text-slate-400">Processing within 24-48 hours.</p>
          <Button className="mt-6 w-full" onClick={() => navigate(ROUTES.wallet.root)}>
            Back to Wallet
          </Button>
        </Card>
      </>
    );
  }

  return (
    <>
      <Header title="Withdraw" showBack backTo={ROUTES.wallet.root} />
      <div className="mt-4 animate-fade-in">
        <Card title={step === 'form' ? 'Withdraw Funds' : 'Verify OTP'}>
          {step === 'form' ? (
            <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
              <Input label="Amount (₹)" type="number" error={errors.amount?.message} {...register('amount', { valueAsNumber: true })} />
              <Input label="Bank Details" placeholder="HDFC Bank ****4521" error={errors.bankDetails?.message} {...register('bankDetails')} />
              <Button type="submit" className="w-full">Continue</Button>
            </form>
          ) : (
            <form onSubmit={handleSubmit(onOtpSubmit)} className="space-y-4">
              <p className="text-sm text-slate-400">OTP sent to your registered phone. Demo: 123456</p>
              <Input label="OTP" placeholder="123456" maxLength={6} error={errors.otp?.message} {...register('otp')} />
              <Button type="submit" className="w-full" loading={mutation.isPending}>Confirm Withdrawal</Button>
            </form>
          )}
        </Card>
      </div>
    </>
  );
}

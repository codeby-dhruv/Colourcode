import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Input } from '@/components/common/Input';
import { authService } from '@/features/auth/services/authService';
import { useAuthStore } from '@/store/authStore';
import { loginSchema, type LoginForm } from '@/utils/validators';
import { ROUTES } from '@/constants/routes';

export default function LoginPage() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setSession = useAuthStore((s) => s.setSession);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { identifier: '9876543210', password: 'user123' },
  });

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    setError('');
    try {
      const session = await authService.login(data);
      setSession(session.token, session.user);
      navigate(session.user.role === 'admin' ? ROUTES.admin.dashboard : ROUTES.home);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-dark shadow-glow">
            <span className="text-2xl font-black text-white">CP</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
          <p className="mt-1 text-sm text-slate-400">Sign in to your account</p>
        </div>

        <Card>
          {error && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-3 text-sm text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Phone or Email"
              placeholder="9876543210"
              error={errors.identifier?.message}
              {...register('identifier')}
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              error={errors.password?.message}
              {...register('password')}
            />
            <Button type="submit" className="w-full" loading={loading}>
              Sign In
            </Button>
          </form>

          <div className="mt-4 rounded-xl bg-white/5 p-3 text-xs text-slate-400">
            <p className="flex items-center gap-1 font-medium text-slate-300">
              <ShieldCheck className="h-3 w-3" /> Demo Credentials
            </p>
            <p className="mt-1">User: 9876543210 / user123</p>
            <p>Admin: admin@colorpredict.app / admin123</p>
          </div>

          <p className="mt-4 text-center text-sm text-slate-400">
            Don't have an account?{' '}
            <Link to={ROUTES.auth.register} className="text-accent-light hover:underline">
              Register
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}

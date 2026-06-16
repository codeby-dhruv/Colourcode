import { z } from 'zod';

export const loginSchema = z.object({
  identifier: z.string().min(1, 'Phone or email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'Valid phone number required'),
  email: z.string().email('Valid email required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  referralCode: z.string().optional(),
});

export const otpSchema = z.object({
  otp: z.string().length(6, 'OTP must be 6 digits'),
});

export const depositSchema = z.object({
  amount: z.number().min(100, 'Minimum deposit is ₹100'),
  method: z.enum(['upi', 'bank', 'paytm', 'phonepe']),
});

export const withdrawSchema = z.object({
  amount: z.number().min(500, 'Minimum withdrawal is ₹500'),
  bankDetails: z.string().min(10, 'Bank details required'),
  otp: z.string().length(6, 'OTP must be 6 digits'),
});

export const betSchema = z.object({
  amount: z.number().min(10, 'Minimum bet is ₹10'),
  color: z.enum(['Red', 'Green', 'Violet']).optional(),
  number: z.number().min(0).max(9).optional(),
}).refine((data) => data.color || data.number !== undefined, {
  message: 'Select a color or number',
});

export type LoginForm = z.infer<typeof loginSchema>;
export type RegisterForm = z.infer<typeof registerSchema>;
export type OtpForm = z.infer<typeof otpSchema>;
export type DepositForm = z.infer<typeof depositSchema>;
export type WithdrawForm = z.infer<typeof withdrawSchema>;

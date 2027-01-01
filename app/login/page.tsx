import AuthForm from '@/components/AuthForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Вхід',
  description: 'Увійдіть у свій акаунт TREBAHUB.',
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
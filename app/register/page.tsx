import AuthForm from '@/components/AuthForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Реєстрація',
  description: 'Створіть акаунт TREBAHUB, щоб відстежувати замовлення та зберігати кошик.',
};

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface Props {
  mode: 'login' | 'register';
}

export default function AuthForm({ mode }: Props) {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isLogin = mode === 'login';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!isLogin) {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error ?? 'Помилка реєстрації');
          setLoading(false);
          return;
        }
      }

      const res = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError('Невірний email або пароль');
        setLoading(false);
        return;
      }

      router.push('/');
      router.refresh();
    } catch {
      setError('Щось пішло не так. Спробуйте ще раз.');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-[#12141A] border border-[#252A36] rounded-2xl p-8">
        <h1 className="text-3xl font-bold metal-text text-center mb-2">
          {isLogin ? 'Вхід' : 'Реєстрація'}
        </h1>
        <p className="text-[#8B93A1] text-sm text-center mb-8">
          {isLogin ? 'Увійдіть, щоб керувати замовленнями' : 'Створіть акаунт TREBAHUB'}
        </p>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl border border-red-500/40 bg-red-500/10 text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Ім'я"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-[#0A0B0E] border border-[#252A36] rounded-xl px-4 py-3 text-white placeholder:text-[#8B93A1] focus:border-[#E0B25C] focus:outline-none transition"
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-[#0A0B0E] border border-[#252A36] rounded-xl px-4 py-3 text-white placeholder:text-[#8B93A1] focus:border-[#E0B25C] focus:outline-none transition"
          />
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full bg-[#0A0B0E] border border-[#252A36] rounded-xl px-4 py-3 text-white placeholder:text-[#8B93A1] focus:border-[#E0B25C] focus:outline-none transition"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-bold text-black bg-gradient-to-b from-[#F6D58E] to-[#E0B25C] hover:to-[#B8862F] transition shadow-gold disabled:opacity-60"
          >
            {loading ? 'Зачекайте...' : isLogin ? 'Увійти' : 'Зареєструватися'}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="flex-1 h-px bg-[#252A36]" />
          <span className="text-xs text-[#8B93A1]">або</span>
          <div className="flex-1 h-px bg-[#252A36]" />
        </div>

        <button
          type="button"
          onClick={() => signIn('google', { callbackUrl: '/' })}
          className="w-full py-3 rounded-xl border border-[#252A36] text-white font-semibold hover:border-[#E0B25C]/60 transition flex items-center justify-center gap-3"
        >
          <svg width="20" height="20" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.5 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.1 17.7 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.5 2.9-2.2 5.4-4.7 7.1l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.5z"/>
            <path fill="#FBBC05" d="M10.4 28.7c-.5-1.5-.8-3.1-.8-4.7s.3-3.2.8-4.7l-7.8-6.1C1 16.5 0 20.1 0 24s1 7.5 2.6 10.8l7.8-6.1z"/>
            <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.6-5.9c-2.1 1.4-4.8 2.2-7.6 2.2-6.3 0-11.7-3.6-13.6-9.1l-7.8 6.1C6.5 42.6 14.6 48 24 48z"/>
          </svg>
          Продовжити з Google
        </button>

        <p className="text-center text-sm text-[#8B93A1] mt-6">
          {isLogin ? (
            <>
              Немає акаунту?{' '}
              <Link href="/register" className="text-[#F6D58E] hover:underline font-semibold">
                Зареєструватися
              </Link>
            </>
          ) : (
            <>
              Вже є акаунт?{' '}
              <Link href="/login" className="text-[#F6D58E] hover:underline font-semibold">
                Вхід
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
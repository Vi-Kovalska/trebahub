'use client';
import { useRouter } from 'next/navigation';

export default function BackButton() {
  const router = useRouter();
  return (
    <button onClick={() => router.back()} className="text-sm text-muted hover:text-gold-100 transition">
      ← Назад
    </button>
  );
}
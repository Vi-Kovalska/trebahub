import Link from 'next/link';
import Image from 'next/image';
import { categories } from '@/lib/categories';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0A0B0E]">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 20%, rgba(224,178,92,0.3), transparent 50%), radial-gradient(circle at 20% 80%, rgba(246,213,142,0.15), transparent 50%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 py-10 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Текст */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#E0B25C]/40 bg-[#E0B25C]/10 mb-5">
              <span className="text-[#F6D58E] text-xs">✦</span>
              <span className="text-[#F6D58E] text-xs font-medium">
                Трендові покупки в одному місці
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none">
              <span className="metal-text">TREBA</span>
              <span className="gold-text">HUB</span>
            </h1>

            <p className="mt-3 text-lg md:text-2xl font-semibold text-white">
              корисні покупки та подарунки
            </p>

            <p className="mt-3 text-sm md:text-base text-[#8B93A1] max-w-lg mx-auto lg:mx-0">
              Електроніка, іграшки, товари для дому — все в одному місці.
              Швидка доставка по Україні.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link
                href="/catalog"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-black bg-gradient-to-b from-[#F6D58E] to-[#E0B25C] hover:to-[#B8862F] transition shadow-gold"
              >
                Обрати своє →
              </Link>
              <Link
                href="/catalog?sort=new"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-white border border-[#252A36] hover:border-[#E0B25C]/60 transition"
              >
                Новинки
              </Link>
            </div>

            {/* Швидкі посилання на категорії */}
            <div className="mt-6 flex flex-wrap gap-2 justify-center lg:justify-start">
              {categories.slice(0, 6).map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/catalog?category=${cat.slug}`}
                  className="px-3 py-1.5 rounded-lg bg-[#12141A] border border-[#252A36] text-xs text-[#C9D0DA] hover:border-[#E0B25C]/60 hover:text-white transition"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Лого-картинка з товарами */}
          <div className="relative flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-full max-w-[420px] md:max-w-[520px] aspect-square">
              <Image
                src="/hero-logo.png"
                alt="TREBAHUB — корисні покупки та подарунки"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 520px"
                className="object-contain drop-shadow-[0_0_50px_rgba(224,178,92,0.3)]"
              />
            </div>
          </div>
        </div>

        {/* Переваги */}
        <div className="mt-10 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
          {[
            { icon: '🚚', title: 'Швидка доставка', desc: 'Нова Пошта / Укрпошта' },
            { icon: '🛡️', title: 'Гарантія якості', desc: 'Перевірені товари' },
            { icon: '🎧', title: 'Підтримка 24/7', desc: 'Telegram / Viber / WhatsApp' },
            { icon: '❤️', title: 'Тільки кращі товари', desc: 'Для дому та подарунків' },
          ].map((f) => (
            <div
              key={f.title}
              className="flex items-center gap-3 bg-[#12141A]/80 border border-[#252A36] rounded-xl p-3 md:p-4"
            >
              <span className="text-2xl">{f.icon}</span>
              <div>
                <p className="text-sm font-bold text-white">{f.title}</p>
                <p className="text-xs text-[#8B93A1]">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
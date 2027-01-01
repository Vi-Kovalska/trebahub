import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0A0B0E]">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 20%, rgba(224,178,92,0.25), transparent 50%), radial-gradient(circle at 20% 80%, rgba(246,213,142,0.12), transparent 50%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-32">
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.35em] text-[#E0B25C] text-xs mb-6 font-semibold">
            TREND • FIND • BUY
          </p>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight metal-text leading-tight">
            TREBAHUB
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-[#C9D0DA]">
            корисні покупки та подарунки
          </p>
          <p className="mt-4 text-base text-[#8B93A1] max-w-lg">
            Електроніка, іграшки, товари для дому — все в одному місці. Швидка доставка по Україні.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/catalog"
              className="inline-block px-8 py-4 rounded-xl font-bold text-black bg-gradient-to-b from-[#F6D58E] to-[#E0B25C] hover:to-[#B8862F] transition shadow-gold"
            >
              Обрати своє
            </Link>
            <Link
              href="/catalog?sort=new"
              className="inline-block px-8 py-4 rounded-xl font-semibold text-white border border-[#252A36] hover:border-[#E0B25C]/60 transition"
            >
              Новинки
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
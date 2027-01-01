import Link from 'next/link';
import { categories } from '@/lib/categories';

export default function Footer() {
  return (
    <footer className="border-t border-[#252A36] bg-[#0A0B0E] mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        <div>
          <p className="text-xl font-black metal-text mb-3">
            TREBA<span className="gold-text">HUB</span>
          </p>
          <p className="text-[#8B93A1] leading-relaxed">
            Корисні покупки та подарунки. Електроніка, іграшки, товари для дому.
          </p>
        </div>

        <div>
          <p className="text-[#F6D58E] font-bold mb-3">Каталог</p>
          <ul className="space-y-2 text-[#8B93A1]">
            {categories.slice(0, 5).map((cat) => (
              <li key={cat.slug}>
                <Link href={`/catalog?category=${cat.slug}`} className="hover:text-[#F6D58E] transition">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[#F6D58E] font-bold mb-3">Допомога</p>
          <ul className="space-y-2 text-[#8B93A1]">
            <li><Link href="/catalog" className="hover:text-[#F6D58E]">Каталог</Link></li>
            <li><Link href="/cart" className="hover:text-[#F6D58E]">Кошик</Link></li>
            <li><Link href="/login" className="hover:text-[#F6D58E]">Вхід</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-[#F6D58E] font-bold mb-3">Контакти</p>
          <ul className="space-y-2 text-[#8B93A1]">
            <li><a href="https://t.me/trebahub" className="hover:text-[#F6D58E] transition">Telegram</a></li>
            <li><a href="viber://chat?number=%2B380XXXXXXXXX" className="hover:text-[#F6D58E] transition">Viber</a></li>
            <li><a href="https://wa.me/380XXXXXXXXX" className="hover:text-[#F6D58E] transition">WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#252A36] py-4 text-center text-xs text-[#8B93A1]">
        © {new Date().getFullYear()} TREBAHUB. Усі права захищені.
      </div>
    </footer>
  );
}
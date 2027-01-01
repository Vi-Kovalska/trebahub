'use client';
import { useState } from 'react';

const contacts = [
  { name: 'Telegram', href: 'https://t.me/trebahub', color: 'bg-[#229ED9]' },
  { name: 'Viber', href: 'viber://chat?number=%2B380XXXXXXXXX', color: 'bg-[#7360F2]' },
  { name: 'WhatsApp', href: 'https://wa.me/380XXXXXXXXX', color: 'bg-[#25D366]' },
];

export default function ContactButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-3 flex flex-col gap-2 items-end">
          {contacts.map((c) => (
            <a
              key={c.name}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${c.color} text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg hover:opacity-90 transition`}
            >
              {c.name}
            </a>
          ))}
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-gradient-to-b from-[#F6D58E] to-[#E0B25C] text-black flex items-center justify-center text-xl shadow-[0_0_24px_rgba(224,178,92,0.5)] hover:to-[#B8862F] transition"
        aria-label="Зв'язатися з нами"
      >
        {open ? '✕' : '💬'}
      </button>
    </div>
  );
}
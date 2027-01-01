import React from 'react';

interface Props {
  slug: string;
  className?: string;
}

const strokeProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export default function CategoryIcon({ slug, className = 'w-5 h-5' }: Props) {
  const key = slug.toLowerCase();

  // Електроніка
  if (key.includes('electron') || key.includes('audio') || key.includes('navush'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <path d="M4 14v-2a8 8 0 0116 0v2" />
        <rect x="2.5" y="13" width="4" height="6" rx="1.5" />
        <rect x="17.5" y="13" width="4" height="6" rx="1.5" />
      </svg>
    );

  // Смарт-годинники / wearables
  if (key.includes('wearable') || key.includes('watch') || key.includes('hodyn'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <rect x="7" y="6" width="10" height="12" rx="3" />
        <path d="M9 6V3h6v3M9 18v3h6v-3M12 10v2.5l1.5 1" />
      </svg>
    );

  // Геймінг
  if (key.includes('gaming') || key.includes('game'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <path d="M6 9h12a4 4 0 014 4l-.8 4.2a2 2 0 01-3.4.9L16 16H8l-1.8 2.1a2 2 0 01-3.4-.9L2 13a4 4 0 014-4z" />
        <path d="M8 11v2M7 12h2M15.5 11.5h.01M17 13h.01" />
      </svg>
    );

  // Зарядки / кабелі
  if (key.includes('charger') || key.includes('cable') || key.includes('zaryad'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
      </svg>
    );

  // Розумний дім
  if (key.includes('smart-home'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <path d="M3 11l9-8 9 8" />
        <path d="M5 10v10h14V10" />
        <path d="M9 20v-6h6v6" />
      </svg>
    );

  // Іграшки / діти / плюш / конструктор / настільні
  if (
    key.includes('toy') ||
    key.includes('plush') ||
    key.includes('construct') ||
    key.includes('board') ||
    key.includes('kids') ||
    key.includes('dyt')
  )
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <circle cx="12" cy="9" r="4" />
        <circle cx="7" cy="8" r="2" />
        <circle cx="17" cy="8" r="2" />
        <path d="M8 20c0-3 2-5 4-5s4 2 4 5" />
      </svg>
    );

  // Дім / кухня / декор / зберігання / текстиль / освітлення
  if (
    key.includes('home') ||
    key.includes('kitchen') ||
    key.includes('decor') ||
    key.includes('storage') ||
    key.includes('textile') ||
    key.includes('light') ||
    key.includes('dim') ||
    key.includes('kuhn')
  )
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <path d="M3 11l9-8 9 8" />
        <path d="M5 10v10h14V10" />
        <path d="M10 20v-5h4v5" />
      </svg>
    );

  // Краса та здоров'я
  if (key.includes('beauty') || key.includes('cosmet') || key.includes('health') || key.includes('krasa'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <path d="M12 3c2 3 5 4.5 5 8a5 5 0 11-10 0c0-3.5 3-5 5-8z" />
        <path d="M12 21v-3" />
      </svg>
    );

  // Спорт
  if (key.includes('sport') || key.includes('fitness') || key.includes('bike') || key.includes('outdoor'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <path d="M4 9v6M2 11v2M20 9v6M22 11v2M4 12h16" />
      </svg>
    );

  // Подарунки
  if (key.includes('gift') || key.includes('podarunk'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <rect x="3" y="8" width="18" height="4" rx="1" />
        <path d="M5 12v9h14v-9M12 8v13" />
        <path d="M12 8c-2-3-5-3-5-1s3 1 5 1zM12 8c2-3 5-3 5-1s-3 1-5 1z" />
      </svg>
    );

  // Одяг / взуття / сумки
  if (key.includes('cloth') || key.includes('shoe') || key.includes('bag') || key.includes('odyag'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <path d="M8 4l4 3 4-3 4 5-3 2v9H7v-9L4 9l4-5z" />
      </svg>
    );

  // Авто
  if (key.includes('auto') || key.includes('car'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <path d="M5 16l1.5-5A2 2 0 018.4 9.5h7.2a2 2 0 011.9 1.5L19 16" />
        <rect x="3" y="16" width="18" height="4" rx="1.5" />
        <circle cx="7" cy="20" r="1.5" />
        <circle cx="17" cy="20" r="1.5" />
      </svg>
    );

  // Інструменти
  if (key.includes('tool') || key.includes('instrument') || key.includes('remont'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <path d="M14.7 6.3a4 4 0 00-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 005.4-5.4l-2.3 2.3-2-2 2.3-2.3z" />
      </svg>
    );

  // Сад / город
  if (key.includes('garden') || key.includes('sad'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <path d="M12 21V9" />
        <path d="M12 9c0-4 3-6 6-6 0 4-2 6-6 6zM12 12c0-3-3-5-6-5 0 3 2 5 6 5z" />
      </svg>
    );

  // Зоотовари
  if (key.includes('pet') || key.includes('zoo') || key.includes('tvar'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <circle cx="6" cy="9" r="2" />
        <circle cx="10" cy="6" r="2" />
        <circle cx="14" cy="6" r="2" />
        <circle cx="18" cy="9" r="2" />
        <path d="M7 16c0-3 2.5-5 5-5s5 2 5 5c0 2.5-2 4-5 4s-5-1.5-5-4z" />
      </svg>
    );

  // Офіс / канцелярія
  if (key.includes('office') || key.includes('station') || key.includes('kancel'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" />
        <path d="M14 6l3 3" />
      </svg>
    );

  // Свята / Новий рік
  if (key.includes('holiday') || key.includes('tree') || key.includes('ornament') || key.includes('rizdvo'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <path d="M12 3l4 6h-3l4 6H7l4-6H8l4-6z" />
        <path d="M12 15v6" />
      </svg>
    );

  // 18+
  if (key.includes('adult') || key.includes('18'))
    return (
      <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M8 15V9l-2 2M12 12h2M16 9v6" />
      </svg>
    );

  // Універсальна іконка (fallback)
  return (
    <svg viewBox="0 0 24 24" className={className} {...strokeProps}>
      <rect x="4" y="4" width="6" height="6" rx="1.5" />
      <rect x="14" y="4" width="6" height="6" rx="1.5" />
      <rect x="4" y="14" width="6" height="6" rx="1.5" />
      <rect x="14" y="14" width="6" height="6" rx="1.5" />
    </svg>
  );
}
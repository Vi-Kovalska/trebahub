'use client';
import { useState } from 'react';

interface Props {
  src: string;
  alt: string;
  className?: string;
}

const PLACEHOLDER = '/products/placeholder.svg';

export default function ProductImage({ src, alt, className }: Props) {
  const [failed, setFailed] = useState(false);
  const finalSrc = failed || !src ? PLACEHOLDER : src;

  return (
    <img
      src={finalSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (!failed) setFailed(true);
      }}
    />
  );
}
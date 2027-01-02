import Link from 'next/link';
import Image from 'next/image';

export default function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const imgSize = size === 'lg' ? 64 : size === 'sm' ? 36 : 44;
  const textSize = size === 'lg' ? 'text-3xl md:text-5xl' : size === 'sm' ? 'text-lg' : 'text-2xl';

  return (
    <Link href="/" className="inline-flex items-center gap-2 select-none shrink-0">
      <Image
        src="/logo.png"
        alt="TREBAHUB"
        width={imgSize}
        height={imgSize}
        className="object-contain"
      />
      <span className={`font-black tracking-tight ${textSize} whitespace-nowrap`}>
        <span className="metal-text">TREBA</span>
        <span className="gold-text">HUB</span>
      </span>
    </Link>
  );
}
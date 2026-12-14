'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mint tile with a plum "C" ring and a play triangle (same drawing as public/brand/channelmoa-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="14" fill="#6fe3b0" />
      <path d="M44.5 21.5A17 17 0 1 0 44.5 42.5" fill="none" stroke="#1b1222" strokeWidth="8" strokeLinecap="round" />
      <path d="M29 25.5l11 6.5-11 6.5z" fill="#1b1222" />
    </svg>
  );
}

/** ChannelMoa logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="ChannelMoa home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Channel<span className="mi-logo__moa">Moa</span></span>
      </span>
    </Link>
  );
}

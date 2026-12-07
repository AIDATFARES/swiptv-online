'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Two forward chevrons on a dark tile (same drawing as public/brand/swiptv-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="14" fill="#2b211d" />
      <path d="M17 17l16 15-16 15" fill="none" stroke="#2cc9b9" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M33 17l16 15-16 15" fill="none" stroke="#e9c9a0" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** SWIPTV logo → homepage (on the homepage it scrolls back to the top). */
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
    <Link href="/" className="mi-logo" aria-label="SWIPTV — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">SW</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}

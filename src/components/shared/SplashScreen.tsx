'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { brand } from '@/lib/brand';

/**
 * Branded launch splash.
 *
 * Rendered server-side as the first child of <body>, so it paints instantly —
 * covering the blank black screen the OS shows while the PWA cold-starts.
 * After a short hold it fades out and unmounts. It lives in the root layout,
 * which persists across client navigation, so it only appears on a full load
 * (cold start / hard refresh), never on in-app route changes.
 */
export default function SplashScreen() {
  const [phase, setPhase] = useState<'show' | 'hide' | 'done'>('show');

  useEffect(() => {
    const hold = setTimeout(() => setPhase('hide'), 1100);
    return () => clearTimeout(hold);
  }, []);

  useEffect(() => {
    if (phase !== 'hide') return;
    // Unmount once the fade transition has finished.
    const remove = setTimeout(() => setPhase('done'), 700);
    return () => clearTimeout(remove);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-6 bg-black transition-opacity duration-700 ease-out ${
        phase === 'hide' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Ambient glass glow */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-80 h-80 bg-white opacity-[0.06] rounded-full blur-3xl" />

      <div className="relative flex flex-col items-center gap-5 animate-rise">
        <span className="flex items-center justify-center w-24 h-24 rounded-full liquid-glass-strong">
          <Image src={brand.logo} alt={brand.name} width={52} height={52} priority />
        </span>
        <h1 className="font-heading italic text-5xl tracking-tight text-white">
          {brand.name}
        </h1>
      </div>
    </div>
  );
}

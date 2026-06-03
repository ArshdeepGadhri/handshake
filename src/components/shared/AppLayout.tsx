'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Home, ScanLine, Search, Settings, Users, LogOut } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import { logOut } from '@/app/actions/auth';
import { brand } from '@/lib/brand';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [userInitial, setUserInitial] = useState('U');

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchUser = async () => {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        
        if (isMounted && user?.email) {
          setUserInitial(user.email[0].toUpperCase());
        }
      } catch (error) {
        console.error('Error fetching user for layout:', error);
      }
    };

    fetchUser();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  return (
    <div className="min-h-full flex flex-col">
      {/* Floating glass pill header */}
      <header className="sticky top-0 z-50 w-full px-4 pt-3">
        <div className="max-w-lg mx-auto liquid-glass rounded-full pl-2.5 pr-3 py-2 flex items-center justify-between w-full">
          <Link href="/contacts" className="flex items-center gap-2.5">
            <span className="flex items-center justify-center w-9 h-9 rounded-full liquid-glass-strong overflow-hidden">
              <Image
                src={brand.logo}
                alt={brand.name}
                width={22}
                height={22}
                priority
              />
            </span>
            <span className="font-heading italic text-lg tracking-tight text-white leading-none">
              {brand.name}
            </span>
          </Link>
          <Link
            href="/profile"
            className="w-9 h-9 rounded-full liquid-glass flex items-center justify-center text-sm font-semibold text-white hover:bg-white/10 transition-colors"
          >
            {userInitial}
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 max-w-lg mx-auto w-full">
        {children}
      </main>

      {/* Floating scan action — only on the home (contacts) page */}
      {pathname === '/contacts' && (
        <nav className="fixed bottom-0 z-50 w-full pb-safe h-20 pointer-events-none">
          <div className="max-w-lg mx-auto flex items-center justify-center h-full">
            <Link
              href="/scan"
              aria-label="Scan a contact"
              className="pointer-events-auto flex items-center justify-center w-16 h-16 rounded-full liquid-glass-strong text-white hover:bg-white/10 transition-colors"
            >
              <ScanLine className="w-7 h-7" />
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}

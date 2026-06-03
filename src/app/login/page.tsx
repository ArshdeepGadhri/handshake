'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { createClient } from '@/utils/supabase/client';
import Image from 'next/image';
import { brand } from '@/lib/brand';

export default function LoginPage() {
  const handleGoogleLogin = async () => {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      console.error('Error logging in:', error.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Ambient glass glow */}
      <div className="absolute top-[-15%] left-[-10%] w-[28rem] h-[28rem] bg-white opacity-[0.06] rounded-full blur-3xl" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[28rem] h-[28rem] bg-white opacity-[0.05] rounded-full blur-3xl" />

      <div className="z-10 w-full max-w-md space-y-8 text-center animate-rise">
        <div className="flex flex-col items-center justify-center space-y-5">
          <span className="flex items-center justify-center w-20 h-20 rounded-full liquid-glass-strong">
            <Image
              src={brand.logo}
              alt={brand.name}
              width={42}
              height={42}
              priority
            />
          </span>
          <div className="space-y-1">
            <h1 className="font-heading italic text-5xl tracking-tight text-white">{brand.name}</h1>
            <p className="text-white/70 text-base font-light">{brand.tagline}</p>
          </div>
        </div>

        <Card className="shadow-xl">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
            <CardDescription className="text-base">
              Sign in to manage your conference connections
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={handleGoogleLogin}
              className="w-full bg-white hover:bg-white/90 text-black py-6 text-base font-semibold flex items-center justify-center transition-all"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </Button>
            <div className="mt-8 pt-6 border-t border-border/50 text-center space-y-4">
              <p className="text-[11px] leading-relaxed text-muted-foreground uppercase tracking-wider font-medium">
                Legal & Privacy
              </p>
              <p className="text-xs text-muted-foreground px-4 leading-relaxed">
                By signing in, you agree to our{' '}
                <a href="#" className="text-magenta hover:underline font-medium">Terms of Service</a>
                {' '}and acknowledge our{' '}
                <a href="#" className="text-magenta hover:underline font-medium">Privacy Policy</a>.
              </p>
              <div className="bg-surface-tinted/50 rounded-lg p-3 mx-2">
                <p className="text-[10px] text-secondary-foreground leading-tight">
                  <span className="font-bold">AI Data Processing:</span> To provide scanning features, uploaded images are processed by secure AI models. Your data is encrypted and never used for training third-party models.
                </p>
              </div>
              <p className="text-[10px] text-muted-foreground/60 pb-2">
                All rights reserved.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

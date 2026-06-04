'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ReactNode } from 'react';

interface HeaderProps {
  rightAction?: ReactNode;
}

export function Header({ rightAction }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="鹅滴offer"
            width={36}
            height={36}
            className="rounded-lg"
            priority
          />
          <span className="text-lg font-semibold tracking-tight">鹅滴offer</span>
        </Link>
        {rightAction}
      </div>
    </header>
  );
}

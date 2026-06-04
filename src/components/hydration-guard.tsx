'use client';

import { useState, useEffect, type ReactNode } from 'react';

/**
 * Hydration guard for Zustand persist middleware.
 * Prevents SSR/client mismatch by only rendering children after client mount.
 */
export function HydrationGuard({ children }: { children: ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return null;
  }

  return <>{children}</>;
}

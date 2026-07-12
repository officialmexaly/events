"use client";

import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { manifest } from '@/lib/canvas-manifest';

export function useScreenInit() {
  const searchParams = useSearchParams();
  const screenId = searchParams.get('mp_screen');
  return useMemo(() => {
    if (!screenId) return {};
    return manifest.screens[screenId]?.state ?? {};
  }, [screenId]);
}

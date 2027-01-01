import { useEffect, useRef, useState } from 'react';
import type { LazyLoadConfig } from '@/types';
import { DEFAULT_LAZY_BATCH_SIZE, DEFAULT_LAZY_INITIAL_ROWS } from '@constants/numbers.const';

/** Reveals rows in batches as the sentinel scrolls into view. */
export function useLazyRows(lazyLoad: LazyLoadConfig | undefined, total: number) {
  const lazyEnabled = lazyLoad?.enabled ?? false;
  const lazyInitial = lazyLoad?.initialRows ?? DEFAULT_LAZY_INITIAL_ROWS;
  const lazyBatch = lazyLoad?.batchSize ?? DEFAULT_LAZY_BATCH_SIZE;
  const [lazyVisibleCount, setLazyVisibleCount] = useState(lazyEnabled ? lazyInitial : Infinity);
  const [lazyLoading, setLazyLoading] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (lazyEnabled) setLazyVisibleCount(lazyInitial);
  }, [lazyEnabled, lazyInitial, total]);

  useEffect(() => {
    if (!lazyEnabled || !sentinelRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !lazyLoading) {
          setLazyLoading(true);
          setTimeout(() => {
            setLazyVisibleCount((prev) => prev + lazyBatch);
            setLazyLoading(false);
          }, 300);
        }
      },
      { rootMargin: '100px' }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [lazyEnabled, lazyBatch, lazyLoading]);

  return { enabled: lazyEnabled, visibleCount: lazyVisibleCount, loading: lazyLoading, sentinelRef };
}

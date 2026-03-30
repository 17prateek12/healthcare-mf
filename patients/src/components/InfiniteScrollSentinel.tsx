import { useEffect, useRef } from 'react'
import { type InfiniteScrollProps } from '../types/types'

export default function InfiniteScrollSentinel({ hasMore, total, onLoadMore }: InfiniteScrollProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting && hasMore) onLoadMore() },
      { threshold: 0.1 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [hasMore, onLoadMore])

  return (
    <div ref={ref} className="py-6 flex justify-center">
      {hasMore
        ? <div className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500">
            <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            Loading more...
          </div>
        : <p className="text-sm text-gray-400 dark:text-gray-500">
            ✓ All {total} records loaded
          </p>
      }
    </div>
  )
}
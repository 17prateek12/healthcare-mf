import { useState, useMemo, useCallback } from 'react'
import type {  Patient } from 'shell/patientTypes'

const PAGE_SIZE = import.meta.env.VITE_APP_PAGE_NUMBER;

export function useInfinitePatients(filtered: Patient[]) {
  const [page, setPage] = useState(1)

  const patients = useMemo(() =>
    filtered.slice(0, page * PAGE_SIZE),
    [filtered, page]
  )

  const hasMore    = patients.length < filtered.length
  const loadMore   = useCallback(() => setPage(p => p + 1), [])
  const reset      = useCallback(() => setPage(1), [])

  return { patients, hasMore, loadMore, reset }
}
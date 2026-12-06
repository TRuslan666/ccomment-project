import { useCallback, useEffect, useState } from 'react'
import type { HistoryItem } from '@/entities/classification'
import { loadHistory } from '../api/loadHistory'

type LoadStatus = 'loading' | 'success' | 'error'

export function useHistoryData() {
  const [items, setItems] = useState<HistoryItem[]>([])
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false

    setStatus('loading')

    loadHistory().then(
      (data) => {
        if (!cancelled) {
          setItems(data)
          setStatus('success')
        }
      },
      () => {
        if (!cancelled) {
          setStatus('error')
        }
      },
    )

    return () => {
      cancelled = true
    }
  }, [attempt])

  const reload = useCallback(() => {
    setAttempt((value) => value + 1)
  }, [])

  return { status, items, reload }
}

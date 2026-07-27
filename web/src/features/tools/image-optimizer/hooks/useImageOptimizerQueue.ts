import { useCallback, useEffect, useRef, useState } from 'react'
import { optimizeImage } from '@/features/tools/image-optimizer/api/imageOptimizer.api'
import type { OptimizeImageOptions, QueueItem } from '@/features/tools/image-optimizer/types'

const MAX_CONCURRENT_UPLOADS = 4

async function runWithConcurrency<T>(items: T[], limit: number, worker: (item: T) => Promise<void>) {
  const queue = [...items]
  async function next(): Promise<void> {
    const item = queue.shift()
    if (!item) return
    await worker(item)
    return next()
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, next))
}

export function useImageOptimizerQueue() {
  const [items, setItems] = useState<QueueItem[]>([])
  const itemsRef = useRef<QueueItem[]>(items)
  itemsRef.current = items

  useEffect(() => {
    return () => {
      for (const item of itemsRef.current) {
        URL.revokeObjectURL(item.previewUrl)
        if (item.resultUrl) URL.revokeObjectURL(item.resultUrl)
      }
    }
  }, [])

  const addFiles = useCallback((files: File[]) => {
    const newItems: QueueItem[] = files.map((file) => ({
      id: crypto.randomUUID(),
      file,
      previewUrl: URL.createObjectURL(file),
      status: 'idle',
    }))
    setItems((prev) => [...prev, ...newItems])
  }, [])

  const removeItem = useCallback((id: string) => {
    setItems((prev) => {
      const target = prev.find((item) => item.id === id)
      if (target) {
        URL.revokeObjectURL(target.previewUrl)
        if (target.resultUrl) URL.revokeObjectURL(target.resultUrl)
      }
      return prev.filter((item) => item.id !== id)
    })
  }, [])

  const reset = useCallback(() => {
    for (const item of itemsRef.current) {
      URL.revokeObjectURL(item.previewUrl)
      if (item.resultUrl) URL.revokeObjectURL(item.resultUrl)
    }
    setItems([])
  }, [])

  const optimizeAll = useCallback(async (options: OptimizeImageOptions) => {
    const targets = itemsRef.current.filter((item) => item.status !== 'pending')
    if (!targets.length) return

    const targetIds = new Set(targets.map((item) => item.id))
    setItems((prev) => prev.map((item) => (targetIds.has(item.id) ? { ...item, status: 'pending', error: undefined } : item)))

    await runWithConcurrency(targets, MAX_CONCURRENT_UPLOADS, async (item) => {
      try {
        const result = await optimizeImage(item.file, options)
        const resultUrl = URL.createObjectURL(result.blob)
        setItems((prev) =>
          prev.map((current) => {
            if (current.id !== item.id) return current
            if (current.resultUrl) URL.revokeObjectURL(current.resultUrl)
            return { ...current, status: 'done', result, resultUrl, error: undefined }
          }),
        )
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to optimize image'
        setItems((prev) => prev.map((current) => (current.id === item.id ? { ...current, status: 'error', error: message } : current)))
      }
    })
  }, [])

  return { items, addFiles, removeItem, reset, optimizeAll }
}

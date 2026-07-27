import { useCallback, useState } from 'react'
import type { SitemapUrlEntry } from '@/features/tools/sitemap-generator/types'

function createEntry(): SitemapUrlEntry {
  return { id: crypto.randomUUID(), loc: '', lastmod: '', changefreq: '', priority: '' }
}

export function useSitemapEntries() {
  const [entries, setEntries] = useState<SitemapUrlEntry[]>([createEntry()])

  const addEntry = useCallback(() => {
    setEntries((prev) => [...prev, createEntry()])
  }, [])

  const removeEntry = useCallback((id: string) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id))
  }, [])

  const updateEntry = useCallback((id: string, patch: Partial<SitemapUrlEntry>) => {
    setEntries((prev) => prev.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)))
  }, [])

  return { entries, addEntry, removeEntry, updateEntry }
}

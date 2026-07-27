import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { ChangeFreq, SitemapUrlEntry } from '@/features/tools/sitemap-generator/types'

const CHANGE_FREQ_OPTIONS: ChangeFreq[] = ['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never']
const PRIORITY_OPTIONS = ['1.0', '0.9', '0.8', '0.7', '0.6', '0.5', '0.4', '0.3', '0.2', '0.1', '0.0']

interface SitemapUrlRowProps {
  entry: SitemapUrlEntry
  onChange: (id: string, patch: Partial<SitemapUrlEntry>) => void
  onRemove: (id: string) => void
}

export function SitemapUrlRow({ entry, onChange, onRemove }: SitemapUrlRowProps) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center">
      <Input
        placeholder="https://example.com/page"
        value={entry.loc}
        onChange={(event) => onChange(entry.id, { loc: event.target.value })}
        className="sm:flex-1"
        aria-label="URL"
      />
      <Input
        type="date"
        value={entry.lastmod}
        onChange={(event) => onChange(entry.id, { lastmod: event.target.value })}
        className="sm:w-40"
        aria-label="Last modified"
      />
      <Select
        value={entry.changefreq || undefined}
        onValueChange={(value) => onChange(entry.id, { changefreq: value as ChangeFreq })}
      >
        <SelectTrigger className="sm:w-36" aria-label="Change frequency">
          <SelectValue placeholder="Change freq" />
        </SelectTrigger>
        <SelectContent>
          {CHANGE_FREQ_OPTIONS.map((freq) => (
            <SelectItem key={freq} value={freq}>
              {freq}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={entry.priority || undefined} onValueChange={(value) => onChange(entry.id, { priority: value })}>
        <SelectTrigger className="sm:w-24" aria-label="Priority">
          <SelectValue placeholder="Priority" />
        </SelectTrigger>
        <SelectContent>
          {PRIORITY_OPTIONS.map((priority) => (
            <SelectItem key={priority} value={priority}>
              {priority}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => onRemove(entry.id)}
        aria-label="Remove URL"
        className="shrink-0"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  )
}

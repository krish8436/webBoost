import { Download, Loader2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatBytes } from '@/features/tools/image-optimizer/lib/formatBytes'
import type { QueueItem } from '@/features/tools/image-optimizer/types'

interface ImageQueueItemProps {
  item: QueueItem
  onRemove: (id: string) => void
  onDownload: (item: QueueItem) => void
}

export function ImageQueueItem({ item, onRemove, onDownload }: ImageQueueItemProps) {
  const savedPercent = item.result
    ? Math.max(0, Math.round((1 - item.result.optimizedSize / item.result.originalSize) * 100))
    : null

  return (
    <div className="flex items-center gap-3 rounded-lg border p-3">
      <img
        src={item.resultUrl ?? item.previewUrl}
        alt={item.file.name}
        className="h-12 w-12 shrink-0 rounded-md border object-cover"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{item.file.name}</p>
        <p className="text-xs text-muted-foreground">
          {formatBytes(item.file.size)}
          {item.result && (
            <>
              {' '}
              <span className="mx-1">→</span> {formatBytes(item.result.optimizedSize)}
            </>
          )}
          {item.status === 'error' && <span className="text-destructive"> — {item.error}</span>}
        </p>
      </div>

      {item.status === 'pending' && <Loader2 className="h-4 w-4 shrink-0 animate-spin text-muted-foreground" />}
      {item.status === 'error' && (
        <Badge variant="destructive" className="shrink-0">
          Failed
        </Badge>
      )}
      {item.status === 'done' && savedPercent !== null && (
        <Badge
          variant="secondary"
          className="shrink-0 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
        >
          {savedPercent > 0 ? `${savedPercent}% smaller` : 'Optimized'}
        </Badge>
      )}

      {item.status === 'done' && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => onDownload(item)}
          aria-label={`Download ${item.file.name}`}
        >
          <Download className="h-4 w-4" />
        </Button>
      )}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => onRemove(item.id)}
        disabled={item.status === 'pending'}
        aria-label={`Remove ${item.file.name}`}
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  )
}

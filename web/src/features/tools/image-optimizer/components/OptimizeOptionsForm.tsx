import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { OUTPUT_FORMATS, type OutputFormat } from '@/features/tools/image-optimizer/types'

interface OptimizeOptionsFormProps {
  format: OutputFormat
  onFormatChange: (format: OutputFormat) => void
  quality: number
  onQualityChange: (quality: number) => void
  width: string
  onWidthChange: (width: string) => void
  height: string
  onHeightChange: (height: string) => void
  disabled?: boolean
}

const FORMAT_LABELS: Record<OutputFormat, string> = {
  jpeg: 'JPEG',
  png: 'PNG',
  webp: 'WebP',
  avif: 'AVIF',
}

export function OptimizeOptionsForm({
  format,
  onFormatChange,
  quality,
  onQualityChange,
  width,
  onWidthChange,
  height,
  onHeightChange,
  disabled,
}: OptimizeOptionsFormProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-1.5">
        <Label htmlFor="format">Output format</Label>
        <Select value={format} onValueChange={(value) => onFormatChange(value as OutputFormat)} disabled={disabled}>
          <SelectTrigger id="format">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {OUTPUT_FORMATS.map((value) => (
              <SelectItem key={value} value={value}>
                {FORMAT_LABELS[value]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="quality">Quality ({quality})</Label>
        <Input
          id="quality"
          type="range"
          min={1}
          max={100}
          value={quality}
          onChange={(event) => onQualityChange(Number(event.target.value))}
          disabled={disabled}
          className="h-9 cursor-pointer accent-primary"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="width">Max width (px)</Label>
        <Input
          id="width"
          type="number"
          min={1}
          placeholder="Original"
          value={width}
          onChange={(event) => onWidthChange(event.target.value)}
          disabled={disabled}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="height">Max height (px)</Label>
        <Input
          id="height"
          type="number"
          min={1}
          placeholder="Original"
          value={height}
          onChange={(event) => onHeightChange(event.target.value)}
          disabled={disabled}
        />
      </div>
    </div>
  )
}

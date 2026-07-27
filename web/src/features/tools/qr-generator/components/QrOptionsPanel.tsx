import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  QR_ERROR_CORRECTION_LEVELS,
  QR_SIZES,
  type QrErrorCorrectionLevel,
  type QrOptions,
  type QrSize,
} from '@/features/tools/qr-generator/types'

interface QrOptionsPanelProps {
  options: QrOptions
  onChange: (options: QrOptions) => void
  disabled?: boolean
}

const ERROR_CORRECTION_LABELS: Record<QrErrorCorrectionLevel, string> = {
  L: 'Low (L) — ~7% recovery',
  M: 'Medium (M) — ~15% recovery',
  Q: 'Quartile (Q) — ~25% recovery',
  H: 'High (H) — ~30% recovery',
}

export function QrOptionsPanel({ options, onChange, disabled }: QrOptionsPanelProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-1.5">
        <Label htmlFor="qr-size">Size</Label>
        <Select
          value={String(options.size)}
          onValueChange={(value) => onChange({ ...options, size: Number(value) as QrSize })}
          disabled={disabled}
        >
          <SelectTrigger id="qr-size">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {QR_SIZES.map((size) => (
              <SelectItem key={size} value={String(size)}>
                {size} × {size}px
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="qr-ecl">Error correction</Label>
        <Select
          value={options.errorCorrectionLevel}
          onValueChange={(value) => onChange({ ...options, errorCorrectionLevel: value as QrErrorCorrectionLevel })}
          disabled={disabled}
        >
          <SelectTrigger id="qr-ecl">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {QR_ERROR_CORRECTION_LEVELS.map((level) => (
              <SelectItem key={level} value={level}>
                {ERROR_CORRECTION_LABELS[level]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="qr-dark-color">Foreground color</Label>
        <input
          id="qr-dark-color"
          type="color"
          value={options.darkColor}
          onChange={(event) => onChange({ ...options, darkColor: event.target.value })}
          disabled={disabled}
          className="h-9 w-full cursor-pointer rounded-md border border-input bg-transparent p-1 disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="qr-light-color">Background color</Label>
        <input
          id="qr-light-color"
          type="color"
          value={options.lightColor}
          onChange={(event) => onChange({ ...options, lightColor: event.target.value })}
          disabled={disabled}
          className="h-9 w-full cursor-pointer rounded-md border border-input bg-transparent p-1 disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>
    </div>
  )
}

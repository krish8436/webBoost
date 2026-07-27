import { Check, Moon, Sun } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { useTheme } from 'next-themes'

const OPTIONS = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
] as const

export function SettingsPage() {
  const { theme, setTheme } = useTheme()

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>Appearance</CardTitle>
        <CardDescription>Choose how WebBoost AI looks on your device</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setTheme(option.value)}
              className={cn(
                'relative flex flex-col items-center gap-2 rounded-lg border border-border p-4 text-sm font-medium transition-colors hover:bg-accent/60',
                theme === option.value && 'border-primary bg-accent/60 text-primary',
              )}
            >
              {theme === option.value && <Check className="absolute right-2 top-2 h-3.5 w-3.5" />}
              <option.icon className="h-5 w-5" />
              {option.label}
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

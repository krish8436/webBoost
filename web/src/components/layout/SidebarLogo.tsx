import { Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

export function SidebarLogo({ collapsed }: { collapsed?: boolean }) {
  return (
    <div className={cn('flex items-center gap-2 px-4 py-5', collapsed && 'justify-center px-0')}>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Zap className="h-4 w-4" />
      </span>
      {!collapsed && <span className="text-lg font-semibold">WebBoost AI</span>}
    </div>
  )
}

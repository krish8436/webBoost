import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import type { NavItem } from '@/lib/navConfig'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/hooks/useAuth'
import { hasPlanAccess } from '@/lib/plan'

export function SidebarNavItem({ item, collapsed }: { item: NavItem; collapsed?: boolean }) {
  const Icon = item.icon
  const { profile } = useAuth()
  const isLocked = item.premium && !hasPlanAccess(profile?.plan_tier, 'pro')

  return (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        cn(
          'relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors',
          'before:absolute before:inset-y-1.5 before:left-0 before:w-1 before:rounded-full before:bg-transparent',
          'hover:bg-accent/60 hover:text-foreground',
          isActive &&
            'bg-sidebar-active-bg text-sidebar-active-accent before:bg-sidebar-active-accent hover:bg-sidebar-active-bg hover:text-sidebar-active-accent',
          collapsed && 'justify-center px-2',
        )
      }
      title={collapsed ? item.label : undefined}
      end
    >
      <Icon className="h-4 w-4 shrink-0" />
      {!collapsed && (
        <span className="flex flex-1 items-center justify-between gap-2 truncate">
          {item.label}
          {isLocked && (
            <Badge variant="default" className="px-1.5 py-0 text-[10px] font-normal">
              Pro
            </Badge>
          )}
        </span>
      )}
    </NavLink>
  )
}

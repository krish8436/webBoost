import { PanelLeft, PanelLeftClose } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NAV_SECTIONS } from '@/lib/navConfig'
import { SidebarLogo } from '@/components/layout/SidebarLogo'
import { SidebarNavItem } from '@/components/layout/SidebarNavItem'
import { useUiStore } from '@/stores/useUiStore'

export function SidebarNav({ collapsed }: { collapsed?: boolean }) {
  return (
    <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-2">
      {NAV_SECTIONS.map((section) => (
        <div key={section.label || 'main'} className="space-y-1">
          {section.label && !collapsed && (
            <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground/70">
              {section.label}
            </p>
          )}
          {section.items.map((item) => (
            <SidebarNavItem key={item.path} item={item} collapsed={collapsed} />
          ))}
        </div>
      ))}
    </nav>
  )
}

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUiStore()

  return (
    <aside
      className={cn(
        'sticky top-0 hidden h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 lg:flex',
        sidebarCollapsed ? 'w-[72px]' : 'w-64',
      )}
    >
      <SidebarLogo collapsed={sidebarCollapsed} />
      <SidebarNav collapsed={sidebarCollapsed} />
      <button
        type="button"
        onClick={toggleSidebar}
        aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className="absolute -right-3 top-1/2 z-10 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-sidebar-border bg-background text-muted-foreground shadow-sm transition-colors hover:bg-accent hover:text-foreground"
      >
        {sidebarCollapsed ? <PanelLeft className="h-3.5 w-3.5" /> : <PanelLeftClose className="h-3.5 w-3.5" />}
      </button>
    </aside>
  )
}

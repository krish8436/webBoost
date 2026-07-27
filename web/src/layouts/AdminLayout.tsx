import { Outlet, useLocation, NavLink, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ADMIN_NAV_ITEMS, adminPageTitleForPath } from '@/lib/adminNavConfig'
import { SidebarLogo } from '@/components/layout/SidebarLogo'
import { Header } from '@/components/layout/Header'
import { ROUTES } from '@/app/router/routes'

export function AdminLayout() {
  const location = useLocation()
  const title = adminPageTitleForPath(location.pathname)

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
        <SidebarLogo />
        <nav className="flex-1 space-y-1 px-3 py-2">
          {ADMIN_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground',
                  'before:absolute before:inset-y-1.5 before:left-0 before:w-1 before:rounded-full before:bg-transparent',
                  isActive &&
                    'bg-sidebar-active-bg text-sidebar-active-accent before:bg-sidebar-active-accent hover:bg-sidebar-active-bg hover:text-sidebar-active-accent',
                )
              }
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-sidebar-border p-3">
          <Link
            to={ROUTES.DASHBOARD}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent/60 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to app
          </Link>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <Header title={`Admin · ${title}`} />
        <main className="flex-1 space-y-6 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

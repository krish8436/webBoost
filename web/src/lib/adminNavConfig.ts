import { Users, CreditCard, FileBarChart, Receipt, type LucideIcon } from 'lucide-react'
import { ROUTES } from '@/app/router/routes'

export interface AdminNavItem {
  label: string
  path: string
  icon: LucideIcon
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { label: 'Users', path: ROUTES.ADMIN_USERS, icon: Users },
  { label: 'Subscriptions', path: ROUTES.ADMIN_SUBSCRIPTIONS, icon: CreditCard },
  { label: 'Reports', path: ROUTES.ADMIN_REPORTS, icon: FileBarChart },
  { label: 'Payments', path: ROUTES.ADMIN_PAYMENTS, icon: Receipt },
]

export function adminPageTitleForPath(pathname: string): string {
  return ADMIN_NAV_ITEMS.find((item) => pathname.startsWith(item.path))?.label ?? 'Admin'
}

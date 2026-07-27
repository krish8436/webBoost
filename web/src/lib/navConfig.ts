import {
  LayoutDashboard,
  Gauge,
  FileBarChart,
  ImageIcon,
  Code2,
  Braces,
  QrCode,
  Map,
  CreditCard,
  User,
  Settings,
  type LucideIcon,
} from 'lucide-react'
import { ROUTES } from '@/app/router/routes'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
  comingSoon?: boolean
  premium?: boolean
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export function pageTitleForPath(pathname: string): string {
  const allItems = NAV_SECTIONS.flatMap((section) => section.items)
  const exact = allItems.find((item) => item.path === pathname)
  if (exact) return exact.label

  const prefixMatch = allItems
    .filter((item) => pathname.startsWith(item.path))
    .sort((a, b) => b.path.length - a.path.length)[0]
  return prefixMatch?.label ?? 'WebBoost AI'
}

export const NAV_SECTIONS: NavGroup[] = [
  {
    label: '',
    items: [{ label: 'Dashboard', path: ROUTES.DASHBOARD, icon: LayoutDashboard }],
  },
  {
    label: 'Tools',
    items: [
      { label: 'Analyzer', path: ROUTES.ANALYZER, icon: Gauge, comingSoon: true },
      { label: 'Reports', path: ROUTES.REPORTS, icon: FileBarChart, comingSoon: true },
      { label: 'Image Optimizer', path: ROUTES.IMAGE_OPTIMIZER, icon: ImageIcon },
      { label: 'Minifier', path: ROUTES.MINIFIER, icon: Code2 },
      { label: 'JSON Formatter', path: ROUTES.JSON_FORMATTER, icon: Braces },
      { label: 'QR Generator', path: ROUTES.QR_GENERATOR, icon: QrCode, premium: true },
      { label: 'Sitemap Generator', path: ROUTES.SITEMAP_GENERATOR, icon: Map, premium: true },
    ],
  },
  {
    label: 'Account',
    items: [
      { label: 'Billing', path: ROUTES.BILLING, icon: CreditCard },
      { label: 'My Profile', path: ROUTES.PROFILE, icon: User },
      { label: 'Settings', path: ROUTES.SETTINGS, icon: Settings },
    ],
  },
]

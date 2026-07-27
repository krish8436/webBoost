export const ROUTES = {
  HOME: '/',

  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  AUTH_CALLBACK: '/auth/callback',

  DASHBOARD: '/dashboard',

  ANALYZER: '/tools/analyzer',
  REPORTS: '/reports',
  REPORT_TRENDS: '/reports/trends',
  REPORT_DETAIL: '/reports/:id',
  IMAGE_OPTIMIZER: '/tools/image-optimizer',
  MINIFIER: '/tools/minifier',
  JSON_FORMATTER: '/tools/json-formatter',
  QR_GENERATOR: '/tools/qr-generator',
  SITEMAP_GENERATOR: '/tools/sitemap-generator',

  BILLING: '/billing',
  BILLING_PLANS: '/billing/plans',
  PROFILE: '/profile',
  SETTINGS: '/settings',

  ADMIN_USERS: '/admin/users',
  ADMIN_SUBSCRIPTIONS: '/admin/subscriptions',
  ADMIN_REPORTS: '/admin/reports',
  ADMIN_PAYMENTS: '/admin/payments',
} as const

export function reportDetailRoute(reportId: string) {
  return `/reports/${reportId}`
}

import { createBrowserRouter } from 'react-router-dom'
import { ROUTES } from '@/app/router/routes'
import { HomeRedirect } from '@/app/router/HomeRedirect'
import { ProtectedRoute } from '@/app/router/ProtectedRoute'
import { GuestOnlyRoute } from '@/app/router/GuestOnlyRoute'
import { AdminRoute } from '@/app/router/AdminRoute'
import { AuthLayout } from '@/layouts/AuthLayout'
import { AppLayout } from '@/layouts/AppLayout'
import { AdminLayout } from '@/layouts/AdminLayout'
import { NotFoundPage } from '@/components/common/NotFoundPage'

import { LoginPage } from '@/features/auth/pages/LoginPage'
import { SignupPage } from '@/features/auth/pages/SignupPage'
import { ForgotPasswordPage } from '@/features/auth/pages/ForgotPasswordPage'
import { ResetPasswordPage } from '@/features/auth/pages/ResetPasswordPage'
import { AuthCallbackPage } from '@/features/auth/pages/AuthCallbackPage'

import { DashboardHomePage } from '@/features/dashboard/pages/DashboardHomePage'
import { AnalyzerPage } from '@/features/analyzer/pages/AnalyzerPage'
import { ReportsPage } from '@/features/reports/pages/ReportsPage'
import { ReportDetailPage } from '@/features/reports/pages/ReportDetailPage'
import { ImageOptimizerPage } from '@/features/tools/image-optimizer/pages/ImageOptimizerPage'
import { MinifierPage } from '@/features/tools/minifier/pages/MinifierPage'
import { JsonFormatterPage } from '@/features/tools/json-formatter/pages/JsonFormatterPage'
import { QrGeneratorPage } from '@/features/tools/qr-generator/pages/QrGeneratorPage'
import { SitemapGeneratorPage } from '@/features/tools/sitemap-generator/pages/SitemapGeneratorPage'
import { BillingPage } from '@/features/billing/pages/BillingPage'
import { BillingPlansPage } from '@/features/billing/pages/BillingPlansPage'
import { ProfilePage } from '@/features/profile/pages/ProfilePage'
import { SettingsPage } from '@/features/profile/pages/SettingsPage'

import { AdminUsersPage } from '@/features/admin/pages/AdminUsersPage'
import { AdminSubscriptionsPage } from '@/features/admin/pages/AdminSubscriptionsPage'
import { AdminReportsPage } from '@/features/admin/pages/AdminReportsPage'
import { AdminPaymentsPage } from '@/features/admin/pages/AdminPaymentsPage'

export const router = createBrowserRouter([
  { path: ROUTES.HOME, element: <HomeRedirect /> },
  { path: ROUTES.AUTH_CALLBACK, element: <AuthCallbackPage /> },
  {
    element: <GuestOnlyRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: ROUTES.LOGIN, element: <LoginPage /> },
          { path: ROUTES.SIGNUP, element: <SignupPage /> },
          { path: ROUTES.FORGOT_PASSWORD, element: <ForgotPasswordPage /> },
          { path: ROUTES.RESET_PASSWORD, element: <ResetPasswordPage /> },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: ROUTES.DASHBOARD, element: <DashboardHomePage /> },
          { path: ROUTES.ANALYZER, element: <AnalyzerPage /> },
          { path: ROUTES.REPORTS, element: <ReportsPage /> },
          { path: ROUTES.REPORT_TRENDS, element: <ReportsPage /> },
          { path: ROUTES.REPORT_DETAIL, element: <ReportDetailPage /> },
          { path: ROUTES.IMAGE_OPTIMIZER, element: <ImageOptimizerPage /> },
          { path: ROUTES.MINIFIER, element: <MinifierPage /> },
          { path: ROUTES.JSON_FORMATTER, element: <JsonFormatterPage /> },
          { path: ROUTES.QR_GENERATOR, element: <QrGeneratorPage /> },
          { path: ROUTES.SITEMAP_GENERATOR, element: <SitemapGeneratorPage /> },
          { path: ROUTES.BILLING, element: <BillingPage /> },
          { path: ROUTES.BILLING_PLANS, element: <BillingPlansPage /> },
          { path: ROUTES.PROFILE, element: <ProfilePage /> },
          { path: ROUTES.SETTINGS, element: <SettingsPage /> },
        ],
      },
      {
        element: <AdminRoute />,
        children: [
          {
            element: <AdminLayout />,
            children: [
              { path: ROUTES.ADMIN_USERS, element: <AdminUsersPage /> },
              { path: ROUTES.ADMIN_SUBSCRIPTIONS, element: <AdminSubscriptionsPage /> },
              { path: ROUTES.ADMIN_REPORTS, element: <AdminReportsPage /> },
              { path: ROUTES.ADMIN_PAYMENTS, element: <AdminPaymentsPage /> },
            ],
          },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])

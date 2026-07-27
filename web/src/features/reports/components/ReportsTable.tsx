import { Link } from 'react-router-dom'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { EmptyState } from '@/components/dashboard/EmptyState'
import { reportDetailRoute } from '@/app/router/routes'
import type { Report, ReportStatus } from '@/types/report.types'

const STATUS_VARIANT: Record<ReportStatus, 'secondary' | 'outline' | 'destructive'> = {
  queued: 'outline',
  running: 'outline',
  completed: 'secondary',
  failed: 'destructive',
}

function formatDate(value: string) {
  return new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

export function ReportsTable({ reports }: { reports: Report[] }) {
  if (reports.length === 0) {
    return <EmptyState title="No reports yet" description="Run your first analysis to see it here." />
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>URL</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>
            <span className="sm:hidden">Perf.</span>
            <span className="hidden sm:inline">Performance</span>
          </TableHead>
          <TableHead className="hidden sm:table-cell">SEO</TableHead>
          <TableHead className="hidden md:table-cell">Requested</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {reports.map((report) => (
          <TableRow key={report.id} className="cursor-pointer">
            <TableCell className="max-w-[140px] truncate font-medium sm:max-w-xs">
              <Link to={reportDetailRoute(report.id)} className="hover:underline">
                {report.url}
              </Link>
            </TableCell>
            <TableCell>
              <Badge variant={STATUS_VARIANT[report.status]} className="capitalize">
                {report.status}
              </Badge>
            </TableCell>
            <TableCell>{report.performance_score ?? '—'}</TableCell>
            <TableCell className="hidden sm:table-cell">{report.seo_score ?? '—'}</TableCell>
            <TableCell className="hidden text-muted-foreground md:table-cell">
              {formatDate(report.requested_at)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

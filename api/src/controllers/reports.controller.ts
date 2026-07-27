import type { Request, Response, NextFunction } from 'express'
import { z } from 'zod'
import { getOrCreateSite } from '../repositories/sites.repo.js'
import { createReport, getReportForUser, listReportsForUser } from '../repositories/reports.repo.js'
import { runAnalysis } from '../services/analysis.service.js'
import { ApiError } from '../lib/ApiError.js'

const createReportSchema = z.object({
  url: z.string().url('Enter a valid URL, including https://'),
})

export async function createReportHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = createReportSchema.safeParse(req.body)
    if (!parsed.success) {
      throw new ApiError(400, parsed.error.issues[0]?.message ?? 'Invalid request', 'validation_error')
    }

    const userId = req.user!.id
    const site = await getOrCreateSite(userId, parsed.data.url)
    const report = await createReport(userId, site.id, parsed.data.url)

    // Fire-and-forget: the client polls GET /reports/:id for progress.
    setImmediate(() => {
      void runAnalysis(report.id, parsed.data.url)
    })

    res.status(202).json({ reportId: report.id })
  } catch (err) {
    next(err)
  }
}

export async function getReportHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.user!.id
    const reportId = String(req.params.id)
    const result = await getReportForUser(userId, reportId)
    res.json(result)
  } catch (err) {
    next(err)
  }
}

export async function listReportsHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.user!.id
    const reports = await listReportsForUser(userId)
    res.json({ reports })
  } catch (err) {
    next(err)
  }
}

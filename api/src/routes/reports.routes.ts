import { Router } from 'express'
import { requireAuth } from '../middleware/auth.middleware.js'
import { createReportHandler, getReportHandler, listReportsHandler } from '../controllers/reports.controller.js'

export const reportsRouter = Router()

reportsRouter.use(requireAuth)
reportsRouter.post('/reports', createReportHandler)
reportsRouter.get('/reports', listReportsHandler)
reportsRouter.get('/reports/:id', getReportHandler)

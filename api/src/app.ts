import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { pinoHttp } from 'pino-http'
import { rateLimit } from 'express-rate-limit'
import { env } from './config/env.js'
import { healthRouter } from './routes/health.routes.js'
import { meRouter } from './routes/me.routes.js'
import { reportsRouter } from './routes/reports.routes.js'
import { imageOptimizerRouter } from './routes/imageOptimizer.routes.js'
import { billingRouter } from './routes/billing.routes.js'
import { notFoundHandler, errorHandler } from './middleware/error.middleware.js'

export function createApp() {
  const app = express()

  app.use(helmet())
  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(',').map((origin) => origin.trim()),
      credentials: true,
    }),
  )
  app.use(pinoHttp({ level: env.NODE_ENV === 'production' ? 'info' : 'debug' }))
  app.use(
    rateLimit({
      windowMs: 60_000,
      limit: 120,
      standardHeaders: true,
      legacyHeaders: false,
    }),
  )
  app.use(express.json())

  app.use(healthRouter)
  app.use(meRouter)
  app.use(reportsRouter)
  app.use(imageOptimizerRouter)
  app.use(billingRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}

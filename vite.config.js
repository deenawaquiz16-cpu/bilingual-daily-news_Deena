import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { getDatabasePath, listSubmissionDetails, saveSubmission, updateQuickCheckOverride } from './server/submissionsDb.mjs'

const HISTORY_PASSWORD = 'dasol1441'

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = ''

    req.on('data', (chunk) => {
      body += chunk
    })

    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {})
      } catch (error) {
        reject(error)
      }
    })

    req.on('error', reject)
  })
}

function validateSubmission(payload) {
  if (!payload?.article?.id || !payload?.article?.title || !payload?.responses) {
    return 'Missing required submission fields.'
  }

  return null
}

function isAuthorizedHistoryRequest(req) {
  return req.headers['x-history-password'] === HISTORY_PASSWORD
}

function submissionsApiPlugin() {
  return {
    name: 'submissions-api',
    configureServer(server) {
      server.middlewares.use('/api/submissions', async (req, res) => {
        if (req.method === 'POST') {
          try {
            const payload = await readJsonBody(req)
            const validationError = validateSubmission(payload)

            if (validationError) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: validationError }))
              return
            }

            const result = saveSubmission(payload)

            res.statusCode = 201
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({
              id: result.id,
              submittedAt: result.submitted_at,
              databasePath: getDatabasePath(),
              submission: result,
            }))
            return
          } catch (error) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: error.message }))
            return
          }
        }

        if (req.method === 'GET') {
          if (!isAuthorizedHistoryRequest(req)) {
            res.statusCode = 401
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Unauthorized' }))
            return
          }

          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({
            databasePath: getDatabasePath(),
            submissions: listSubmissionDetails(200),
          }))
          return
        }

        if (req.method === 'PATCH') {
          if (!isAuthorizedHistoryRequest(req)) {
            res.statusCode = 401
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Unauthorized' }))
            return
          }

          try {
            const payload = await readJsonBody(req)

            if (!payload?.submissionId || payload?.questionIndex === undefined || !payload?.status) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'Missing override fields.' }))
              return
            }

            const updatedSubmission = updateQuickCheckOverride(
              payload.submissionId,
              String(payload.questionIndex),
              payload.status,
              payload.note ?? '',
            )

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ submission: updatedSubmission }))
            return
          } catch (error) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: error.message }))
            return
          }
        }

        res.statusCode = 405
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: 'Method not allowed' }))
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), submissionsApiPlugin()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  }
})

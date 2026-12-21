# Go to Express Migration Audit and Mapping

Audit date: 2026-12-21

## Audit findings

The repository contained one Go module and one Go source file:

- `backend/go.mod` (`github.com/gin-gonic/gin v1.10.0`)
- `backend/cmd/server/main.go`
- `backend/Dockerfile`

The Go server implemented only three public endpoints. It did not contain database connections, queries, models, migrations, authentication, authorization, file uploads, or domain middleware. SQL Server settings were passed through environment variables and were not consumed by the Go application.

The active React frontend does not call the API. The separate committed `bmc-app.js` bundle contains references to `/api/auth/login`, `/api/auth/me`, `/api/auth/logout`, `/api/admin/pemadaman/employees/import`, and `/api/admin/pemadaman/employees/stats`, but no corresponding Go handlers, schemas, or business rules exist in this repository. Those endpoints are therefore not silently invented during this migration.

## Migration mapping

| Existing Go component | New Express component | Status |
| --- | --- | --- |
| `main.go` config loading | `backend/src/config/env.js` | Complete |
| Gin server and lifecycle | `backend/src/server.js` | Complete |
| Gin application/router | `backend/src/app.js` | Complete |
| Go handlers | `backend/src/controllers/` | Complete for existing handlers |
| Go routes | `backend/src/routes/opportunities.routes.js` | Complete |
| Go middleware | `backend/src/middleware/cors.js`, `error-handler.js` | Complete for existing behavior; CORS now honors configured origins |
| Go database layer | `backend/src/config/database.js` | Prepared, no Go query layer existed |
| Go authentication | N/A | No Go authentication existed |
| Go authorization | N/A | No Go authorization existed |
| Go validation | Express JSON parser and shared error handling | No Go request validation existed |
| Go file upload | N/A | No Go upload functionality existed |
| Go Docker build | `backend/Dockerfile` | Complete |

## Preserved endpoints

| Method | Path | Response |
| --- | --- | --- |
| GET | `/healthz` | `{ "status": "ok", "service": "bmc-recruitment-public-api" }` |
| GET | `/readyz` | `{ "status": "ready" }` |
| GET | `/api/v1/opportunities` | `{ "items": [], "message": "opportunities endpoint is ready" }` |

No database operation is executed at startup or by these endpoints. This avoids changing or assuming anything about production data while preserving the existing behavior.

# Portfolio FastAPI backend

## Run locally

Install uv from https://docs.astral.sh/uv/getting-started/installation/ if needed.
From the repository root:

```powershell
cd backend
uv sync --locked
uv run fastapi dev
```

Start the frontend separately: `cd frontend`, `npm ci`, `npm run dev`.
Vite proxies `/api` to FastAPI on port 8000. No CORS setup is needed.
Local interactive docs: http://127.0.0.1:8000/api/docs
Production docs: https://personal-portfolio-indol-kappa-81.vercel.app/api/docs
Tests: `uv run --locked pytest` inside `backend/`.

## Routes and UI

| Method | Path | Behavior | UI |
| --- | --- | --- | --- |
| GET | `/api/projects` | Return actual projects from `data/projects.json`. Optional case-insensitive substring `q` (1-100 characters) and exact technology `skill` (1-50) combine with AND. 200 with total and project list; 422 for invalid filters. | Homepage project search and form project choices |
| GET | `/api/projects/{slug}` | Return a complete case study by slug, or 404 if unknown. | Individual case-study pages |
| POST | `/api/inquiries` | Validate `name`, `email`, `project_slug`, `message`; append to temporary list; return 201 with UUID, timestamp, and private edit token. 422 for invalid input, 404 for unknown project, 503 if capacity reaches 500. | Create inquiry |
| PUT | `/api/inquiries/{inquiry_id}` | Replace the visitor's own inquiry after validating the same body. 200 when updated; 401 if token missing, 403 if wrong, 404 if expired or unknown project, 422 for invalid input. | Save changes |
| DELETE | `/api/inquiries/{inquiry_id}` | Delete the visitor's own inquiry. 204 on success; 401/403/404 as above. | Delete inquiry, then Confirm delete |

PUT and DELETE require `Authorization: Bearer <edit_token>` using the random token
returned by POST. Only a SHA-256 digest is retained on the server. The frontend
holds the token in the current tab's React state, never in a URL. There is no public
endpoint that lists inquiry names, emails, or messages. Editing preserves the ID
and original timestamp. Failed validation leaves the original record unchanged.

The inquiry form validates a trimmed name (1-80 characters), a valid email (max 254),
a known project slug (max 50), and a trimmed message (10-2000). Unknown JSON fields
are rejected. Every mutation response uses `Cache-Control: no-store`.

## Real content and temporary storage

`backend/data/projects.json` is the sole project-content source. It contains the
real portfolio projects, not sample records. The duplicate frontend project array
was removed; React loads the list and case studies using fetch. TypeScript types
remain in `frontend/src/data/projects.ts`. Loading, empty, failure, and retry states
are shown to the visitor. Project illustrations remain clearly labeled conceptual.

Inquiries intentionally remain an in-memory classroom demo from Week 5. They are
not emailed or durable. Restarting Python, a Vercel cold start, or another function
instance can make an inquiry unavailable; refreshing the browser also discards
the private edit token. The form explains this and offers a new inquiry after an
expired record. Use the portfolio email link for real messages. A database-backed
contact service would be a separate production feature.

## curl example

Save the following as inquiry.json and use the interactive docs or curl:

```json
{"name":"Demo Visitor","email":"visitor@example.com","project_slug":"sentinel","message":"How did you evaluate the failure-risk model?"}
```

```powershell
curl.exe "http://127.0.0.1:8000/api/projects?q=shipment&skill=Python"
curl.exe "http://127.0.0.1:8000/api/projects/sentinel"
curl.exe -X POST "http://127.0.0.1:8000/api/inquiries" -H "Content-Type: application/json" --data-binary "@inquiry.json"
```

## Deployment

`api/index.py` imports this single FastAPI app. `vercel.json` builds the frontend
and routes `/api/*` to the Python function, including `backend/data/**` in its bundle.
To change dependencies, update the uv project and export both manifests:

```powershell
uv export --locked --no-dev --no-emit-project --no-hashes --output-file requirements.txt
Copy-Item requirements.txt ../requirements.txt
```

Push to main to deploy on the existing Vercel project. GitHub Actions tests the
backend and frontend. Static-only hosts cannot execute the Python API.

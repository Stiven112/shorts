# USCIS Case Tracker MVP

Internal web application for daily USCIS case tracking with provider abstraction, status history, and notification center.

## Architecture
- Next.js App Router + TypeScript + Tailwind.
- PostgreSQL + Prisma for relational data.
- Provider abstraction for USCIS status integration:
  - Mock provider for local development.
  - USCIS provider stub for official API credential wiring.
- Daily tracking service reusable by cron and protected admin endpoint.
- Notification Center with read/unread state, priority, filtering, and bulk actions.

## Core modules
- `app/` pages and API routes.
- `lib/services/tracking-service.ts` batch/single checks + notifications.
- `lib/services/event-normalization.ts` status text → event type/priority mapping.
- `lib/services/notification-service.ts` notification persistence + read toggles.
- `lib/providers/*` provider abstraction and payload normalization.

## Prisma entities
- `User`
- `Case` (extended fields including `formType`, `statusTextEn/Es`, descriptions, submitted/modified dates)
- `CaseStatusHistory` (event type + raw payload)
- `Notification` (eventType, priority, read state, timestamps, case linkage)
- `ImportJob`
- `ImportRowResult`

## Environment
Copy `.env.example` to `.env`:
- `DATABASE_URL`
- `CASE_STATUS_PROVIDER` (`mock` or `uscis`)
- `USCIS_API_BASE_URL`
- `USCIS_API_KEY`
- `NOTIFY_EMAIL`

## Local setup
1. `npm install`
2. `cp .env.example .env`
3. `npm run prisma:generate`
4. `npm run prisma:migrate -- --name init`
5. `npm run prisma:seed`
6. `npm run dev`

Demo accounts:
- `admin@example.com / AdminPass123!`
- `staff@example.com / StaffPass123!`

## Daily job
- Endpoint: `POST /api/check/daily` (admin protected).
- Script: `npm run check:daily`.
- Run from external cron once daily.

## Notification Center
- Page: `/notifications`
- Features:
  - search by title/message
  - filters by form type, event type, priority, date range, read/unread
  - bulk mark read/unread
  - priority/event badges and links to case details

## Tests
Run:
```bash
npm test
```

Coverage includes:
- receipt number validation
- form type extraction from provider payload
- status-to-event normalization
- notification creation and read/unread behavior rules

## Docker
```bash
docker compose up --build
```

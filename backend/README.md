# Tuto Backend

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill in values (MongoDB must be running locally or use Atlas)
3. `npm run dev`

## Endpoints
| Method | Route | Auth | Body |
|---|---|---|---|
| POST | /api/auth/register | no | name, email, password, role (student/tutor) |
| POST | /api/auth/login | no | email, password |
| GET | /api/auth/me | Bearer token | - |
| GET | /api/health | no | - |

# AI-Genius JWT Authentication & RBAC Assignment

This project implements a secure stateless authentication and authorization subsystem using Node.js, Express, JWT access tokens, refresh tokens in httpOnly cookies, bcrypt password hashing, and role-based access control.

## Roles
- Admin
- Premium_User
- Free_User

## Test Users
| Role | Email | Password |
|---|---|---|
| Admin | admin@aigenius.com | Admin@123 |
| Premium_User | premium@aigenius.com | Premium@123 |
| Free_User | free@aigenius.com | Free@123 |

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```

Server runs on `http://localhost:5000`.

## Workflow
1. Login using `POST /api/auth/login`.
2. Copy the returned access token.
3. Call protected endpoints using header:
   `Authorization: Bearer <accessToken>`
4. Use `POST /api/auth/refresh` to get a new access token from the refresh token cookie.
5. Use role endpoints to verify access denied and allowed cases.

## Main Endpoints
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `GET /api/ai/free-model`
- `POST /api/ai/premium-model`
- `DELETE /api/ai/purge-cache`

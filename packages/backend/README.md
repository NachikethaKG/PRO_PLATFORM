# Pro Platform Backend

NestJS-based REST API with WebSocket support for real-time updates.

## Setup

```bash
npm install
```

## Environment Variables

Create a `.env` file:

```
DATABASE_URL=postgresql://user:password@localhost:5432/pro_platform
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRATION=24h
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

## Database Migrations

```bash
npx prisma migrate dev
```

## Running

Development:
```bash
npm run dev
```

Production:
```bash
npm run build
npm run start
```

## API Endpoints

- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /auth/me` - Get current user
- `GET /projects` - List user projects
- `POST /projects` - Create project
- `GET /issues/project/:projectId` - List project issues
- `POST /issues/project/:projectId` - Create issue
- `PUT /issues/:id` - Update issue

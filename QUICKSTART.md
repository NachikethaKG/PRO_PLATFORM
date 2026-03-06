# Nexus Platform - Quick Start Guide

## Prerequisites

- Node.js 16+ and npm
- PostgreSQL 12+ running locally or remote connection string
- Git (for version control)

---

## 1️⃣ Installation

### Step 1: Install Dependencies
```bash
cd c:\Git\Pro_Platform
npm install
```

This will install all packages in the monorepo (backend, frontend, common).

### Step 2: Configure Environment

Create `.env` file in the backend package:
```bash
# /packages/backend/.env
DATABASE_URL="postgresql://user:password@localhost:5432/nexus_dev"
JWT_SECRET="your-super-secret-jwt-key-min-32-chars"
PORT=3000
CORS_ORIGIN="http://localhost:5173"
NODE_ENV="development"
```

**Database Setup:**
- Create PostgreSQL database: `createdb nexus_dev`
- Update `DATABASE_URL` with your connection string

### Step 3: Database Migration

```bash
cd packages/backend
npx prisma migrate dev --name init
```

This creates all tables defined in `prisma/schema.prisma`.

---

## 2️⃣ Running the Application

### Terminal 1: Start Backend Server
```bash
cd packages/backend
npm run start:dev
```

Server runs on `http://localhost:3000`

Expected output:
```
[NestJS] 12/11/2025, 10:30:45 AM LOG [NestFactory] Starting Nest application...
[Nest] 12/11/2025, 10:30:46 AM LOG [InstanceLoader] DatabaseModule dependencies initialized
[Nest] 12/11/2025, 10:30:46 AM LOG [RoutesResolver] AuthController {/auth}: true
[Nest] 12/11/2025, 10:30:46 AM LOG [NestApplication] Nest application successfully started on port 3000
```

### Terminal 2: Start Frontend Dev Server
```bash
cd packages/frontend
npm run dev
```

Application runs on `http://localhost:5173`

---

## 3️⃣ Using the Application

### Create Your First Account
1. Navigate to `http://localhost:5173/auth/signup`
2. Fill in: First Name, Last Name, Email, Password (min 6 chars)
3. Click "Sign Up"

### Create Your First Project
1. You're redirected to Dashboard
2. Click "+ New Project"
3. Fill in: Project Name, Project Key, Description
4. Click "Create Project"

### Create Issues in Your Project
1. Click on a project card to open the Kanban board
2. Click "+ Create Issue"
3. Fill in: Title, Type (task/bug/feature), Priority, Description
4. Click "Create Issue"
5. Issue appears in "Todo" column with auto-generated key (e.g., NEX-1)

### Manage Issues
1. Click an issue card to view details
2. Change status via dropdown: Todo → In Progress → In Review → Done
3. Add comments in the Comments section
4. All changes are logged to ActivityLog (visible in database)

---

## 4️⃣ API Endpoints Reference

### Authentication
```
POST   /auth/register
POST   /auth/login
GET    /auth/me
```

### Projects
```
GET    /projects                    # Your projects
POST   /projects                    # Create project
GET    /projects/:id                # Get project
PUT    /projects/:id                # Update project
DELETE /projects/:id                # Delete project
```

### Issues
```
GET    /issues/project/:projectId   # Project issues
POST   /issues/project/:projectId   # Create issue
GET    /issues/:id                  # Get issue
PUT    /issues/:id                  # Update issue
DELETE /issues/:id                  # Delete issue
POST   /issues/:id/status           # Change status
POST   /issues/:id/assign           # Assign to user
POST   /issues/:id/comments         # Add comment
```

### Testing with Postman/cURL

```bash
# 1. Register
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'

# 2. Login (copy token from response)
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'

# 3. Create Project (using token)
curl -X POST http://localhost:3000/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "My Project",
    "key": "MP",
    "description": "Test project"
  }'
```

---

## 5️⃣ Database Inspection

### View Tables & Data
```bash
cd packages/backend

# Open Prisma Studio
npx prisma studio
```

Opens interactive database GUI at `http://localhost:5555`

### Run SQL Queries
```bash
# Connect to PostgreSQL
psql -U postgres -d nexus_dev

# View all users
SELECT id, email, "firstName", "lastName" FROM "User";

# View projects
SELECT id, name, key FROM "Project";

# View issues
SELECT id, key, title, status FROM "Issue";

# View activity logs (all changes)
SELECT * FROM "ActivityLog" ORDER BY "createdAt" DESC LIMIT 10;
```

---

## 6️⃣ Project Structure

```
/packages
├── backend/                  # NestJS server
│   ├── src/
│   │   ├── auth/            # Authentication (JWT, strategies)
│   │   ├── controllers/      # API endpoints
│   │   ├── services/         # Business logic
│   │   ├── database/         # Prisma & database config
│   │   ├── utils/            # Helper functions
│   │   ├── app.ts            # NestJS module
│   │   └── main.ts           # Server entry point
│   ├── prisma/              # Database schema
│   └── package.json
│
├── frontend/                 # React + TypeScript
│   ├── src/
│   │   ├── pages/           # Page components
│   │   ├── components/       # Reusable UI components
│   │   ├── store/           # Redux state management
│   │   ├── hooks/           # Custom React hooks
│   │   ├── api/             # API clients
│   │   ├── AppRouter.tsx    # React Router setup
│   │   └── App.tsx          # Root component
│   ├── public/              # Static assets
│   └── package.json
│
└── common/                   # Shared code
    ├── src/
    │   ├── types.ts         # TypeScript interfaces
    │   ├── constants.ts     # Shared enums
    │   ├── validation.ts    # Zod schemas
    │   └── index.ts         # Re-exports
    └── package.json
```

---

## 7️⃣ Development Tips

### Hot Reload
- **Backend**: Auto-reloads on file changes via `npm run start:dev`
- **Frontend**: Vite provides instant HMR on file changes

### Debugging

**Backend:**
```bash
# Add breakpoints in VS Code
# Launch: Debug NestJS (configured in .vscode/launch.json)
# Or use: npm run start:debug
```

**Frontend:**
- Open DevTools (F12)
- Redux DevTools extension: View all state changes
- Network tab: Inspect API calls

### Database Schema Changes

```bash
cd packages/backend

# Edit prisma/schema.prisma
# Then run:
npx prisma migrate dev --name descriptive_name

# Rollback (only in dev):
npx prisma migrate resolve --rolled-back name_of_migration
```

---

## 8️⃣ Common Issues & Solutions

### Port Already in Use
```bash
# Backend (3000)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Frontend (5173)
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### PostgreSQL Connection Error
```bash
# Test connection
psql -h localhost -U postgres -c "SELECT 1"

# Check DATABASE_URL in .env
# Format: postgresql://USER:PASSWORD@HOST:PORT/DATABASE
```

### Prisma Errors
```bash
# Regenerate Prisma client
npx prisma generate

# Reset database (dev only - deletes all data!)
npx prisma migrate reset
```

### TypeScript Errors in IDE
```bash
# Might show errors until npm install completes
# These are expected and resolve after dependencies install
```

---

## 9️⃣ Features Implemented

✅ User registration & login with JWT  
✅ Email/password authentication  
✅ Organizations with member roles  
✅ Projects with unique keys  
✅ Kanban board with 4 columns  
✅ Issue creation and management  
✅ Status transitions and assignment  
✅ Comments on issues  
✅ Activity logging (all changes tracked)  
✅ Search issues by key/title  
✅ Role-based access control  
✅ Responsive UI  

---

## 🔟 Next: Phase 2 (Real-Time)

After Phase 1 testing, Phase 2 adds:
- WebSocket support for real-time updates
- Live board refresh when teammates update issues
- Real-time comment notifications
- Presence indicators (who's online)

```bash
# Socket.io client already configured
# Just implement gateway in backend:
# src/sockets/issue.gateway.ts
```

---

## 📚 Documentation

- **Backend API**: See `packages/backend/src/controllers/`
- **Database Schema**: See `packages/backend/prisma/schema.prisma`
- **Types**: See `packages/common/src/types.ts`
- **Phase 1 Summary**: See `PHASE_1_COMPLETION_SUMMARY.md`
- **Execution Status**: See `EXECUTION_STATUS.md`

---

## 🎯 Troubleshooting

Need help? Check:
1. **Port conflicts**: `netstat -ano | findstr :3000` or `:5173`
2. **Database connection**: `psql -h localhost -U postgres`
3. **Logs**: Check terminal output for error messages
4. **Prisma**: `npx prisma generate` to regenerate types

---

## 🚀 You're Ready!

Your Nexus platform is ready to use. Start by:
1. Creating an account via signup page
2. Creating a project
3. Creating issues and moving them through the board
4. Adding comments to collaborate
5. Watching the ActivityLog grow in the database

**Happy building! 🎉**

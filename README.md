# Pro Platform

A professional project management platform with real-time collaboration, built with a modern tech stack.

## Architecture

- **Frontend**: React + TypeScript + Redux Toolkit + Tailwind CSS
- **Backend**: NestJS + Express + Prisma + WebSockets
- **Shared**: TypeScript types and validation schemas
- **Real-time**: Socket.io for live updates

## Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts both backend (port 3001) and frontend (port 3000) concurrently.

### Build

```bash
npm run build
```

### Testing

```bash
npm run test
```

### Linting & Formatting

```bash
npm run lint
npm run format
```

## Project Structure

```
/pro_platform
├── /packages
│   ├── /backend      # NestJS API and WebSocket server
│   ├── /frontend     # React SPA with Redux state management
│   └── /common       # Shared TypeScript types and utilities
├── package.json      # Monorepo configuration with workspaces
└── tsconfig.json     # Root TypeScript configuration
```

## Key Features

- 🔐 JWT-based authentication with role-based access control (RBAC)
- 📊 Project and issue management
- 🔄 Real-time updates via WebSocket
- 💾 Prisma ORM for type-safe database access
- 🎯 JQL-like query support for advanced filtering
- 📱 Responsive design with Tailwind CSS
- ✅ Full TypeScript coverage across all packages

## Environment Variables

Create a `.env` file in `/packages/backend`:

```
DATABASE_URL=postgresql://user:password@localhost:5432/pro_platform
JWT_SECRET=your-secret-key
JWT_EXPIRATION=24h
NODE_ENV=development
```

## License

Proprietary
# PRO_PLATFORM

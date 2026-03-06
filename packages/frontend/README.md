# Pro Platform Frontend

React + TypeScript SPA with Redux state management and real-time WebSocket updates.

## Setup

```bash
npm install
```

## Environment Variables

Create a `.env` file:

```
REACT_APP_API_URL=http://localhost:3001
```

## Running

Development:
```bash
npm start
```

Production build:
```bash
npm run build
```

## Features

- Multi-page routing with role-based protection
- Redux Toolkit for state management
- Real-time updates via Socket.io
- Kanban board view with drag-and-drop
- JQL-like filtering
- Responsive design with Tailwind CSS

## Pages

- `/` - Landing page
- `/auth/login` - Login page
- `/auth/signup` - Sign up page
- `/dashboard` - My Work dashboard
- `/projects/:id/board` - Project board (Kanban)
- `/projects/:id/issues/:id` - Issue detail
- `/projects/:id/settings` - Project settings

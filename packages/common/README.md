# Pro Platform Common Library

Shared TypeScript types, constants, and validation schemas for backend and frontend.

## Exports

### Types (`types.ts`)

- `IUser` - User interface
- `IProject` - Project interface
- `IIssue` - Issue/ticket interface
- `IComment` - Comment interface
- `IActivityLog` - Activity log interface
- `IAuthResponse`, `IAuthToken` - Authentication responses
- `IJwtPayload` - JWT payload
- `IIssueFilter` - Issue filtering options

### Constants (`constants.ts`)

- `ISSUE_STATUSES`, `ISSUE_PRIORITIES`, `ISSUE_TYPES`
- `ROLES` - User role constants
- `CONSTRAINTS` - Validation constraints
- `SOCKET_EVENTS` - WebSocket event names
- `ERROR_MESSAGES` - Standard error messages

### Validation (`validation.ts`)

Zod schemas for:
- Auth (login, register)
- Projects (create, update)
- Issues (create, update)
- Comments
- Pagination and filtering

## Usage

```typescript
import { IIssue, IProject, issueFilterSchema } from '@pro-platform/common';
```

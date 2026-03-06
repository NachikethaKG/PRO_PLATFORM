// File size constants (in bytes)
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
export const MAX_AVATAR_SIZE = 2 * 1024 * 1024; // 2 MB

// Pagination defaults
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;
export const MIN_PAGE_SIZE = 1;

// Issue constants
export const ISSUE_STATUSES = ['backlog', 'todo', 'in-progress', 'in-review', 'done'] as const;
export const ISSUE_PRIORITIES = ['lowest', 'low', 'medium', 'high', 'highest'] as const;
export const ISSUE_TYPES = ['story', 'task', 'bug', 'subtask'] as const;

// Role constants
export const ROLES = ['admin', 'org-admin', 'project-lead', 'developer', 'viewer'] as const;
export const ORG_ROLES = ['owner', 'admin', 'member'] as const;
export const PROJECT_ROLES = ['admin', 'lead', 'developer', 'viewer'] as const;
export const ADMIN_ROLES = ['admin', 'org-admin'];
export const LEAD_ROLES = ['admin', 'org-admin', 'project-lead'];
export const DEVELOPER_ROLES = ['admin', 'org-admin', 'project-lead', 'developer'];

// Validation constraints
export const CONSTRAINTS = {
  projectName: {
    min: 1,
    max: 255,
  },
  projectKey: {
    min: 2,
    max: 10,
    pattern: /^[A-Z0-9]+$/,
  },
  issueTitle: {
    min: 1,
    max: 500,
  },
  issueDescription: {
    max: 10000,
  },
  commentContent: {
    min: 1,
    max: 5000,
  },
  userEmail: {
    max: 255,
  },
  userName: {
    min: 1,
    max: 255,
  },
  password: {
    min: 8,
    max: 128,
  },
};

// API status codes
export const API_STATUS_CODES = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
} as const;

// WebSocket event names
export const SOCKET_EVENTS = {
  // Connection
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  
  // Issue events
  ISSUE_CREATED: 'issue:created',
  ISSUE_UPDATED: 'issue:updated',
  TICKET_UPDATED: 'ticket:updated',
  ISSUE_STATUS_CHANGED: 'issue:status-changed',
  ISSUE_ASSIGNED: 'issue:assigned',
  ISSUE_DELETED: 'issue:deleted',
  
  // Comment events
  COMMENT_ADDED: 'comment:added',
  COMMENT_UPDATED: 'comment:updated',
  COMMENT_DELETED: 'comment:deleted',
  
  // Project events
  PROJECT_UPDATED: 'project:updated',
  PROJECT_MEMBERS_CHANGED: 'project:members-changed',
  
  // Activity events
  ACTIVITY_LOGGED: 'activity:logged',
  
  // User presence
  USER_ONLINE: 'user:online',
  USER_OFFLINE: 'user:offline',
  USER_TYPING: 'user:typing',
  
  // Subscription
  SUBSCRIBE_PROJECT: 'subscribe:project',
  UNSUBSCRIBE_PROJECT: 'unsubscribe:project',
} as const;

// Error messages
export const ERROR_MESSAGES = {
  UNAUTHORIZED: 'Unauthorized',
  FORBIDDEN: 'Access denied',
  NOT_FOUND: 'Resource not found',
  INVALID_INPUT: 'Invalid input',
  DUPLICATE_RESOURCE: 'Resource already exists',
  INTERNAL_ERROR: 'Internal server error',
  INVALID_TOKEN: 'Invalid or expired token',
  INVALID_CREDENTIALS: 'Invalid email or password',
  USER_NOT_FOUND: 'User not found',
  PROJECT_NOT_FOUND: 'Project not found',
  ISSUE_NOT_FOUND: 'Issue not found',
} as const;

// JWT configuration
export const JWT_CONFIG = {
  expiresIn: '24h',
  refreshTokenExpiresIn: '7d',
} as const;

// Pagination helpers
export const calculateSkip = (page: number, pageSize: number): number => {
  return (page - 1) * pageSize;
};

export const calculateTotalPages = (total: number, pageSize: number): number => {
  return Math.ceil(total / pageSize);
};

// Role-based access control types
export type RoleType = 'admin' | 'org-admin' | 'project-lead' | 'developer' | 'viewer';
export type ProjectMembershipRole = 'admin' | 'lead' | 'developer' | 'viewer';
export type OrgMembershipRole = 'owner' | 'admin' | 'member';

// User types
export interface IUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: RoleType;
  createdAt: Date;
  updatedAt: Date;
  lastLogin?: Date;
}

export interface IUserProfile extends Omit<IUser, 'role'> {
  roles: RoleType[];
}

// Organization types
export interface IOrgMembership {
  id: string;
  userId: string;
  organizationId: string;
  role: OrgMembershipRole;
  createdAt: Date;
}

export interface IOrganization {
  id: string;
  name: string;
  slug: string;
  description?: string;
  avatar?: string;
  members: IUser[];
  memberships: IOrgMembership[];
  createdBy: IUser;
  createdAt: Date;
  updatedAt: Date;
}

export interface IOrganizationCreateDto {
  name: string;
  description?: string;
}

// Project types
export interface IProjectMembership {
  id: string;
  userId: string;
  projectId: string;
  role: ProjectMembershipRole;
  createdAt: Date;
}

export interface IProject {
  id: string;
  name: string;
  key: string;
  key_prefix: string;
  description?: string;
  organizationId: string;
  lead: IUser;
  members: IUser[];
  memberships: IProjectMembership[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IProjectCreateDto {
  name: string;
  key: string;
  key_prefix?: string;
  description?: string;
  members?: string[];
}

export interface IProjectUpdateDto {
  name?: string;
  description?: string;
  members?: string[];
}

// Issue/Ticket types
export type IssueStatus = 'backlog' | 'todo' | 'in-progress' | 'in-review' | 'done';
export type IssuePriority = 'lowest' | 'low' | 'medium' | 'high' | 'highest';
export type IssueType = 'story' | 'task' | 'bug' | 'subtask';

export interface IComment {
  id: string;
  author: IUser;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAttachment {
  id: string;
  name: string;
  url: string;
  size: number;
  mimeType: string;
  uploadedBy: IUser;
  createdAt: Date;
}

export interface IIssue {
  id: string;
  key: string;
  title: string;
  description?: string;
  type: IssueType;
  status: IssueStatus;
  priority: IssuePriority;
  project: IProject;
  assignee?: IUser;
  reporter: IUser;
  comments: IComment[];
  attachments: IAttachment[];
  estimatedPoints?: number;
  dueDate?: Date;
  labels: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IIssueCreateDto {
  title: string;
  description?: string;
  type: IssueType;
  priority: IssuePriority;
  assignee?: string;
  estimatedPoints?: number;
  dueDate?: Date;
  labels?: string[];
}

export interface IIssueUpdateDto {
  title?: string;
  description?: string;
  type?: IssueType;
  status?: IssueStatus;
  priority?: IssuePriority;
  assignee?: string;
  estimatedPoints?: number;
  dueDate?: Date;
  labels?: string[];
}

// Activity Log types
export type ActivityType = 'created' | 'updated' | 'status-changed' | 'assigned' | 'commented' | 'deleted';

export interface IActivityLog {
  id: string;
  type: ActivityType;
  user: IUser;
  issue: IIssue;
  description: string;
  field_name?: string;
  old_value?: string;
  new_value?: string;
  createdAt: Date;
}

// Custom Field types
export type CustomFieldType = 'text' | 'number' | 'select' | 'multiselect' | 'date' | 'checkbox';

export interface ICustomFieldDefinition {
  id: string;
  name: string;
  type: CustomFieldType;
  projectId: string;
  isRequired: boolean;
  options?: string[]; // For select/multiselect types
  createdAt: Date;
  updatedAt: Date;
}

export interface ICustomFieldValue {
  id: string;
  issueId: string;
  fieldId: string;
  value: string | boolean | number | string[];
  createdAt: Date;
  updatedAt: Date;
}

// Auth types
export interface IAuthCredentials {
  email: string;
  password: string;
}

export interface IAuthToken {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
}

export interface IAuthResponse {
  user: IUser;
  token: IAuthToken;
}

export interface IJwtPayload {
  sub: string;
  email: string;
  role: RoleType;
  iat?: number;
  exp?: number;
}

// WebSocket event types
export interface ISocketMessage<T = any> {
  type: string;
  data: T;
  timestamp: Date;
}

export interface IIssueUpdate {
  issueId: string;
  field: keyof IIssue;
  oldValue: any;
  newValue: any;
}

export interface ICommentUpdate {
  issueId: string;
  comment: IComment;
}

// API Response types
export interface IApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface IPaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Query/Filter types
export interface IIssueFilter {
  status?: IssueStatus[];
  priority?: IssuePriority[];
  assignee?: string[];
  reporter?: string[];
  type?: IssueType[];
  labels?: string[];
  dueDate?: {
    from?: Date;
    to?: Date;
  };
}

export interface IPaginationParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

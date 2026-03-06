import { z } from 'zod';
import { CONSTRAINTS } from './constants';

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(CONSTRAINTS.password.min, `Password must be at least ${CONSTRAINTS.password.min} characters`),
});

export const registerSchema = loginSchema.extend({
  firstName: z.string().min(CONSTRAINTS.userName.min).max(CONSTRAINTS.userName.max),
  lastName: z.string().min(CONSTRAINTS.userName.min).max(CONSTRAINTS.userName.max),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;

// Project schemas
export const projectKeySchema = z
  .string()
  .min(CONSTRAINTS.projectKey.min)
  .max(CONSTRAINTS.projectKey.max)
  .regex(CONSTRAINTS.projectKey.pattern, 'Project key must be uppercase alphanumeric');

export const createProjectSchema = z.object({
  name: z.string().min(CONSTRAINTS.projectName.min).max(CONSTRAINTS.projectName.max),
  key: projectKeySchema,
  description: z.string().max(CONSTRAINTS.issueDescription.max).optional(),
  members: z.array(z.string().uuid()).min(1),
});

export const updateProjectSchema = createProjectSchema.partial();

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;

// Issue schemas
export const createIssueSchema = z.object({
  title: z.string().min(CONSTRAINTS.issueTitle.min).max(CONSTRAINTS.issueTitle.max),
  description: z.string().max(CONSTRAINTS.issueDescription.max).optional(),
  type: z.enum(['story', 'task', 'bug', 'subtask']),
  priority: z.enum(['lowest', 'low', 'medium', 'high', 'highest']),
  assignee: z.string().uuid().optional(),
  estimatedPoints: z.number().int().min(0).optional(),
  dueDate: z.coerce.date().optional(),
  labels: z.array(z.string()).optional(),
});

export const updateIssueSchema = createIssueSchema.partial().extend({
  status: z.enum(['backlog', 'todo', 'in-progress', 'in-review', 'done']).optional(),
});

export type CreateIssueInput = z.infer<typeof createIssueSchema>;
export type UpdateIssueInput = z.infer<typeof updateIssueSchema>;

// Comment schemas
export const createCommentSchema = z.object({
  content: z.string().min(CONSTRAINTS.commentContent.min).max(CONSTRAINTS.commentContent.max),
});

export const updateCommentSchema = createCommentSchema.partial();

export type CreateCommentInput = z.infer<typeof createCommentSchema>;
export type UpdateCommentInput = z.infer<typeof updateCommentSchema>;

// Pagination schemas
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export type PaginationInput = z.infer<typeof paginationSchema>;

// Filter schemas
export const issueFilterSchema = z.object({
  status: z.array(z.enum(['backlog', 'todo', 'in-progress', 'in-review', 'done'])).optional(),
  priority: z.array(z.enum(['lowest', 'low', 'medium', 'high', 'highest'])).optional(),
  assignee: z.array(z.string().uuid()).optional(),
  reporter: z.array(z.string().uuid()).optional(),
  type: z.array(z.enum(['story', 'task', 'bug', 'subtask'])).optional(),
  labels: z.array(z.string()).optional(),
  dueDate: z
    .object({
      from: z.coerce.date().optional(),
      to: z.coerce.date().optional(),
    })
    .optional(),
});

export type IssueFilterInput = z.infer<typeof issueFilterSchema>;

// Utility function for validation
export const validateInput = <T>(schema: z.ZodSchema<T>, data: unknown): T => {
  return schema.parse(data);
};

// User entity placeholder
export interface User {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}

// Project entity placeholder
export interface Project {
  id: string;
  name: string;
  key: string;
  description?: string;
  leadId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Issue entity placeholder
export interface Issue {
  id: string;
  key: string;
  title: string;
  description?: string;
  type: string;
  status: string;
  priority: string;
  projectId: string;
  assigneeId?: string;
  reporterId: string;
  estimatedPoints?: number;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Comment entity placeholder
export interface Comment {
  id: string;
  content: string;
  issueId: string;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
}

// ActivityLog entity placeholder
export interface ActivityLog {
  id: string;
  type: string;
  userId: string;
  issueId?: string;
  description: string;
  oldValue?: string;
  newValue?: string;
  createdAt: Date;
}

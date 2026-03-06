import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { IIssue, IIssueCreateDto, IIssueUpdateDto, IIssueFilter, IPaginationParams } from '@pro-platform/common';
import { generateIssueKey } from '../utils/slugify';

@Injectable()
export class IssueService {
  constructor(private prisma: PrismaService) {}

  async createIssue(projectId: string, data: IIssueCreateDto, userId: string): Promise<IIssue> {
    // Verify user has access to project
    const membership = await this.prisma.projectMembership.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId,
        },
      },
    });

    if (!membership) {
      throw new ForbiddenException('You do not have access to this project');
    }

    // Get project to get key prefix and next issue number
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    // Get the next issue number
    const lastIssue = await this.prisma.issue.findFirst({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
    });

    const nextNumber = lastIssue ? parseInt(lastIssue.key.split('-')[1]) + 1 : 1;
    const issueKey = generateIssueKey(project.key_prefix, nextNumber);

    // Create the issue and log activity atomically
    const issue = await this.prisma.issue.create({
      data: {
        key: issueKey,
        title: data.title,
        description: data.description,
        type: data.type,
        status: 'todo', // Default to todo so it appears on the board
        priority: data.priority || 'medium',
        projectId,
        reporterId: userId,
        assigneeId: data.assignee,
        estimatedPoints: data.estimatedPoints,
        dueDate: data.dueDate,
        labels: data.labels || [],
      },
      include: {
        project: true,
        assignee: true,
        reporter: true,
        comments: true,
      },
    });

    // Log activity
    await this.prisma.activityLog.create({
      data: {
        type: 'created',
        description: `Created issue ${issueKey}`,
        userId,
        issueId: issue.id,
        projectId,
      },
    });

    return this.formatIssue(issue);
  }

  async getIssues(projectId: string, userId: string, _filter?: IIssueFilter, _pagination?: IPaginationParams): Promise<IIssue[]> {
    // Verify user has access
    const membership = await this.prisma.projectMembership.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId,
        },
      },
    });

    if (!membership) {
      throw new ForbiddenException('You do not have access to this project');
    }

    const issues = await this.prisma.issue.findMany({
      where: { projectId },
      include: {
        project: true,
        assignee: true,
        reporter: true,
        comments: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return issues.map((issue) => this.formatIssue(issue));
  }

  async getIssueById(id: string, userId: string): Promise<IIssue> {
    const issue = await this.prisma.issue.findUnique({
      where: { id },
      include: {
        project: true,
        assignee: true,
        reporter: true,
        comments: {
          include: {
            author: true,
          },
        },
      },
    });

    if (!issue) {
      throw new NotFoundException('Issue not found');
    }

    // Verify user has access to project
    const membership = await this.prisma.projectMembership.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId: issue.projectId,
        },
      },
    });

    if (!membership) {
      throw new ForbiddenException('You do not have access to this issue');
    }

    return this.formatIssue(issue);
  }

  async updateIssue(id: string, data: IIssueUpdateDto, userId: string): Promise<IIssue> {
    const issue = await this.prisma.issue.findUnique({
      where: { id },
    });

    if (!issue) {
      throw new NotFoundException('Issue not found');
    }

    // Verify user has access
    const membership = await this.prisma.projectMembership.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId: issue.projectId,
        },
      },
    });

    if (!membership) {
      throw new ForbiddenException('You do not have access to this issue');
    }

    // Update and log each field change
    const updateData: any = {};
    const changes: Array<{ field: string; oldValue: string; newValue: string }> = [];

    if (data.title && data.title !== issue.title) {
      updateData.title = data.title;
      changes.push({ field: 'title', oldValue: issue.title, newValue: data.title });
    }

    if (data.description && data.description !== issue.description) {
      updateData.description = data.description;
      changes.push({ field: 'description', oldValue: issue.description || '', newValue: data.description });
    }

    if (data.status && data.status !== issue.status) {
      updateData.status = data.status;
      changes.push({ field: 'status', oldValue: issue.status, newValue: data.status });
    }

    if (data.priority && data.priority !== issue.priority) {
      updateData.priority = data.priority;
      changes.push({ field: 'priority', oldValue: issue.priority, newValue: data.priority });
    }

    if (data.assignee !== undefined && data.assignee !== issue.assigneeId) {
      updateData.assigneeId = data.assignee;
      changes.push({ field: 'assignee', oldValue: issue.assigneeId || '', newValue: data.assignee || '' });
    }

    if (data.estimatedPoints !== undefined && data.estimatedPoints !== issue.estimatedPoints) {
      updateData.estimatedPoints = data.estimatedPoints;
      changes.push({ field: 'estimatedPoints', oldValue: String(issue.estimatedPoints || ''), newValue: String(data.estimatedPoints || '') });
    }

    if (data.dueDate && data.dueDate !== issue.dueDate) {
      updateData.dueDate = data.dueDate;
      changes.push({ field: 'dueDate', oldValue: issue.dueDate?.toString() || '', newValue: data.dueDate.toString() });
    }

    if (data.labels && JSON.stringify(data.labels) !== JSON.stringify(issue.labels)) {
      updateData.labels = data.labels;
      changes.push({ field: 'labels', oldValue: JSON.stringify(issue.labels), newValue: JSON.stringify(data.labels) });
    }

    // Update issue
    const updatedIssue = await this.prisma.issue.update({
      where: { id },
      data: updateData,
      include: {
        project: true,
        assignee: true,
        reporter: true,
        comments: true,
      },
    });

    // Log all changes
    for (const change of changes) {
      await this.prisma.activityLog.create({
        data: {
          type: change.field === 'status' ? 'status-changed' : 'updated',
          description: `Updated ${change.field} from "${change.oldValue}" to "${change.newValue}"`,
          field_name: change.field,
          old_value: change.oldValue,
          new_value: change.newValue,
          userId,
          issueId: id,
          projectId: issue.projectId,
        },
      });
    }

    return this.formatIssue(updatedIssue);
  }

  async deleteIssue(id: string, userId: string): Promise<void> {
    const issue = await this.prisma.issue.findUnique({
      where: { id },
    });

    if (!issue) {
      throw new NotFoundException('Issue not found');
    }

    // Verify user has access
    const membership = await this.prisma.projectMembership.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId: issue.projectId,
        },
      },
    });

    if (!membership) {
      throw new ForbiddenException('You do not have access to this issue');
    }

    await this.prisma.issue.delete({
      where: { id },
    });

    // Log deletion
    await this.prisma.activityLog.create({
      data: {
        type: 'deleted',
        description: `Deleted issue ${issue.key}`,
        userId,
        projectId: issue.projectId,
      },
    });
  }

  async addComment(issueId: string, userId: string, content: string): Promise<void> {
    const issue = await this.prisma.issue.findUnique({
      where: { id: issueId },
    });

    if (!issue) {
      throw new NotFoundException('Issue not found');
    }

    // Verify user has access
    const membership = await this.prisma.projectMembership.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId: issue.projectId,
        },
      },
    });

    if (!membership) {
      throw new ForbiddenException('You do not have access to this issue');
    }

    await this.prisma.comment.create({
      data: {
        content,
        issueId,
        authorId: userId,
      },
    });

    // Log activity
    await this.prisma.activityLog.create({
      data: {
        type: 'commented',
        description: 'Added a comment',
        userId,
        issueId,
        projectId: issue.projectId,
      },
    });
  }

  async updateComment(commentId: string, content: string): Promise<void> {
    await this.prisma.comment.update({
      where: { id: commentId },
      data: { content },
    });
  }

  async deleteComment(commentId: string): Promise<void> {
    await this.prisma.comment.delete({
      where: { id: commentId },
    });
  }

  async changeIssueStatus(id: string, status: string, userId: string): Promise<IIssue> {
    return this.updateIssue(id, { status: status as any }, userId);
  }

  async assignIssue(id: string, assigneeId: string | null, userId: string): Promise<IIssue> {
    return this.updateIssue(id, { assignee: assigneeId as any }, userId);
  }

  async searchIssues(projectId: string, query: string, userId: string): Promise<IIssue[]> {
    // Verify user has access
    const membership = await this.prisma.projectMembership.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId,
        },
      },
    });

    if (!membership) {
      throw new ForbiddenException('You do not have access to this project');
    }

    const issues = await this.prisma.issue.findMany({
      where: {
        projectId,
        OR: [
          { key: { contains: query, mode: 'insensitive' } },
          { title: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
        ],
      },
      include: {
        project: true,
        assignee: true,
        reporter: true,
        comments: true,
      },
    });

    return issues.map((issue) => this.formatIssue(issue));
  }

  private formatIssue(issue: any): IIssue {
    return {
      id: issue.id,
      key: issue.key,
      title: issue.title,
      description: issue.description,
      type: issue.type,
      status: issue.status,
      priority: issue.priority,
      project: issue.project,
      assignee: issue.assignee,
      reporter: issue.reporter,
      comments: issue.comments?.map((c: any) => ({
        id: c.id,
        author: c.author,
        content: c.content,
        createdAt: c.createdAt,
        updatedAt: c.updatedAt,
      })) || [],
      attachments: [],
      estimatedPoints: issue.estimatedPoints,
      dueDate: issue.dueDate,
      labels: issue.labels || [],
      createdAt: issue.createdAt,
      updatedAt: issue.updatedAt,
    };
  }
}

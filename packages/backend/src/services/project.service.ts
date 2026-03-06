import { Injectable, BadRequestException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { IProject, IProjectCreateDto, IProjectUpdateDto } from '@pro-platform/common';

@Injectable()
export class ProjectService {
  constructor(private prisma: PrismaService) {}

  async createProject(data: IProjectCreateDto, userId: string, organizationId?: string): Promise<IProject> {
    // Check if key already exists
    const existingProject = await this.prisma.project.findUnique({
      where: { key: data.key },
    });

    if (existingProject) {
      throw new BadRequestException('Project with this key already exists');
    }

    // Create or get default organization if not provided
    let finalOrgId = organizationId;
    if (!finalOrgId) {
      const user = await this.prisma.user.findUnique({ where: { id: userId } });
      if (!user) {
        throw new NotFoundException('User not found');
      }

      const defaultOrg = await this.prisma.organization.findFirst({
        where: {
          members: {
            some: { userId }
          }
        }
      });

      if (!defaultOrg) {
        // Create a default organization for the user
        const newOrg = await this.prisma.organization.create({
          data: {
            name: `${user.firstName}'s Organization`,
            slug: `${user.firstName.toLowerCase()}-${Date.now()}`,
            createdById: userId,
            members: {
              create: {
                userId,
                role: 'owner',
              },
            },
          },
        });
        finalOrgId = newOrg.id;
      } else {
        finalOrgId = defaultOrg.id;
      }
    }

    const project = await this.prisma.project.create({
      data: {
        name: data.name,
        key: data.key,
        key_prefix: data.key,
        description: data.description,
        organizationId: finalOrgId,
        createdById: userId,
        members: {
          create: {
            userId,
            role: 'admin',
          },
        },
      },
      include: {
        members: {
          include: {
            user: true,
          },
        },
        createdBy: true,
      },
    });

    return this.formatProject(project);
  }

  async getProjectsByUser(userId: string): Promise<IProject[]> {
    const memberships = await this.prisma.projectMembership.findMany({
      where: { userId },
      include: {
        project: {
          include: {
            members: {
              include: {
                user: true,
              },
            },
            createdBy: true,
          },
        },
      },
    });

    return memberships.map((m) => this.formatProject(m.project));
  }

  async getProjectByKey(key: string, userId: string): Promise<IProject> {
    const project = await this.prisma.project.findUnique({
      where: { key },
      include: {
        members: {
          include: {
            user: true,
          },
        },
        createdBy: true,
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    // Check if user has access
    const membership = await this.prisma.projectMembership.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId: project.id,
        },
      },
    });

    if (!membership) {
      throw new ForbiddenException('You do not have access to this project');
    }

    return this.formatProject(project);
  }

  async getProjectById(id: string): Promise<IProject | null> {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        members: {
          include: {
            user: true,
          },
        },
        createdBy: true,
      },
    });

    if (!project) {
      return null;
    }

    return this.formatProject(project);
  }

  async updateProject(id: string, data: IProjectUpdateDto, userId: string): Promise<IProject> {
    // Check permissions
    const membership = await this.prisma.projectMembership.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId: id,
        },
      },
    });

    if (!membership || membership.role !== 'admin') {
      throw new ForbiddenException('Only project admins can update projects');
    }

    const project = await this.prisma.project.update({
      where: { id },
      data: {
        name: data.name,
        description: data.description,
      },
      include: {
        members: {
          include: {
            user: true,
          },
        },
        createdBy: true,
      },
    });

    return this.formatProject(project);
  }

  async deleteProject(id: string, userId: string): Promise<void> {
    // Check permissions
    const membership = await this.prisma.projectMembership.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId: id,
        },
      },
    });

    if (!membership || membership.role !== 'admin') {
      throw new ForbiddenException('Only project admins can delete projects');
    }

    await this.prisma.project.delete({
      where: { id },
    });
  }

  async addMemberToProject(projectId: string, userId: string, role: string, requestingUserId: string): Promise<void> {
    // Check if requesting user is project admin
    const membership = await this.prisma.projectMembership.findUnique({
      where: {
        userId_projectId: {
          userId: requestingUserId,
          projectId,
        },
      },
    });

    if (!membership || membership.role !== 'admin') {
      throw new ForbiddenException('Insufficient permissions');
    }

    // Check if user is already a member
    const existingMember = await this.prisma.projectMembership.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId,
        },
      },
    });

    if (existingMember) {
      // Update role if already exists
      await this.prisma.projectMembership.update({
        where: {
          userId_projectId: {
            userId,
            projectId,
          },
        },
        data: { role },
      });
    } else {
      await this.prisma.projectMembership.create({
        data: {
          userId,
          projectId,
          role,
        },
      });
    }
  }

  async updateMemberRole(projectId: string, userId: string, role: string, requestingUserId: string): Promise<void> {
    return this.addMemberToProject(projectId, userId, role, requestingUserId);
  }

  async addMemberByEmail(projectId: string, email: string, role: string, requestingUserId: string): Promise<void> {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.addMemberToProject(projectId, user.id, role, requestingUserId);
  }

  async removeMemberFromProject(projectId: string, userId: string, requestingUserId: string): Promise<void> {
    // Check if requesting user is project admin
    const membership = await this.prisma.projectMembership.findUnique({
      where: {
        userId_projectId: {
          userId: requestingUserId,
          projectId,
        },
      },
    });

    if (!membership || membership.role !== 'admin') {
      throw new ForbiddenException('Insufficient permissions');
    }

    await this.prisma.projectMembership.delete({
      where: {
        userId_projectId: {
          userId,
          projectId,
        },
      },
    });
  }

  private formatProject(project: any): IProject {
    return {
      id: project.id,
      name: project.name,
      key: project.key,
      key_prefix: project.key_prefix,
      description: project.description,
      organizationId: project.organizationId,
      lead: project.createdBy,
      members: project.members.map((m: any) => m.user),
      memberships: project.members.map((m: any) => ({
        id: m.id,
        userId: m.userId,
        projectId: m.projectId,
        role: m.role,
        createdAt: m.createdAt,
      })),
      createdAt: project.createdAt,
      updatedAt: project.updatedAt,
    };
  }
}


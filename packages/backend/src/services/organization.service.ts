import { Injectable, BadRequestException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { IOrganization, IOrganizationCreateDto } from '@pro-platform/common';
import { slugify } from '../utils/slugify';

@Injectable()
export class OrganizationService {
  constructor(private prisma: PrismaService) {}

  async createOrganization(data: IOrganizationCreateDto, userId: string): Promise<IOrganization> {
    const slug = slugify(data.name);

    // Check if slug already exists
    const existingOrg = await this.prisma.organization.findUnique({
      where: { slug },
    });

    if (existingOrg) {
      throw new BadRequestException('Organization with this name already exists');
    }

    const organization = await this.prisma.organization.create({
      data: {
        name: data.name,
        slug,
        description: data.description,
        createdById: userId,
        members: {
          create: {
            userId,
            role: 'owner',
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

    return this.formatOrganization(organization);
  }

  async getOrganizationsByUser(userId: string): Promise<IOrganization[]> {
    const memberships = await this.prisma.orgMembership.findMany({
      where: { userId },
      include: {
        organization: {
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

    return memberships.map((m) => this.formatOrganization(m.organization));
  }

  async getOrganizationById(id: string): Promise<IOrganization> {
    const organization = await this.prisma.organization.findUnique({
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

    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    return this.formatOrganization(organization);
  }

  async addMember(organizationId: string, userId: string, role: string, requestingUserId: string): Promise<void> {
    // Check if requesting user is owner/admin
    const membership = await this.prisma.orgMembership.findUnique({
      where: {
        userId_organizationId: {
          userId: requestingUserId,
          organizationId,
        },
      },
    });

    if (!membership || !['owner', 'admin'].includes(membership.role)) {
      throw new ForbiddenException('Insufficient permissions');
    }

    await this.prisma.orgMembership.create({
      data: {
        userId,
        organizationId,
        role,
      },
    });
  }

  async removeMember(organizationId: string, userId: string, requestingUserId: string): Promise<void> {
    // Check if requesting user is owner/admin
    const membership = await this.prisma.orgMembership.findUnique({
      where: {
        userId_organizationId: {
          userId: requestingUserId,
          organizationId,
        },
      },
    });

    if (!membership || !['owner', 'admin'].includes(membership.role)) {
      throw new ForbiddenException('Insufficient permissions');
    }

    await this.prisma.orgMembership.delete({
      where: {
        userId_organizationId: {
          userId,
          organizationId,
        },
      },
    });
  }

  private formatOrganization(org: any): IOrganization {
    return {
      id: org.id,
      name: org.name,
      slug: org.slug,
      description: org.description,
      avatar: org.avatar,
      members: org.members.map((m: any) => m.user),
      memberships: org.members.map((m: any) => ({
        id: m.id,
        userId: m.userId,
        organizationId: m.organizationId,
        role: m.role,
        createdAt: m.createdAt,
      })),
      createdBy: org.createdBy,
      createdAt: org.createdAt,
      updatedAt: org.updatedAt,
    };
  }
}

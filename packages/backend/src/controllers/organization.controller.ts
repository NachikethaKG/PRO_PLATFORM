import { Controller, Get, Post, Body, Param, UseGuards, Request, Delete } from '@nestjs/common';
import { OrganizationService } from '../services/organization.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { IOrganizationCreateDto } from '@pro-platform/common';

@Controller('organizations')
@UseGuards(JwtAuthGuard)
export class OrganizationController {
  constructor(private organizationService: OrganizationService) {}

  @Get()
  async getMyOrganizations(@Request() req: any) {
    return this.organizationService.getOrganizationsByUser(req.user.sub);
  }

  @Get(':id')
  async getOrganization(@Param('id') id: string) {
    return this.organizationService.getOrganizationById(id);
  }

  @Post()
  async createOrganization(@Body() input: IOrganizationCreateDto, @Request() req: any) {
    return this.organizationService.createOrganization(input, req.user.sub);
  }

  @Post(':id/members/:userId')
  async addMember(@Param('id') orgId: string, @Param('userId') userId: string, @Body() body: any, @Request() req: any) {
    await this.organizationService.addMember(orgId, userId, body.role || 'member', req.user.sub);
    return { success: true };
  }

  @Delete(':id/members/:userId')
  async removeMember(@Param('id') orgId: string, @Param('userId') userId: string, @Request() req: any) {
    await this.organizationService.removeMember(orgId, userId, req.user.sub);
    return { success: true };
  }
}

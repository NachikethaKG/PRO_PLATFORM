import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { ProjectService } from '../services/project.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { IProjectCreateDto, IProjectUpdateDto } from '@pro-platform/common';

@Controller('projects')
@UseGuards(JwtAuthGuard)
export class ProjectController {
  constructor(private projectService: ProjectService) {}

  @Get()
  async getMyProjects(@Request() req: any) {
    return this.projectService.getProjectsByUser(req.user.sub);
  }

  @Get('key/:key')
  async getProjectByKey(@Param('key') key: string, @Request() req: any) {
    return this.projectService.getProjectByKey(key, req.user.sub);
  }

  @Get(':id')
  async getProject(@Param('id') id: string) {
    return this.projectService.getProjectById(id);
  }

  @Post()
  async createProject(@Body() input: IProjectCreateDto, @Request() req: any) {
    // Extract organizationId from body or use default
    const orgId = (input as any).organizationId;
    return this.projectService.createProject(input, req.user.sub, orgId);
  }

  @Put(':id')
  async updateProject(@Param('id') id: string, @Body() input: IProjectUpdateDto, @Request() req: any) {
    return this.projectService.updateProject(id, input, req.user.sub);
  }

  @Delete(':id')
  async deleteProject(@Param('id') id: string, @Request() req: any) {
    await this.projectService.deleteProject(id, req.user.sub);
    return { success: true };
  }

  @Post(':id/members/:userId')
  async addMember(@Param('id') projectId: string, @Param('userId') userId: string, @Body() body: any, @Request() req: any) {
    await this.projectService.addMemberToProject(projectId, userId, body.role || 'developer', req.user.sub);
    return { success: true };
  }

  @Post(':id/members')
  async addMemberByEmail(@Param('id') projectId: string, @Body() body: { email: string; role?: string }, @Request() req: any) {
    await this.projectService.addMemberByEmail(projectId, body.email, body.role || 'developer', req.user.sub);
    return { success: true };
  }

  @Put(':id/members/:userId')
  async updateMemberRole(@Param('id') projectId: string, @Param('userId') userId: string, @Body() body: { role: string }, @Request() req: any) {
    await this.projectService.updateMemberRole(projectId, userId, body.role, req.user.sub);
    return { success: true };
  }

  @Delete(':id/members/:userId')
  async removeMember(@Param('id') projectId: string, @Param('userId') userId: string, @Request() req: any) {
    await this.projectService.removeMemberFromProject(projectId, userId, req.user.sub);
    return { success: true };
  }
}

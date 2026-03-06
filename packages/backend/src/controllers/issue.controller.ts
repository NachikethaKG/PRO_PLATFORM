import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, Request, Query } from '@nestjs/common';
import { IssueService } from '../services/issue.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { IIssueCreateDto, IIssueUpdateDto } from '@pro-platform/common';

@Controller('issues')
@UseGuards(JwtAuthGuard)
export class IssueController {
  constructor(private issueService: IssueService) {}

  @Post('project/:projectId')
  async createIssue(@Param('projectId') projectId: string, @Body() input: IIssueCreateDto, @Request() req: any) {
    return this.issueService.createIssue(projectId, input, req.user.sub);
  }

  @Get('project/:projectId')
  async getProjectIssues(@Param('projectId') projectId: string, @Request() req: any) {
    return this.issueService.getIssues(projectId, req.user.sub);
  }

  @Get('search')
  async searchIssues(@Query('q') query: string, @Query('projectId') projectId: string, @Request() req: any) {
    return this.issueService.searchIssues(query, projectId, req.user.sub);
  }

  @Get(':id')
  async getIssue(@Param('id') id: string, @Request() req: any) {
    return this.issueService.getIssueById(id, req.user.sub);
  }

  @Put(':id')
  async updateIssue(@Param('id') id: string, @Body() input: IIssueUpdateDto, @Request() req: any) {
    return this.issueService.updateIssue(id, input, req.user.sub);
  }

  @Delete(':id')
  async deleteIssue(@Param('id') id: string, @Request() req: any) {
    await this.issueService.deleteIssue(id, req.user.sub);
    return { success: true };
  }

  @Post(':id/status')
  async changeStatus(@Param('id') issueId: string, @Body() body: { status: string }, @Request() req: any) {
    return this.issueService.changeIssueStatus(issueId, body.status, req.user.sub);
  }

  @Post(':id/assign')
  async assignIssue(@Param('id') issueId: string, @Body() body: { assigneeId: string | null }, @Request() req: any) {
    return this.issueService.assignIssue(issueId, body.assigneeId, req.user.sub);
  }

  @Post(':id/comments')
  async addComment(@Param('id') issueId: string, @Body() body: { content: string }, @Request() req: any) {
    return this.issueService.addComment(issueId, body.content, req.user.sub);
  }

  @Get(':id/comments')
  async getComments(@Param('id') issueId: string, @Request() req: any) {
    const issue = await this.issueService.getIssueById(issueId, req.user.sub);
    return issue.comments || [];
  }

  @Put('comments/:commentId')
  async updateComment(@Param('commentId') commentId: string, @Body() body: { content: string }) {
    return this.issueService.updateComment(commentId, body.content);
  }

  @Delete('comments/:commentId')
  async deleteComment(@Param('commentId') commentId: string) {
    await this.issueService.deleteComment(commentId);
    return { success: true };
  }
}

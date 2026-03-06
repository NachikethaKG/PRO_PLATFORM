import { Module } from '@nestjs/common';
import { IssueService } from './issue.service';
import { IssueController } from '../controllers/issue.controller';
// import { IssueGateway } from '../sockets/issue.gateway';
import { PrismaService } from '../database/prisma.service';

@Module({
  controllers: [IssueController],
  providers: [IssueService, PrismaService],
  exports: [IssueService],
})
export class IssueModule {}

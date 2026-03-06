import { Module } from '@nestjs/common';
import { ProjectService } from './project.service';
import { ProjectController } from '../controllers/project.controller';
import { PrismaService } from '../database/prisma.service';

@Module({
  controllers: [ProjectController],
  providers: [ProjectService, PrismaService],
  exports: [ProjectService],
})
export class ProjectModule {}

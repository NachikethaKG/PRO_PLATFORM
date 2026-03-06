import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { ProjectModule } from './services/project.module';
import { IssueModule } from './services/issue.module';
import { RoleGuard } from './common/guards/role.guard';

@Module({
  imports: [AuthModule, ProjectModule, IssueModule],
  providers: [RoleGuard],
})
export class AppModule {}

import { SetMetadata } from '@nestjs/common';
import { RoleType } from '@pro-platform/common';

export const Roles = (...roles: RoleType[]) => SetMetadata('roles', roles);

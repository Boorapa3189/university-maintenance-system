import { SetMetadata } from '@nestjs/common';

// ใช้ @Roles('admin')
export const Roles = (...roles: string[]) =>
    SetMetadata('roles', roles);

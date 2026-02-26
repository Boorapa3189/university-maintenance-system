import { IsOptional, IsIn, IsString } from 'class-validator';

export class UpdateUserDto {
    @IsOptional()
    @IsString()
    name?: string;

    @IsOptional()
    @IsIn(['user', 'technician', 'admin', 'USER', 'TECHNICIAN', 'ADMIN'], {
        message: 'สิทธิ์การใช้งานต้องเป็น user, technician หรือ admin เท่านั้น'
    })
    role?: string;
}
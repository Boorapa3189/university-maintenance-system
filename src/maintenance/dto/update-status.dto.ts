import { IsNotEmpty, IsIn } from 'class-validator';
import { IsOptional, IsString, IsNumber } from 'class-validator';

export class UpdateStatusDto {

    @IsNotEmpty()
    @IsIn(['pending', 'in-progress', 'done'], {
        message: 'สถานะต้องเป็น pending | in-progress | done',
    })
    status: string;
    
    @IsOptional()
    @IsNumber()
    cost?: number;
}
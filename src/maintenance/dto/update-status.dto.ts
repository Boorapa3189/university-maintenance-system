import { IsNotEmpty, IsIn, IsOptional, IsNumber } from 'class-validator';

export class UpdateStatusDto {

    @IsNotEmpty()
    @IsIn(['pending', 'in-progress', 'done'], {
        message: 'สถานะต้องเป็น pending | in-progress | done',
    })
    status: string;

    @IsOptional()
    @IsNumber({}, { message: 'งบประมาณต้องเป็นตัวเลขเท่านั้น' })
    cost?: number;
}
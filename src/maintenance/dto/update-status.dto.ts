import { IsNotEmpty, IsIn } from 'class-validator';

export class UpdateStatusDto {

    @IsNotEmpty()
    @IsIn(['pending', 'in-progress', 'done'], {
        message: 'สถานะต้องเป็น pending | in-progress | done',
    })
    status: string;
}
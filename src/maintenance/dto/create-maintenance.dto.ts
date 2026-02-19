import { IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateMaintenanceDto {

    @IsNotEmpty()
    @IsString()
    building: string;

    @IsNotEmpty()
    @IsString()
    room: string;

    @IsNotEmpty()
    @Length(5, 100)
    title: string;

    @IsNotEmpty()
    @Length(10, 500)
    description: string;

    @IsString()
    imageUrl?: string;
}

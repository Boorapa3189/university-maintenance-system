import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class CreateMaintenanceDto {

    @IsNotEmpty({ message: 'กรุณาใส่หัวข้อ' })
    @IsString()
    title: string;

    @IsNotEmpty({ message: 'กรุณาใส่รายละเอียด' })
    @IsString()
    description: string;

    @IsNotEmpty({ message: 'กรุณาใส่สถานที่' })
    @IsString()
    location: string;

    // รูป optional
    @IsOptional()
    @IsString()
    imageUrl?: string;
}
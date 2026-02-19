import { IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';

export class CreateMaintenanceDto {
    @IsString()
    @IsNotEmpty({ message: 'กรุณาระบุหัวข้อการแจ้งซ่อม' })
    @MinLength(5, { message: 'หัวข้อต้องมีความยาวอย่างน้อย 5 ตัวอักษร' })
    title: string;

    @IsString()
    @IsNotEmpty({ message: 'กรุณาระบุรายละเอียดอาการเสีย' })
    description: string;

    @IsString()
    @IsNotEmpty({ message: 'กรุณาระบุสถานที่/ห้อง' })
    location: string;
}
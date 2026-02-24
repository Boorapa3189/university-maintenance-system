import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
    @IsNotEmpty({ message: 'กรุณากรอกชื่อจริง' })
    @IsString()
    firstName: string;

    @IsNotEmpty({ message: 'กรุณากรอกนามสกุล' })
    @IsString()
    lastName: string;

    @IsNotEmpty({ message: 'กรุณากรอกรหัสนักศึกษา/บุคลากร' })
    @IsString()
    studentId: string; // หรือใช้ชื่อ userId ตามที่คุณสะดวก

    @IsEmail({}, { message: 'รูปแบบอีเมลไม่ถูกต้อง' })
    email: string;

    @IsNotEmpty({ message: 'กรุณากำหนดรหัสผ่าน' })
    @MinLength(6, { message: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร' })
    password: string;
}
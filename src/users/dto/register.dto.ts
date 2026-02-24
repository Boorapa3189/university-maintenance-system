import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
    @IsEmail({}, { message: 'รูปแบบอีเมลไม่ถูกต้อง' })
    email: string;

    @IsString()
    @MinLength(6, { message: 'รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร' })
    password: string;

    @IsString()
    @IsNotEmpty({ message: 'กรุณากรอกชื่อจริง' })
    firstName: string;

    @IsString()
    @IsNotEmpty({ message: 'กรุณากรอกนามสกุล' })
    lastName: string;

    @IsString()
    @IsNotEmpty({ message: 'กรุณากรอกรหัสนักศึกษา/บุคลากร' })
    studentId: string;
}
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class User {

    @Prop({ unique: true })
    email: string;   // อีเมลนักศึกษา / admin

    @Prop()
    password: string;  // รหัสผ่าน (เข้ารหัส)

    @Prop({ default: 'student' })
    role: string;   // student / admin

    @Prop()
    name: string;
}

export const UserSchema =
    SchemaFactory.createForClass(User);

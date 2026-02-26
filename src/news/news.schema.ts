import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type NewsDocument = News & Document;

@Schema({ timestamps: true }) // ให้ MongoDB สร้าง createdAt, updatedAt อัตโนมัติ
export class News {
    @Prop({ required: true })
    title: string;

    @Prop({ required: true })
    content: string;

    @Prop({ default: 'ทั่วไป' })
    type: string; // เช่น 'ประกาศ', 'แจ้งเตือน', 'อัปเดตระบบ'

    @Prop()
    author: string;

    @Prop({ default: true })
    isActive: boolean; // เอาไว้เปิด-ปิดการแสดงผล
}

export const NewsSchema = SchemaFactory.createForClass(News);
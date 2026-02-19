import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Maintenance extends Document {
    @Prop({ required: true })
    title: string;

    @Prop({ required: true })
    description: string;

    // เชื่อมไปที่ Collection 'users'
    @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    reportedBy: Types.ObjectId;

    // ข้อมูลตึกและห้อง (สามารถทำเป็นอีก Collection หรือเป็น String ก่อนก็ได้)
    @Prop({ required: true })
    location: string; // เช่น "ตึก IT ชั้น 4 ห้อง 402"

    @Prop({
        default: 'pending',
        enum: ['pending', 'in-progress', 'fixed', 'cancelled']
    })
    status: string;

    @Prop()
    adminNote: string; // สำหรับช่าง/แอดมินเขียนโน้ตตอนซ่อมเสร็จ

    @Prop() // เก็บเป็น String (Path ของไฟล์) เช่น 'uploads/xxx-xxx.jpg' 
    imageUrl: string;
}

export const MaintenanceSchema = SchemaFactory.createForClass(Maintenance);

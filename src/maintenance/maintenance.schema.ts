// ข้อมูลแจ้งซ่อมมหาลัย

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Maintenance {

    @Prop() building: string; // ตึก
    @Prop() room: string; // ห้อง
    @Prop() title: string; // สิ่งที่เสีย
    @Prop() description: string;

    @Prop() imageUrl: string;

    @Prop() reporterName: string;
    @Prop() reporterStudentId: string;

    @Prop({ default: 'pending' })
    status: string; // pending / in_progress / done

    @Prop({ default: 0 })
    cost: number;

    @Prop({ required: true })
    location: string;
}

export const MaintenanceSchema =
    SchemaFactory.createForClass(Maintenance);

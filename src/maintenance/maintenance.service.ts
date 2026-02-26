import { Injectable, NotFoundException } from '@nestjs/common'; // 🌟 1. เพิ่ม NotFoundException
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Maintenance } from './maintenance.schema';

@Injectable()
export class MaintenanceService {

    constructor(
        @InjectModel(Maintenance.name)
        private model: Model<Maintenance>,
    ) { }

    async create(data) {
        return this.model.create(data);
    }

    async findAll(status?: string) {
        const filter: any = {};
        if (status) {
            filter.status = status;
        }
        return this.model.find(filter).sort({ createdAt: -1 });
    }

    async updateStatus(id: string, dto: any) {
        const updatedMaintenance = await this.model.findByIdAndUpdate(
            id,
            { ...dto },
            { new: true },
        );

        // 🌟 2. ดักจับ Error: ถ้าหา ID ไม่เจอ ให้โยน Error 404 กลับไป
        if (!updatedMaintenance) {
            throw new NotFoundException(`อัปเดตไม่สำเร็จ: ไม่พบรายการซ่อมบำรุงรหัส ${id}`);
        }

        return updatedMaintenance;
    }

    async getStats() {
        const total = await this.model.countDocuments();
        const pending = await this.model.countDocuments({ status: "pending" });
        const inProgress = await this.model.countDocuments({ status: "in-progress" });
        const done = await this.model.countDocuments({ status: "done" });

        return {
            total,
            pending,
            inProgress,
            done,
        };
    }

    async remove(id: string) {
        const deletedMaintenance = await this.model.findByIdAndDelete(id);

        // 🌟 3. ดักจับ Error: ถ้าลบไม่สำเร็จ (ไม่มี ID นี้) ให้โยน Error 404
        if (!deletedMaintenance) {
            throw new NotFoundException(`ลบข้อมูลไม่สำเร็จ: ไม่พบรายการซ่อมบำรุงรหัส ${id}`);
        }

        // รีเทิร์นข้อความยืนยัน เพื่อให้ Frontend รู้ว่าลบสำเร็จจริงๆ
        return { message: `ลบรายการซ่อมรหัส ${id} เรียบร้อยแล้ว`, deletedId: id };
    }
}
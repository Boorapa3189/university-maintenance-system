import { Injectable } from '@nestjs/common';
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

    async updateStatus(id, dto: any) {
        return this.model.findByIdAndUpdate(
            id,
            { ...dto }, // อัปเดตทั้ง status และ cost ที่ส่งมา
            { new: true },
        );
    }
    async getStats() {

        const total = await this.model.countDocuments();

        const pending = await this.model.countDocuments({
            status: "pending",
        });

        const inProgress = await this.model.countDocuments({
            status: "in-progress",
        });

        const done = await this.model.countDocuments({
            status: "done",
        });


        return {
            total,
            pending,
            inProgress,
            done,
        };
    }
    async remove(id: string) {
        return this.model.findByIdAndDelete(id);
    }
}

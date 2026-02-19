import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Maintenance } from './entities/maintenance.entity';
import { CreateMaintenanceDto } from './dto/create-maintenance.dto';

@Injectable()
export class MaintenanceService {
  constructor(
    @InjectModel(Maintenance.name) private maintenanceModel: Model<Maintenance>
  ) { }

  // สร้างรายการใหม่ โดยรับ userId จาก controller
  async create(createDto: CreateMaintenanceDto, userId: string): Promise<Maintenance> {
    const newReport = new this.maintenanceModel({
      ...createDto,
      reportedBy: userId,
    });
    return newReport.save();
  }

  // ดึงรายการทั้งหมด (และใช้ populate เพื่อดูชื่อคนแจ้ง)
  async findAll() {
    return this.maintenanceModel.find().populate('reportedBy', 'name email').exec();
  }

  // อัปเดตสถานะ (สำหรับช่าง/แอดมิน)
  async updateStatus(id: string, status: string, adminNote?: string) {
    const updated = await this.maintenanceModel.findByIdAndUpdate(
      id,
      { status, adminNote },
      { new: true }
    );
    if (!updated) throw new NotFoundException('ไม่พบรายการแจ้งซ่อมนี้');
    return updated;
  }
}
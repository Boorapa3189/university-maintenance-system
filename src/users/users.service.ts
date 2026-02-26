import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './users.schema';

@Injectable()
export class UsersService {

    constructor(
        @InjectModel(User.name)
        private model: Model<User>,
    ) { }

    async findByEmail(email: string) {
        return this.model.findOne({ email });
    }

    async create(user) {
        return this.model.create(user);
    }

    async register(data) {
        return this.model.create(data);
    }

    // ✅ 1. ดึงข้อมูลผู้ใช้ทั้งหมด (ซ่อนรหัสผ่าน)
    async findAll() {
        return this.model.find().select('-password').exec();
    }

    // ✅ 2. ดึงข้อมูลผู้ใช้รายคนด้วย ID
    async findById(id: string) {
        const user = await this.model.findById(id).select('-password').exec();
        if (!user) {
            throw new NotFoundException(`ไม่พบผู้ใช้งานรหัส ${id}`);
        }
        return user;
    }

    // ✅ 3. อัปเดตข้อมูลผู้ใช้ (เช่น เปลี่ยน Role)
    async update(id: string, updateData: any) {
        const updatedUser = await this.model.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        ).select('-password').exec();

        if (!updatedUser) {
            throw new NotFoundException(`อัปเดตไม่สำเร็จ: ไม่พบผู้ใช้งานรหัส ${id}`);
        }
        return updatedUser;
    }

    // ✅ 4. ลบผู้ใช้
    async remove(id: string) {
        const deletedUser = await this.model.findByIdAndDelete(id).exec();
        if (!deletedUser) {
            throw new NotFoundException(`ลบข้อมูลไม่สำเร็จ: ไม่พบผู้ใช้งานรหัส ${id}`);
        }
        return { message: `ลบผู้ใช้งานรหัส ${id} เรียบร้อยแล้ว`, deletedId: id };
    }
}
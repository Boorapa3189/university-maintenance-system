import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    UseGuards
} from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    // ✅ 1. ดูรายชื่อผู้ใช้ทั้งหมด (เฉพาะ Admin)
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin')
    @Get()
    findAll() {
        return this.usersService.findAll(); // ต้องไปสร้างฟังก์ชัน findAll() ใน users.service.ts ด้วยนะครับ
    }

    // ✅ 2. ดูข้อมูลผู้ใช้รายคน
    @UseGuards(AuthGuard('jwt'))
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.usersService.findById(id);
    }

    // ✅ 3. อัปเดตข้อมูล/เปลี่ยนสิทธิ์ (เฉพาะ Admin)
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin')
    @Patch(':id')
    update(@Param('id') id: string, @Body() updateData: UpdateUserDto) {
        return this.usersService.update(id, updateData);
    }

    // ✅ 4. ลบผู้ใช้ (เฉพาะ Admin)
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin')
    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.usersService.remove(id);
    }
}
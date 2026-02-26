import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    UseGuards,
    UseInterceptors,
    UploadedFile,
} from '@nestjs/common';

import { MaintenanceService } from './maintenance.service';

import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

import { CreateMaintenanceDto } from './dto/create-maintenance.dto';
import { UpdateStatusDto } from './dto/update-status.dto';

import { FileInterceptor } from '@nestjs/platform-express';
import { Query } from '@nestjs/common';
import { Delete } from '@nestjs/common';
import { ParseFilePipe, MaxFileSizeValidator, FileTypeValidator } from '@nestjs/common';

@Controller('maintenance')
export class MaintenanceController {
    constructor(private service: MaintenanceService) { }

    // ✅ user login แล้วแจ้งซ่อมได้
    @UseGuards(AuthGuard('jwt'))
    @Post()
    create(@Body() dto: CreateMaintenanceDto) {
        return this.service.create({
            ...dto,
            status: 'pending',
        });
    }

    // ✅ admin และ technician ดูทั้งหมดได้
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin', 'technician') // <--- เพิ่ม 'technician' ตรงนี้
    @Get()
    getAll(@Query('status') status?: string) {
        return this.service.findAll(status);
    }

    // ✅ admin และ technician เปลี่ยนสถานะได้
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin', 'technician') // <--- เพิ่ม 'technician' ตรงนี้ด้วย
    @Patch(':id')
    update(
        @Param('id') id: string,
        @Body() dto: UpdateStatusDto,
    ) {
        return this.service.updateStatus(id, dto);
    }

    // ✅ admin ดูสถิติ
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin')
    @Get('stats')
    getStats() {
        return this.service.getStats();
    }
    // ✅ admin ลบข้อมูลได้เท่านั้น
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin')
    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.service.remove(id);
    }

    // ✅ Upload รูปแจ้งซ่อม
    @UseGuards(AuthGuard('jwt'))
    @Post('upload')
    @UseInterceptors(FileInterceptor('file', { dest: './uploads' }))
    upload(
        @UploadedFile(
            new ParseFilePipe({
                validators: [
                    new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }), // ห้ามเกิน 5 MB
                    new FileTypeValidator({ fileType: '.(png|jpeg|jpg)' }), // ต้องเป็นรูปภาพเท่านั้น
                ],
                fileIsRequired: false, // ป้องกันกรณี user ไม่ได้แนบรูปมา ก็ไม่ให้ Error
            }),
        ) file: Express.Multer.File,
        @Body() dto: CreateMaintenanceDto,
    ) {
        return this.service.create({
            ...dto,
            imageUrl: file ? '/uploads/' + file.filename : null,
            status: 'pending',
        });
    }
}
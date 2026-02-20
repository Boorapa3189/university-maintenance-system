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

    // ✅ admin เท่านั้นดูทั้งหมด
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin')
    @Get()
    getAll(
        @Query('status') status?: string
    ) {
        return this.service.findAll(status);
    }

    // ✅ admin เปลี่ยนสถานะ
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin')
    @Patch(':id')
    update(
        @Param('id') id: string,
        @Body() dto: UpdateStatusDto,
    ) {
        return this.service.updateStatus(id, dto.status);
    }

    // ✅ admin ดูสถิติ
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin')
    @Get('stats')
    getStats() {
        return this.service.getStats();
    }

    // ✅ Upload รูปแจ้งซ่อม
    @UseGuards(AuthGuard('jwt'))
    @Post('upload')
    @UseInterceptors(FileInterceptor('file', { dest: './uploads' }))
    upload(
        @UploadedFile() file,
        @Body() dto: CreateMaintenanceDto,
    ) {
        return this.service.create({
            ...dto,
            imageUrl: file ? '/uploads/' + file.filename : null,
            status: 'pending',
        });
    }
}
import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    UseGuards,
} from '@nestjs/common';

import { MaintenanceService } from './maintenance.service';

import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CreateMaintenanceDto } from './dto/create-maintenance.dto';


@Controller('maintenance')
export class MaintenanceController {
    constructor(private service: MaintenanceService) { }

    // ✅ user login แล้วแจ้งซ่อมได้
    @UseGuards(AuthGuard('jwt'))
    @Post()
    create(@Body() body: CreateMaintenanceDto) {
        return this.service.create(body);
    }


    // ✅ admin เท่านั้นดูทั้งหมด
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin')
    @Get()
    getAll() {
        return this.service.findAll();
    }

    // ✅ admin เท่านั้นเปลี่ยนสถานะ
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin')
    @Patch(':id/:status')
    update(
        @Param('id') id: string,
        @Param('status') status: string,
    ) {
        return this.service.updateStatus(id, status);
    }
    // ✅ admin ดูสถิติ
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('admin')
    @Get("stats")
    getStats() {
        return this.service.getStats();
    }
}

import { Controller, Post, Get, Body, UseGuards, Req, Patch, Param } from '@nestjs/common';
import { MaintenanceService } from './maintenance.service';
import { CreateMaintenanceDto } from './dto/create-maintenance.dto';
import { AccessTokenGuard } from '../auth/guards/access-token.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('maintenance')
export class MaintenanceController {
  constructor(private readonly maintenanceService: MaintenanceService) { }

  @UseGuards(AccessTokenGuard)
  @Post()
  create(@Body() createDto: CreateMaintenanceDto, @Req() req) {
    // ดึง userId จาก payload ของ JWT ที่ผ่าน Guard มา
    const userId = req.user.sub;
    return this.maintenanceService.create(createDto, userId);
  }

  @Get()
  findAll() {
    return this.maintenanceService.findAll();
  }

  // เฉพาะ Admin หรือช่าง (Maintenance) เท่านั้นที่อัปเดตสถานะได้
  @Roles('admin', 'technician')
  @UseGuards(AccessTokenGuard, RolesGuard)
  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: string,
    @Body('adminNote') adminNote: string
  ) {
    return this.maintenanceService.updateStatus(id, status, adminNote);
  }
}
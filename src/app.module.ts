import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { MaintenanceModule } from './maintenance/maintenance.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { NewsModule } from './news/news.module'; 

@Module({
  imports: [

    // โหลด .env
    ConfigModule.forRoot({
      isGlobal: true, // ใช้ได้ทุก module
    }),

    // MongoDB จาก .env
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('DB_URI'),
      }),
    }),

    MaintenanceModule,
    AuthModule,
    UsersModule,
    NewsModule, 
  ],
})
export class AppModule { }
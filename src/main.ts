import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersService } from './users/users.service';
import * as bcrypt from 'bcrypt';
import { ValidationPipe } from '@nestjs/common';
import * as express from 'express';

async function createAdmin(app) {
  const users = app.get(UsersService);

  const admin = await users.findByEmail(process.env.ADMIN_EMAIL);

  if (!admin) {
    const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

    await users.create({
      email: process.env.ADMIN_EMAIL,
      password: hashed,
      role: "admin",
      name: "Admin MJU",
    });

    console.log("✅ Admin created!");
  } else {
    console.log("⚠️ Admin already exists");
  }
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ CORS สำหรับให้ Frontend จาก Cloud (Vercel) เชื่อมต่อได้
  app.enableCors({
    origin: true, // เปิดรับทุกการเชื่อมต่อชั่วคราว เพื่อให้ขึ้น Cloud ง่ายๆ ก่อน
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // ✅ เปิด static folder uploads
  app.use('/uploads', express.static('uploads'));

  // ✅ Validation DTO ทั้งระบบ
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await createAdmin(app);

  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log(`🚀 Server running on port ${port}`);
}

bootstrap();
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersService } from './users/users.service';
import * as bcrypt from 'bcrypt';
import { ValidationPipe } from '@nestjs/common';

async function createAdmin(app) {
  const users = app.get(UsersService);

  const admin = await users.findByEmail(process.env.ADMIN_EMAIL);
  if (!admin) {
    const hashed = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      10,
    );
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

  // ✅ เปิด CORS ให้ Next.js
  app.enableCors({
    origin: ["http://localhost:3000"],
    credentials: true,
  });

  // ✅ เปิด Validation DTO ทั่วทั้งระบบ
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,              // ลบ field ที่ไม่ได้อยู่ใน DTO
      forbidNonWhitelisted: true,   // ถ้ามี field แปลก → error
      transform: true,              // แปลง type อัตโนมัติ
    }),
  );

  await createAdmin(app);

  await app.listen(3001);
  console.log("🚀 Server running at http://localhost:3001");
}

bootstrap();

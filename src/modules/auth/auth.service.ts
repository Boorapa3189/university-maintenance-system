
// Service สำหรับ Login JWT
// อธิบาย: ตรวจสอบ username/password และสร้าง token
import { Injectable } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
  login(user){
    // สร้าง JWT token
    return jwt.sign(
      { id:user._id, role:user.role },
      "SECRET_KEY",
      { expiresIn:"7d" }
    );
  }
}

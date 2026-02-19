import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {

    constructor(
        private usersService: UsersService,
        private jwt: JwtService,
    ) { }

    // 🔐 LOGIN
    async login(email: string, password: string) {

        // 👉 หา user
        const user = await this.usersService.findByEmail(email);

        if (!user)
            throw new UnauthorizedException("User not found");

        // 👉 เช็ค password
        const ok = await bcrypt.compare(password, user.password);

        if (!ok)
            throw new UnauthorizedException("Wrong password");

        // 👉 สร้าง JWT payload
        const payload = {
            sub: user._id,   // 👈 ใช้ sub
            email: user.email,
            role: user.role,
        };

        const token = this.jwt.sign(payload);

        return {
            message: "Login success",
            access_token: token,  // 👈 มาตรฐาน NestJS
            user: {
                id: user._id,
                email: user.email,
                role: user.role,
                name: user.name,
            }
        };
    }
}

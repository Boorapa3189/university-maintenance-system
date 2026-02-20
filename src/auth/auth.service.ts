import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {

    constructor(
        private usersService: UsersService,
        private jwt: JwtService,
    ) { }

    // 🔐 REGISTER
    async register(dto: any) {

        const exist = await this.usersService.findByEmail(dto.email);
        if (exist)
            throw new BadRequestException("Email already exists");

        const hashed = await bcrypt.hash(dto.password, 10);

        return this.usersService.create({
            ...dto,
            password: hashed,
            role: "user",
        });
    }

    // 🔐 LOGIN
    async login(email: string, password: string) {

        const user = await this.usersService.findByEmail(email);

        if (!user)
            throw new UnauthorizedException("User not found");

        const ok = await bcrypt.compare(password, user.password);

        if (!ok)
            throw new UnauthorizedException("Wrong password");

        const payload = {
            sub: user._id,
            email: user.email,
            role: user.role,
        };

        const token = this.jwt.sign(payload);

        return {
            message: "Login success",
            access_token: token,
            user: {
                id: user._id,
                email: user.email,
                role: user.role,
                name: user.name,
            }
        };
    }
}
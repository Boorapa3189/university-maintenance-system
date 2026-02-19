import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {

    constructor(private service: AuthService) { }

    // POST /auth/login
    @Post('login')
    login(@Body() body) {
        return this.service.login(body.email, body.password);
    }
}

import { Controller, Post, Body, UseGuards, Get, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { LoginInput, RegisterInput, IAuthResponse } from '@pro-platform/common';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() input: RegisterInput): Promise<IAuthResponse> {
    return this.authService.register(input);
  }

  @Post('login')
  async login(@Body() credentials: LoginInput): Promise<IAuthResponse> {
    const user = await this.authService.validateUser(credentials.email, credentials.password);
    const token = await this.authService.login(user);

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role as any,
        avatar: user.avatar || undefined,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      token,
    };
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getCurrentUser(@Request() req: any) {
    const user = await this.authService.validateToken(req.headers.authorization?.split(' ')[1]);
    return user;
  }
}

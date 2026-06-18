import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CreateLoginDto } from './dto/create-login-dto';
import { Request } from 'express';
import { RefreshTokenGuard } from 'src/common/guards/refreshToken.guard';
import { AccessTokenGuard } from 'src/common/guards/accessToken.guard';

@Controller('auth')
@ApiTags('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  singup(@Body()CreateUserDto:CreateUserDto){
    return this.authService.signUp(CreateUserDto)
  }

  @Post('signin')
  singin(@Body() data: CreateLoginDto){
    return this.authService.signIn(data)
  }
  @UseGuards(RefreshTokenGuard)
  @Get('refresh')
  refreshTokens(@Req() req:Request){
    const userId=req.user['sub']
    const refreshToken=req.user['refreshToken']
    return this.authService.refreshToken(userId, refreshToken)
  }
  @ApiBearerAuth('access-token')
  @UseGuards(AccessTokenGuard)
  @Get('logout')
  logout(@Req() req:Request){
    this.authService.logout(req.user['sub'])
  }
}

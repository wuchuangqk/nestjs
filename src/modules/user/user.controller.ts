import { Controller, Post, Body } from '@nestjs/common';
import { LoginDto } from './dto/login.dto'
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return this.userService.login(loginDto.username, loginDto.password)
  }

  @Post('registry')
  async registry(@Body() loginDto: LoginDto) {
    return this.userService.registry(loginDto.username, loginDto.password)
  }
}

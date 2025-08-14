import { Injectable, CanActivate, ExecutionContext, Logger, UnauthorizedException } from '@nestjs/common';
import { Request, Response } from 'express';
import { UserService } from '../modules/user/user.service'

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly userService: UserService) { }
  private readonly logger = new Logger(AuthGuard.name);

  canActivate(context: ExecutionContext,): boolean | Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();

    this.logger.debug(request.path)

    // 过滤白名单
    const whiteList = ['/user/login', '/user/registry'];
    const isInWhiteList = whiteList.some(path => {
      if (path.endsWith('*')) {
        return request.path.startsWith(path.slice(0, -1));
      }
      return path === request.path;
    })
    if (isInWhiteList) return true

    // 验证token
    // const token = request.header('token')
    // if (!token) throw new UnauthorizedException('缺少token')
    // if (!this.userService.checkToken(token)) throw new UnauthorizedException('token不存在')

    return true
  }
}

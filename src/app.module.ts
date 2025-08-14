import { Module } from '@nestjs/common';
import { QrcodeModule } from './modules/qrcode/qrcode.module';
import { UserModule } from './modules/user/user.module';
import { ImgModule } from './modules/img/img.module'
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './guards/auth.guard'

@Module({
  imports: [
    QrcodeModule,
    UserModule,
    ImgModule,
  ],
  providers: [
    // 使用useClass方式注册全局守卫
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule { }

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './filters/http-exception-filter'
import { ValidationPipe } from '@nestjs/common';
import { config } from './config'

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 过滤器
  app.useGlobalFilters(new HttpExceptionFilter())

  // 参数校验
  app.useGlobalPipes(new ValidationPipe());

  // 开启 CORS
  app.enableCors({
    origin: '*', // 允许的前端地址
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true, // 允许携带 Cookie
  });

  await app.listen(config.port);
}
bootstrap();

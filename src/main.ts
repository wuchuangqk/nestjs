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

  await app.listen(config.port);
}
bootstrap();

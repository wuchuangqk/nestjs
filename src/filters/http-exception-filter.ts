import { ExceptionFilter, Catch, ArgumentsHost, HttpException, Logger } from '@nestjs/common';
import { Request, Response } from 'express';
import { ResultUtil } from '../utils/result'

/**
 * 拦截应用中抛出的所有错误，用统一的格式返回
 */
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse()

    this.logger.debug(`错误类型:${exception.name},状态码:${status}`)

    let message = '未知错误'
    if (typeof exceptionResponse === 'string') {
      message = exceptionResponse
    } else if (typeof exceptionResponse === 'object') {
      const { message: exceptionMessage } = exceptionResponse as any
      if (typeof exceptionMessage === 'string') {
        message = exceptionMessage
      } else if (Array.isArray(exceptionMessage)) {
        message = exceptionMessage[0]
      }
    }

    response.json(ResultUtil.fail(status, message))
  }
}

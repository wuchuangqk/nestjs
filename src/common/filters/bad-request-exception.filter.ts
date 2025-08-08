import { ExceptionFilter, Catch, ArgumentsHost, BadRequestException, Logger, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';
import { ResultUtil } from '../../shared/utils/result.util'

@Catch(BadRequestException)
export class BadRequestExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(BadRequestExceptionFilter.name);

  catch(exception: BadRequestException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse()

    this.logger.debug(exceptionResponse)

    let message = ''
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

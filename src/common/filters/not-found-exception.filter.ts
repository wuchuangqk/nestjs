import { ExceptionFilter, Catch, ArgumentsHost, NotFoundException, Logger, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';
import { ResultUtil } from '../../shared/utils/result.util'

@Catch(NotFoundException)
export class NotFoundExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(NotFoundExceptionFilter.name);

  catch(exception: NotFoundException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse()
    
    this.logger.debug(exceptionResponse)

    response.json(ResultUtil.fail(status, `请求地址${request.url}不存在`))
  }
}

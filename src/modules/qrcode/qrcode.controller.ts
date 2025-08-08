import { Controller, Post, Body } from '@nestjs/common';
import { QrcodeService } from './qrcode.service';
import { QRCodeDto } from './dto/qrcode.dto';
import { ResultUtil } from '../../utils/result'

@Controller('qrcode')
export class QrcodeController {
  constructor(private readonly qrcodeService: QrcodeService) { }

  @Post()
  async create(@Body() qrcodeDto: QRCodeDto) {
    try {
      return ResultUtil.success(await this.qrcodeService.create(qrcodeDto.text))
    } catch (error) {
      return ResultUtil.fail(500, '生成二维码失败')
    }
  }

  @Post('test')
  async test() {
    return 'ok'
  }

}

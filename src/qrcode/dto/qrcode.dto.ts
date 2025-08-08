import { IsNotEmpty, IsString } from 'class-validator';

export class QRCodeDto {
  @IsNotEmpty() // 必填验证
  text: string;
}
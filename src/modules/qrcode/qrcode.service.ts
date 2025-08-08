import { Injectable } from '@nestjs/common';
import QRCode from 'qrcode'

@Injectable()
export class QrcodeService {

  create(text: string): Promise<string> {
    return new Promise((resolve, reject) => {
      QRCode.toDataURL(text, (err, url) => {
        console.log(err, url);

        if (err) {
          console.log(err);

          reject()
          return
        }
        resolve(url)
      });
    })
  }
}

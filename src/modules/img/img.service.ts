import { Injectable } from '@nestjs/common';
import { CreateImgDto } from './dto/create-img.dto';
import { UpdateImgDto } from './dto/update-img.dto';
import { readdirSync, statSync } from 'node:fs'
import path from 'node:path'

@Injectable()
export class ImgService {
  create(createImgDto: CreateImgDto) {
    return 'This action adds a new img';
  }

  findAll() {
    const root = 'D:\\Users\\lan\\Pictures'
    const exts = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];

    const fileNames = readdirSync(root)
    const imgs = fileNames.filter(fileName => {
      const filePath = path.join(root, fileName)
      const stat = statSync(filePath)
      if (stat.isDirectory()) return false
      return exts.includes(path.extname(filePath))
    })
    return imgs
  }

  findOne(id: number) {
    return `This action returns a #${id} img`;
  }

  update(id: number, updateImgDto: UpdateImgDto) {
    return `This action updates a #${id} img`;
  }

  remove(id: number) {
    return `This action removes a #${id} img`;
  }
}

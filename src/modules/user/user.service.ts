import { Injectable } from '@nestjs/common';
import { users } from './user'
import { ResultUtil } from '../../utils/result'

@Injectable()
export class UserService {

  login(username, passsword) {
    const user = users.find(val => val.username === username && val.password === passsword)
    if (!user) {
      return ResultUtil.fail(500, '用户名或密码错误')
    }
    return ResultUtil.success({
      username,
      token: user.token,
    })
  }

  registry(username, password) {
    const user = users.find(val => val.username === username)
    if (user) {
      return ResultUtil.fail(500, '用户已存在')
    }
    users.push({
      username,
      password,
      token: username + '000'
    })
    return ResultUtil.success({
      username,
      token: username + '000'
    })
  }

  checkToken(token: string) {
    return users.some(val => val.token === token)
  }
}

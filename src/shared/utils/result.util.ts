export interface IResult {
  code: number
  data: any
  message: string
}
export class ResultUtil {

  static success(data, message = '') {
    return {
      code: 200,
      data,
      message,
    }
  }

  static fail(code: number, message, data = null) {
    return {
      code,
      data,
      message,
    }
  }
}

const dev = {
  port: 3000,
}

const prod = {
  port: 3001,
}

export const config = process.env.NODE_ENV === 'dev' ? dev : prod
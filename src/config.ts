const common = {
  port: 3000,
}

const dev = {
  ...common,
}

const prod = {
  ...common,
}

export const config = process.env.NODE_ENV === 'dev' ? dev : prod